import { supabaseAdmin as db } from "@/integrations/supabase/client.server";
import { CONSENT_VERSION, filterKey, nota, type Alternativa, type Codigo, type Filtro, type QuestaoImport } from "./quiz-schema";

type QRow = { id: string; capitulo: number; secao: string; assunto: string; enunciado: string; alternativas: Alternativa[]; resposta_correta: string; dificuldade: string; referencia_ebook: string; version: number };

function fail(msg: string): never {
  throw new Error(msg);
}
function check<T>(r: { data: T; error: { message: string } | null }): NonNullable<T> {
  if (r.error) {
    console.error(r.error);
    fail("Não foi possível concluir a operação. Tente novamente.");
  }
  return r.data as NonNullable<T>;
}
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Visão da questão para o aluno, antes de responder: sem gabarito nem explicações. */
function publicView(q: QRow, order: string[]) {
  const byCode = new Map(q.alternativas.map((a) => [a.codigo, a]));
  return {
    id: q.id,
    version: q.version,
    capitulo: q.capitulo,
    secao: q.secao,
    assunto: q.assunto,
    dificuldade: q.dificuldade,
    enunciado: q.enunciado,
    opcoes: order.map((c) => ({ codigo: c, texto: byCode.get(c as Codigo)?.texto ?? "" })),
  };
}
export type QuestaoPublica = ReturnType<typeof publicView>;

async function versionContent(questionId: string, version: number) {
  const v = check(await db.from("question_versions").select("enunciado, alternativas, resposta_correta").eq("question_id", questionId).eq("version", version).maybeSingle());
  if (!v) fail("Questão não encontrada.");
  return { enunciado: v.enunciado, alternativas: v.alternativas as unknown as Alternativa[], resposta_correta: v.resposta_correta };
}

// ---------- Alunos ----------
export async function ensureStudent(id: string | null) {
  if (id) {
    const s = check(await db.from("students").select("id, display_name, email, consent_granted").eq("id", id).maybeSingle());
    if (s) return s;
  }
  return check(await db.from("students").insert({}).select("id, display_name, email, consent_granted").single());
}
async function requireStudent(id: string) {
  const s = check(await db.from("students").select("id").eq("id", id).maybeSingle());
  if (!s) fail("Sessão do quiz não encontrada. Recarregue a página.");
}

export async function registerStudent(studentId: string, name: string, email: string, consent: boolean) {
  await requireStudent(studentId);
  const mail = email.trim().toLowerCase();
  const existing = check(await db.from("students").select("id").eq("email", mail).maybeSingle());
  let targetId = studentId;
  if (existing && existing.id !== studentId) {
    check(await db.rpc("merge_students", { p_from: studentId, p_to: existing.id }));
    targetId = existing.id;
    check(await db.from("students").update({ display_name: name.trim() }).eq("id", targetId));
  } else {
    check(await db.from("students").update({ display_name: name.trim(), email: mail }).eq("id", targetId));
  }
  await setConsent(targetId, consent);
  return { id: targetId, merged: targetId !== studentId };
}

export async function recoverByEmail(studentId: string, email: string) {
  const mail = email.trim().toLowerCase();
  const existing = check(await db.from("students").select("id").eq("email", mail).maybeSingle());
  if (!existing) return { found: false as const };
  const cur = check(await db.from("students").select("id, email").eq("id", studentId).maybeSingle());
  if (cur && !cur.email) check(await db.rpc("merge_students", { p_from: studentId, p_to: existing.id }));
  return { found: true as const, id: existing.id };
}

export async function setConsent(studentId: string, granted: boolean) {
  const s = check(await db.from("students").select("consent_granted, consent_at").eq("id", studentId).single());
  if (s.consent_granted === granted && s.consent_at) return;
  const now = new Date().toISOString();
  check(await db.from("students").update({ consent_granted: granted, consent_version: CONSENT_VERSION, consent_at: now }).eq("id", studentId));
  check(await db.from("consent_records").insert({ student_id: studentId, granted, text_version: CONSENT_VERSION }));
}

/** Apaga perfil e todo o histórico; o registro de consentimento fica anônimo (sem vínculo ao aluno). */
export async function deleteStudent(studentId: string) {
  check(await db.from("students").delete().eq("id", studentId));
}

