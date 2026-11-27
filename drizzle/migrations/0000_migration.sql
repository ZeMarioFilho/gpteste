-- Roles
create type public.app_role as enum ('admin', 'user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "own roles readable" on public.user_roles for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- Professor gets admin automatically (verified sign-in email)
create or replace function public.grant_professor_admin()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if lower(new.email) = 'zemariofilho@gmail.com' then
    insert into public.user_roles(user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end $$;
create trigger on_auth_user_created_grant_admin after insert on auth.users
  for each row execute function public.grant_professor_admin();

-- Questions (current version) and frozen versions
create table public.questions (
  id text primary key,
  capitulo int not null check (capitulo between 1 and 6),
  secao text not null,
  assunto text not null,
  tags text[] not null default '{}',
  enunciado text not null,
  alternativas jsonb not null,
  resposta_correta text not null check (resposta_correta in ('A','B','C','D','E')),
  dificuldade text not null check (dificuldade in ('Facil','Intermediaria','Dificil')),
  nivel_cognitivo text not null check (nivel_cognitivo in ('Conhecer','Compreender','Aplicar','Analisar','Avaliar','Criar')),
  referencia_ebook text not null,
  pagina_ebook int,
  status text not null check (status in ('Rascunho','Em revisão','Aprovada','Publicada','Arquivada')),
  observacoes text,
  version int not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index questions_pub_idx on public.questions (status, capitulo, dificuldade);
grant all on public.questions to service_role;
alter table public.questions enable row level security;

create table public.question_versions (
  question_id text not null references public.questions(id) on delete cascade,
  version int not null,
  enunciado text not null,
  alternativas jsonb not null,
  resposta_correta text not null,
  created_at timestamptz not null default now(),
  primary key (question_id, version)
);
grant all on public.question_versions to service_role;
alter table public.question_versions enable row level security;

-- Students
create table public.students (
  id uuid primary key default gen_random_uuid(),
  display_name text,
  email text unique,
  consent_granted boolean not null default false,
  consent_version text,
  consent_at timestamptz,
  created_at timestamptz not null default now()
);
grant all on public.students to service_role;
alter table public.students enable row level security;

create table public.consent_records (
  id bigint generated always as identity primary key,
  student_id uuid references public.students(id) on delete set null,
  granted boolean not null,
  text_version text not null,
  recorded_at timestamptz not null default now()
);
grant all on public.consent_records to service_role;
alter table public.consent_records enable row level security;

create table public.student_cycles (
  student_id uuid not null references public.students(id) on delete cascade,
  filter_key text not null,
  started_at timestamptz not null default now(),
  primary key (student_id, filter_key)
);
grant all on public.student_cycles to service_role;
alter table public.student_cycles enable row level security;

create table public.question_views (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.students(id) on delete cascade,
  question_id text not null references public.questions(id) on delete cascade,
  mode text not null,
  viewed_at timestamptz not null default clock_timestamp()
);
create index question_views_student_idx on public.question_views (student_id, viewed_at, question_id);
grant all on public.question_views to service_role;
alter table public.question_views enable row level security;

create table public.exams (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  config jsonb not null,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  total int not null,
  correct_count int,
  score numeric(4,2)
);
create index exams_student_idx on public.exams (student_id, started_at);
grant all on public.exams to service_role;
alter table public.exams enable row level security;

create table public.exam_questions (
  exam_id uuid not null references public.exams(id) on delete cascade,
  position int not null,
  question_id text not null references public.questions(id) on delete cascade,
  question_version int not null,
  option_order text[] not null,
  selected text,
  marked boolean not null default false,
  primary key (exam_id, position)
);
grant all on public.exam_questions to service_role;
alter table public.exam_questions enable row level security;

create table public.answers (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.students(id) on delete cascade,
  question_id text not null references public.questions(id) on delete cascade,
  question_version int not null,
  selected text not null,
  is_correct boolean not null,
  mode text not null check (mode in ('pratica','simulado')),
  exam_id uuid references public.exams(id) on delete cascade,
  answered_at timestamptz not null default now()
);
create index answers_student_idx on public.answers (student_id, answered_at);
grant all on public.answers to service_role;
alter table public.answers enable row level security;

create table public.review_marks (
  student_id uuid not null references public.students(id) on delete cascade,
  question_id text not null references public.questions(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (student_id, question_id)
);
grant all on public.review_marks to service_role;
alter table public.review_marks enable row level security;

-- Draw unseen questions without replacement (per filter cycle, shared across modes)
create or replace function public.draw_questions(
  p_student uuid, p_filter_key text, p_capitulos int[], p_assunto text, p_dificuldade text, p_n int, p_mode text
) returns table (question_id text, cycle_reset boolean)
language plpgsql security definer set search_path = public as $$
declare
  v_start timestamptz;
  v_ids text[];
  v_more text[];
  v_reset boolean := false;
begin
  insert into student_cycles(student_id, filter_key) values (p_student, p_filter_key) on conflict do nothing;
  select started_at into v_start from student_cycles where student_id = p_student and filter_key = p_filter_key for update;

  select coalesce(array_agg(x.id), '{}') into v_ids from (
    select q.id from questions q
    where q.status = 'Publicada'
      and (p_capitulos is null or q.capitulo = any(p_capitulos))
      and (p_assunto is null or q.assunto = p_assunto)
      and (p_dificuldade is null or q.dificuldade = p_dificuldade)
      and not exists (select 1 from question_views v where v.student_id = p_student and v.question_id = q.id and v.viewed_at >= v_start)
    order by random() limit p_n
  ) x;

  if coalesce(array_length(v_ids, 1), 0) < p_n then
    update student_cycles set started_at = clock_timestamp() where student_id = p_student and filter_key = p_filter_key;
    v_reset := true;
    select coalesce(array_agg(x.id), '{}') into v_more from (
      select q.id from questions q
      where q.status = 'Publicada'
        and (p_capitulos is null or q.capitulo = any(p_capitulos))
        and (p_assunto is null or q.assunto = p_assunto)
        and (p_dificuldade is null or q.dificuldade = p_dificuldade)
        and not (q.id = any(v_ids))
      order by random() limit p_n - coalesce(array_length(v_ids, 1), 0)
    ) x;
    v_ids := v_ids || v_more;
  end if;

  insert into question_views(student_id, question_id, mode) select p_student, unnest(v_ids), p_mode;
  return query select unnest(v_ids), v_reset;
end $$;
revoke all on function public.draw_questions(uuid, text, int[], text, text, int, text) from public, anon, authenticated;
grant execute on function public.draw_questions(uuid, text, int[], text, text, int, text) to service_role;

-- Merge an anonymous student's history into an existing one
create or replace function public.merge_students(p_from uuid, p_to uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_from = p_to then return; end if;
  update question_views set student_id = p_to where student_id = p_from;
  update answers set student_id = p_to where student_id = p_from;
  update exams set student_id = p_to where student_id = p_from;
  update consent_records set student_id = p_to where student_id = p_from;
  insert into review_marks(student_id, question_id, created_at)
    select p_to, question_id, created_at from review_marks where student_id = p_from on conflict do nothing;
  insert into student_cycles(student_id, filter_key, started_at)
    select p_to, filter_key, started_at from student_cycles where student_id = p_from on conflict do nothing;
  delete from students where id = p_from;
end $$;
revoke all on function public.merge_students(uuid, uuid) from public, anon, authenticated;
grant execute on function public.merge_students(uuid, uuid) to service_role;