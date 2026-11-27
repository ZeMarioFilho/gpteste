import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAPITULOS, QuestionMeta, QuestionOptions, type Gabarito } from "@/components/quiz/QuestionView";
import { useQuizStudent } from "@/hooks/use-quiz-student";
import { answerPracticeFn, assuntosFn, nextPracticeFn, toggleMarkFn } from "@/lib/quiz.functions";

export const Route = createFileRoute("/quiz/praticar")({
  head: () => ({
    meta: [
      { title: "Praticar questões — Quiz & Simulados" },
      { name: "description", content: "Responda uma questão por vez e veja a explicação de cada alternativa." },
      { property: "og:title", content: "Praticar questões — Quiz & Simulados" },
      { property: "og:description", content: "Responda uma questão por vez e veja a explicação de cada alternativa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Praticar,
});

type Next = Awaited<ReturnType<typeof nextPracticeFn>>;

function Praticar() {
  const studentId = useQuizStudent();
  const [cap, setCap] = useState("");
  const [assunto, setAssunto] = useState("");
  const [current, setCurrent] = useState<Next | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<(Gabarito & { correct: boolean }) | null>(null);
  const [marked, setMarked] = useState(false);

  const getAssuntos = useServerFn(assuntosFn);
  const { data: assuntos = [] } = useQuery({ queryKey: ["quiz-assuntos"], queryFn: () => getAssuntos() });
  const next = useServerFn(nextPracticeFn);
  const answer = useServerFn(answerPracticeFn);
  const mark = useServerFn(toggleMarkFn);

  const nextM = useMutation({
    mutationFn: () => next({ data: { studentId: studentId!, filtro: { capitulos: cap ? [Number(cap)] : [], ...(assunto ? { assunto } : {}) } } }),
    onSuccess: (r) => { setCurrent(r); setSelected(null); setResult(null); setMarked(false); },
  });
  const answerM = useMutation({
    mutationFn: () => answer({ data: { studentId: studentId!, questionId: current!.question!.id, version: current!.question!.version, selected: selected! } }),
    onSuccess: (r) => setResult(r),
  });
  const markM = useMutation({
    mutationFn: (on: boolean) => mark({ data: { studentId: studentId!, questionId: current!.question!.id, on } }),
    onSuccess: (_r, on) => setMarked(on),
  });

  const q = current?.question;
  const assuntosDoCap = assuntos.filter((a) => !cap || a.capitulo === Number(cap));

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4 rounded-lg border bg-card p-5">
        <label className="flex flex-col gap-1 text-sm font-medium">
          Abrangência
          <select className="h-10 rounded-md border bg-background px-3" value={cap} onChange={(e) => { setCap(e.target.value); setAssunto(""); }}>
            <option value="">Toda a disciplina</option>
            {CAPITULOS.map((c) => <option key={c} value={c}>Capítulo {c}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Assunto
          <select className="h-10 max-w-xs rounded-md border bg-background px-3" value={assunto} onChange={(e) => setAssunto(e.target.value)}>
            <option value="">Todos os assuntos</option>
            {assuntosDoCap.map((a) => <option key={a.assunto} value={a.assunto}>{a.assunto}</option>)}
          </select>
        </label>
        <Button onClick={() => nextM.mutate()} disabled={!studentId || nextM.isPending}>
          {q ? "Aplicar e sortear nova questão" : "Começar"}
        </Button>
      </div>

      {nextM.isError && <p className="mt-6 text-destructive">{(nextM.error as Error).message}</p>}
      {current && !q && <p className="mt-8 rounded-lg border bg-card p-6 text-muted-foreground">Ainda não há questões publicadas para esse filtro. Tente outra abrangência.</p>}
      {current?.cycleReset && q && <p className="mt-6 text-sm text-muted-foreground">Você já viu todas as questões deste conjunto — recomeçando.</p>}

      {q && (
        <article className="mt-6 rounded-lg border bg-card p-6 shadow-sm">
          <QuestionMeta capitulo={q.capitulo} secao={q.secao} assunto={q.assunto} dificuldade={q.dificuldade} />
          <h2 className="mt-3 font-sans text-lg font-semibold leading-relaxed">{q.enunciado}</h2>
          <QuestionOptions opcoes={q.opcoes} selected={selected} onSelect={setSelected} gabarito={result} />
          {result && (
            <p className={`mt-5 flex items-center gap-2 font-semibold ${result.correct ? "text-success" : "text-destructive"}`}>
              {result.correct ? <CheckCircle2 className="size-5" /> : <XCircle className="size-5" />}
              {result.correct ? "Você acertou!" : "Resposta incorreta. Veja as explicações acima."}
            </p>
          )}
          {answerM.isError && <p className="mt-4 text-destructive">{(answerM.error as Error).message}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            {!result ? (
              <Button onClick={() => answerM.mutate()} disabled={!selected || answerM.isPending}>Responder</Button>
            ) : (
              <Button onClick={() => nextM.mutate()} disabled={nextM.isPending}>Próxima questão</Button>
            )}
            <Button variant="outline" onClick={() => markM.mutate(!marked)} disabled={markM.isPending}>
              {marked ? <BookmarkCheck /> : <Bookmark />} {marked ? "Marcada para revisar" : "Marcar para revisar"}
            </Button>
          </div>
        </article>
      )}
      {!current && <p className="mt-8 text-muted-foreground">Escolha a abrangência e clique em <strong>Começar</strong>. Questões marcadas ficam em <Link to="/quiz/revisar" className="text-primary underline">Revisar</Link>.</p>}
    </div>
  );
}