// ---------- Prática ----------
async function draw(studentId: string, f: Filtro, n: number, mode: string) {
  const rows = check(
    await db.rpc("draw_questions", {
      p_student: studentId,
      p_filter_key: filterKey(f),
      p_capitulos: (f.capitulos.length ? f.capitulos : null) as unknown as number[],
      p_assunto: (f.assunto ?? null) as unknown as string,
      p_dificuldade: (f.dificuldade ?? null) as unknown as string,
      p_n: n,
      p_mode: mode,
    }),
  );
  const ids = rows.map((r) => r.question_id);
  if (!ids.length) return { questions: [] as QRow[], cycleReset: false };
  const qs = check(await db.from("questions").select("id, capitulo, secao, assunto, enunciado, alternativas, resposta_correta, dificuldade, referencia_ebook, version").in("id", ids)) as unknown as QRow[];
  const byId = new Map(qs.map((q) => [q.id, q]));
  return { questions: ids.map((id) => byId.get(id)).filter((q): q is QRow => !!q), cycleReset: rows.some((r) => r.cycle_reset) };
}

export async function nextPractice(studentId: string, f: Filtro) {
  await requireStudent(studentId);
  const { questions, cycleReset } = await draw(studentId, f, 1, "pratica");
  const q = questions[0];
  if (!q) return { question: null, cycleReset: false };
  return { question: publicView(q, shuffle(q.alternativas.map((a) => a.codigo))), cycleReset };
}

export async function answerPractice(studentId: string, questionId: string, version: number, selected: string) {
  await requireStudent(studentId);
  const seen = check(await db.from("question_views").select("id").eq("student_id", studentId).eq("question_id", questionId).limit(1));
  if (!seen.length) fail("Questão não apresentada a este aluno.");
  const v = await versionContent(questionId, version);
  const correct = v.resposta_correta === selected;
  check(await db.from("answers").insert({ student_id: studentId, question_id: questionId, question_version: version, selected, is_correct: correct, mode: "pratica" }));
  return { correct, resposta_correta: v.resposta_correta, alternativas: v.alternativas };
}

// ---------- Simulados ----------
export async function startExam(studentId: string, f: Filtro, total: number) {
  await requireStudent(studentId);
  const { questions, cycleReset } = await draw(studentId, f, total, "simulado");
  if (!questions.length) fail("Ainda não há questões publicadas para esses filtros.");
  const exam = check(await db.from("exams").insert({ student_id: studentId, config: { ...f, total }, total: questions.length }).select("id").single());
  check(
    await db.from("exam_questions").insert(
      questions.map((q, i) => ({ exam_id: exam.id, position: i, question_id: q.id, question_version: q.version, option_order: shuffle(q.alternativas.map((a) => a.codigo)) })),
    ),
  );
  return { examId: exam.id, cycleReset, total: questions.length };
}

async function ownExam(studentId: string, examId: string) {
  const e = check(await db.from("exams").select("*").eq("id", examId).eq("student_id", studentId).maybeSingle());
  if (!e) fail("Simulado não encontrado.");
  return e;
}

export async function getExam(studentId: string, examId: string) {
  const e = await ownExam(studentId, examId);
  const eqs = check(await db.from("exam_questions").select("*").eq("exam_id", examId).order("position"));
  const ids = eqs.map((x) => x.question_id);
  const meta = check(await db.from("questions").select("id, capitulo, secao, assunto, dificuldade, referencia_ebook").in("id", ids));
  const vers = check(await db.from("question_versions").select("question_id, version, enunciado, alternativas, resposta_correta").in("question_id", ids));
  const metaBy = new Map(meta.map((m) => [m.id, m]));
  const finished = !!e.finished_at;
  const items = eqs.map((x) => {
    const m = metaBy.get(x.question_id)!;
    const v = vers.find((y) => y.question_id === x.question_id && y.version === x.question_version)!;
    const alternativas = v.alternativas as unknown as Alternativa[];
    const base = publicView({ ...m, id: x.question_id, enunciado: v.enunciado, alternativas, resposta_correta: "", version: x.question_version } as QRow, x.option_order);
    return {
      position: x.position,
      selected: x.selected,
      marked: x.marked,
      question: base,
      gabarito: finished ? { resposta_correta: v.resposta_correta, alternativas, referencia: m.referencia_ebook } : null,
    };
  });
  return { id: e.id, startedAt: e.started_at, finishedAt: e.finished_at, total: e.total, correct: e.correct_count, score: e.score, config: e.config, items };
}

