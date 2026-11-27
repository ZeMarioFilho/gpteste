import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { QuestionMeta, QuestionOptions } from "@/components/quiz/QuestionView";
import { useQuizStudent } from "@/hooks/use-quiz-student";
import { finishExamFn, getExamFn, saveExamAnswerFn } from "@/lib/quiz.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/quiz/simulado/$id")({
  head: () => ({
    meta: [
      { title: "Simulado — Quiz & Simulados" },
      { name: "robots", content: "noindex" },
      { name: "description", content: "Simulado da disciplina Gerenciamento de Projetos com Ênfase em Teste." },
      { property: "og:title", content: "Simulado — Quiz & Simulados" },
      { property: "og:description", content: "Simulado da disciplina Gerenciamento de Projetos com Ênfase em Teste." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Simulado,
});

type Exam = Awaited<ReturnType<typeof getExamFn>>;

function Simulado() {
  const { id } = Route.useParams();
  const studentId = useQuizStudent();
  const get = useServerFn(getExamFn);
  const key = ["quiz-exam", id, studentId];
  const { data, error, isLoading } = useQuery({ queryKey: key, queryFn: () => get({ data: { studentId: studentId!, examId: id } }), enabled: !!studentId });
  if (error) return <p className="text-destructive">{(error as Error).message} <Link to="/quiz/simulado" className="underline">Montar outro simulado</Link></p>;
  if (isLoading || !data) return <p className="text-muted-foreground">Carregando simulado…</p>;
  return data.finishedAt ? <Resultado exam={data} /> : <Prova exam={data} queryKey={key} studentId={studentId!} />;
}

function Prova({ exam, queryKey, studentId }: { exam: Exam; queryKey: unknown[]; studentId: string }) {
  const qc = useQueryClient();
  const [pos, setPos] = useState(() => Math.max(0, exam.items.findIndex((i) => !i.selected)));
  const [confirm, setConfirm] = useState(false);
  const save = useServerFn(saveExamAnswerFn);
  const finish = useServerFn(finishExamFn);
  const saveM = useMutation({
    mutationFn: (v: { position: number; selected: string | null; marked: boolean }) => save({ data: { studentId, examId: exam.id, ...v } }),
    onMutate: (v) => {
      qc.setQueryData<Exam>(queryKey, (old) => old && { ...old, items: old.items.map((i) => (i.position === v.position ? { ...i, selected: v.selected, marked: v.marked } : i)) });
    },
  });
  const finishM = useMutation({
    mutationFn: () => finish({ data: { studentId, examId: exam.id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey }),
  });
  const item = exam.items[pos]!;
  const respondidas = exam.items.filter((i) => i.selected).length;
  const faltam = exam.items.length - respondidas;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px]">
      <div className="min-w-0">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Questão {pos + 1} de {exam.items.length}</span>
          <span>{respondidas} respondidas</span>
        </div>
        <Progress value={(respondidas / exam.items.length) * 100} className="mt-2" aria-label="Progresso do simulado" />
        <article className="mt-6 rounded-lg border bg-card p-6 shadow-sm">
          <QuestionMeta capitulo={item.question.capitulo} secao={item.question.secao} assunto={item.question.assunto} />
          <h2 className="mt-3 font-sans text-lg font-semibold leading-relaxed">{item.question.enunciado}</h2>
          <QuestionOptions opcoes={item.question.opcoes} selected={item.selected} onSelect={(c) => saveM.mutate({ position: item.position, selected: c, marked: item.marked })} />
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="outline" disabled={pos === 0} onClick={() => setPos(pos - 1)}>Anterior</Button>
            <Button variant="outline" disabled={pos === exam.items.length - 1} onClick={() => setPos(pos + 1)}>Próxima</Button>
            <Button variant="ghost" onClick={() => saveM.mutate({ position: item.position, selected: item.selected, marked: !item.marked })}>
              {item.marked ? <BookmarkCheck /> : <Bookmark />} {item.marked ? "Marcada para revisar" : "Marcar para revisar"}
            </Button>
          </div>
        </article>
      </div>
      <aside>
        <p className="text-sm font-semibold">Questões</p>
        <ol className="mt-3 grid grid-cols-5 gap-2">
          {exam.items.map((i, idx) => (
            <li key={i.position}>
              <button
                type="button"
                aria-label={`Ir para a questão ${idx + 1}`}
                aria-current={idx === pos}
                onClick={() => setPos(idx)}
                className={cn("relative flex size-10 items-center justify-center rounded-md border text-sm font-semibold", i.selected ? "border-primary bg-primary text-primary-foreground" : "bg-card", idx === pos && "ring-3 ring-ring")}
              >
                {idx + 1}
                {i.marked && <span className="absolute -right-1 -top-1 size-3 rounded-full bg-lavender" aria-label="marcada" />}
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-6 space-y-3">
          {!confirm ? (
            <Button className="w-full" onClick={() => setConfirm(true)}>Finalizar simulado</Button>
          ) : (
            <div className="rounded-lg border bg-card p-4 text-sm">
              <p>{faltam ? `Ainda faltam ${faltam} questões sem resposta. ` : ""}Deseja finalizar e ver o resultado?</p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" onClick={() => finishM.mutate()} disabled={finishM.isPending}>Sim, finalizar</Button>
                <Button size="sm" variant="outline" onClick={() => setConfirm(false)}>Voltar</Button>
              </div>
            </div>
          )}
          {finishM.isError && <p className="text-sm text-destructive">{(finishM.error as Error).message}</p>}
        </div>
      </aside>
    </div>
  );
}

function Resultado({ exam }: { exam: Exam }) {
  const acertos = exam.correct ?? 0;
  const pct = exam.total ? Math.round((acertos / exam.total) * 100) : 0;
  const minutos = Math.max(1, Math.round((new Date(exam.finishedAt!).getTime() - new Date(exam.startedAt).getTime()) / 60000));
  const porGrupo = (key: (i: Exam["items"][number]) => string) => {
    const m = new Map<string, { t: number; a: number }>();
    for (const i of exam.items) {
      const g = m.get(key(i)) ?? { t: 0, a: 0 };
      g.t++;
      if (i.selected && i.selected === i.gabarito?.resposta_correta) g.a++;
      m.set(key(i), g);
    }
    return [...m.entries()].sort(([a], [b]) => a.localeCompare(b));
  };
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          ["Nota", String(Number(exam.score ?? 0).toFixed(1)).replace(".", ",")],
          ["Aproveitamento", `${pct}%`],
          ["Acertos / erros", `${acertos} / ${exam.total - acertos}`],
          ["Tempo", `${minutos} min`],
        ].map(([l, v]) => (
          <div key={l} className="rounded-lg border-t-4 border-lavender bg-card p-5 shadow-sm">
            <p className="text-sm text-muted-foreground">{l}</p>
            <p className="mt-1 font-display text-4xl text-primary">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {[["Por capítulo", porGrupo((i) => `Capítulo ${i.question.capitulo}`)], ["Por assunto", porGrupo((i) => i.question.assunto)]].map(([t, rows]) => (
          <section key={t as string} className="rounded-lg border bg-card p-5">
            <h2 className="font-sans text-base font-semibold">{t as string}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {(rows as [string, { t: number; a: number }][]).map(([k, g]) => (
                <li key={k} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3"><span className="truncate">{k}</span><span className="font-semibold">{g.a}/{g.t}</span></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <h2 className="mt-10 text-3xl text-primary">Revisão das questões</h2>
      <ol className="mt-4 space-y-6">
        {exam.items.map((i, idx) => {
          const ok = !!i.selected && i.selected === i.gabarito?.resposta_correta;
          return (
            <li key={i.position} className="rounded-lg border bg-card p-6">
              <p className={`flex items-center gap-2 text-sm font-semibold ${ok ? "text-success" : "text-destructive"}`}>
                {ok ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />} Questão {idx + 1} — {ok ? "acertou" : i.selected ? "errou" : "sem resposta"}
              </p>
              <div className="mt-2"><QuestionMeta capitulo={i.question.capitulo} secao={i.question.secao} assunto={i.question.assunto} /></div>
              <h3 className="mt-2 font-sans text-base font-semibold leading-relaxed">{i.question.enunciado}</h3>
              <QuestionOptions opcoes={i.question.opcoes} selected={i.selected} gabarito={i.gabarito} />
              {i.gabarito?.referencia && <p className="mt-3 text-xs text-muted-foreground">Referência: {i.gabarito.referencia}</p>}
            </li>
          );
        })}
      </ol>
      <div className="mt-8 flex gap-3">
        <Button asChild><Link to="/quiz/simulado">Novo simulado</Link></Button>
        <Button asChild variant="outline"><Link to="/quiz/desempenho">Meu desempenho</Link></Button>
      </div>
    </div>
  );
}