export async function saveExamAnswer(studentId: string, examId: string, position: number, selected: string | null, marked: boolean) {
  const e = await ownExam(studentId, examId);
  if (e.finished_at) fail("Este simulado já foi finalizado.");
  check(await db.from("exam_questions").update({ selected, marked }).eq("exam_id", examId).eq("position", position));
  return { ok: true };
}

export async function finishExam(studentId: string, examId: string) {
  const e = await ownExam(studentId, examId);
  if (e.finished_at) return { ok: true };
  const eqs = check(await db.from("exam_questions").select("*").eq("exam_id", examId));
  const ids = eqs.map((x) => x.question_id);
  const vers = check(await db.from("question_versions").select("question_id, version, resposta_correta").in("question_id", ids));
  let correct = 0;
  const answers = [];
  for (const x of eqs) {
    const v = vers.find((y) => y.question_id === x.question_id && y.version === x.question_version);
    const ok = !!x.selected && v?.resposta_correta === x.selected;
    if (ok) correct++;
    if (x.selected) answers.push({ student_id: studentId, question_id: x.question_id, question_version: x.question_version, selected: x.selected, is_correct: ok, mode: "simulado", exam_id: examId });
  }
  if (answers.length) check(await db.from("answers").insert(answers));
  check(await db.from("exams").update({ finished_at: new Date().toISOString(), correct_count: correct, score: nota(correct, e.total) }).eq("id", examId));
  return { ok: true };
}

// ---------- Revisão ----------
export async function toggleMark(studentId: string, questionId: string, on: boolean) {
  await requireStudent(studentId);
  if (on) check(await db.from("review_marks").upsert({ student_id: studentId, question_id: questionId }));
  else check(await db.from("review_marks").delete().eq("student_id", studentId).eq("question_id", questionId));
  return { ok: true };
}

export async function listMarks(studentId: string) {
  const marks = check(await db.from("review_marks").select("question_id, created_at").eq("student_id", studentId).order("created_at", { ascending: false }));
  if (!marks.length) return [];
  const qs = check(await db.from("questions").select("id, capitulo, secao, assunto, enunciado, alternativas, resposta_correta, referencia_ebook").in("id", marks.map((m) => m.question_id)));
  return marks.map((m) => qs.find((q) => q.id === m.question_id)).filter((q) => !!q).map((q) => ({ ...q!, alternativas: q!.alternativas as unknown as Alternativa[] }));
}

// ---------- Desempenho ----------
export async function stats(studentId: string) {
  const student = check(await db.from("students").select("display_name, email, consent_granted").eq("id", studentId).maybeSingle());
  if (!student) fail("Sessão do quiz não encontrada. Recarregue a página.");
  const views = check(await db.from("question_views").select("question_id").eq("student_id", studentId));
  const answers = check(await db.from("answers").select("question_id, is_correct, answered_at").eq("student_id", studentId).order("answered_at"));
  const exams = check(await db.from("exams").select("id, started_at, finished_at, total, correct_count, score").eq("student_id", studentId).not("finished_at", "is", null).order("started_at"));
  const marks = check(await db.from("review_marks").select("question_id", { count: "exact", head: false }).eq("student_id", studentId));
  const qIds = [...new Set(answers.map((a) => a.question_id))];
  const meta = qIds.length ? check(await db.from("questions").select("id, capitulo, dificuldade").in("id", qIds)) : [];
  const metaBy = new Map(meta.map((m) => [m.id, m]));
  const group = (key: (a: (typeof answers)[number]) => string | undefined) => {
    const m = new Map<string, { total: number; acertos: number }>();
    for (const a of answers) {
      const k = key(a);
      if (!k) continue;
      const g = m.get(k) ?? { total: 0, acertos: 0 };
      g.total++;
      if (a.is_correct) g.acertos++;
      m.set(k, g);
    }
    return [...m.entries()].map(([k, g]) => ({ chave: k, ...g })).sort((a, b) => a.chave.localeCompare(b.chave));
  };
  const acertos = answers.filter((a) => a.is_correct).length;
  return {
    student,
    vistas: new Set(views.map((v) => v.question_id)).size,
    respondidas: answers.length,
    acertos,
    erros: answers.length - acertos,
    marcadas: marks.length,
    porCapitulo: group((a) => { const c = metaBy.get(a.question_id)?.capitulo; return c ? String(c) : undefined; }),
    porDificuldade: group((a) => metaBy.get(a.question_id)?.dificuldade),
    simulados: exams.map((e) => ({ id: e.id, data: e.started_at, total: e.total, acertos: e.correct_count ?? 0, nota: Number(e.score ?? 0), minutos: Math.max(1, Math.round((new Date(e.finished_at!).getTime() - new Date(e.started_at).getTime()) / 60000)) })),
  };
}

export async function assuntos() {
  const rows = check(await db.from("questions").select("capitulo, assunto").eq("status", "Publicada"));
  const set = new Map<string, number>();
  for (const r of rows) set.set(r.assunto, r.capitulo);
  return [...set.entries()].map(([assunto, capitulo]) => ({ assunto, capitulo })).sort((a, b) => a.capitulo - b.capitulo || a.assunto.localeCompare(b.assunto));
}

// ---------- Administração ----------
export async function importQuestions(list: QuestaoImport[], overwrite: boolean) {
  const ids = list.map((q) => q.id);
  const existing = ids.length ? check(await db.from("questions").select("id, version, enunciado, alternativas, resposta_correta").in("id", ids)) : [];
  const exBy = new Map(existing.map((e) => [e.id, e]));
  let inseridas = 0, atualizadas = 0, ignoradas = 0;
  for (const q of list) {
    const ex = exBy.get(q.id);
    const fields = { capitulo: q.capitulo, secao: q.secao, assunto: q.assunto, tags: q.tags, enunciado: q.enunciado, alternativas: q.alternativas as unknown as never, resposta_correta: q.resposta_correta, dificuldade: q.dificuldade, nivel_cognitivo: q.nivel_cognitivo, referencia_ebook: q.referencia_ebook, pagina_ebook: q.pagina_ebook, status: q.status, observacoes: q.observacoes };
    if (!ex) {
      check(await db.from("questions").insert({ id: q.id, ...fields, version: 1 }));
      check(await db.from("question_versions").insert({ question_id: q.id, version: 1, enunciado: q.enunciado, alternativas: q.alternativas as unknown as never, resposta_correta: q.resposta_correta }));
      inseridas++;
      continue;
    }
    if (!overwrite) { ignoradas++; continue; }
    const changed = ex.enunciado !== q.enunciado || ex.resposta_correta !== q.resposta_correta || JSON.stringify(ex.alternativas) !== JSON.stringify(q.alternativas);
    const version = changed ? ex.version + 1 : ex.version;
    if (changed) check(await db.from("question_versions").insert({ question_id: q.id, version, enunciado: q.enunciado, alternativas: q.alternativas as unknown as never, resposta_correta: q.resposta_correta }));
    check(await db.from("questions").update({ ...fields, version, updated_at: new Date().toISOString() }).eq("id", q.id));
    atualizadas++;
  }
  return { inseridas, atualizadas, ignoradas };
}

export async function existingIds(ids: string[]) {
  if (!ids.length) return [];
  return check(await db.from("questions").select("id").in("id", ids)).map((r) => r.id);
}

export async function adminQuestions() {
  const rows = check(await db.from("questions").select("id, capitulo, secao, assunto, tags, dificuldade, status, alternativas, pagina_ebook, version").order("id"));
  return rows.map((r) => ({ ...r, alternativas: r.alternativas as unknown as Alternativa[] }));
}

export async function consentList() {
  return check(await db.from("students").select("display_name, email, consent_at, consent_version").eq("consent_granted", true).not("email", "is", null).order("consent_at", { ascending: false }));
}
