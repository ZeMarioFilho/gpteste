import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { QuestionMeta, QuestionOptions } from "@/components/quiz/QuestionView";
import { useQuizStudent } from "@/hooks/use-quiz-student";
import { listMarksFn, toggleMarkFn } from "@/lib/quiz.functions";

export const Route = createFileRoute("/quiz/revisar")({
  head: () => ({
    meta: [
      { title: "Questões para revisar — Quiz & Simulados" },
      { name: "description", content: "Questões que você marcou para revisar, com gabarito e explicações." },
      { property: "og:title", content: "Questões para revisar — Quiz & Simulados" },
      { property: "og:description", content: "Questões que você marcou para revisar, com gabarito e explicações." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Revisar,
});

function Revisar() {
  const studentId = useQuizStudent();
  const qc = useQueryClient();
  const list = useServerFn(listMarksFn);
  const toggle = useServerFn(toggleMarkFn);
  const key = ["quiz-marks", studentId];
  const { data, error } = useQuery({ queryKey: key, queryFn: () => list({ data: { studentId: studentId! } }), enabled: !!studentId });
  const m = useMutation({ mutationFn: (qid: string) => toggle({ data: { studentId: studentId!, questionId: qid, on: false } }), onSuccess: () => qc.invalidateQueries({ queryKey: key }) });
  if (error) return <p className="text-destructive">{(error as Error).message}</p>;
  if (!data) return <p className="text-muted-foreground">Carregando…</p>;
  if (!data.length) return <p className="text-muted-foreground">Nenhuma questão marcada. Use “Marcar para revisar” em <Link to="/quiz/praticar" className="text-primary underline">Praticar</Link>.</p>;
  return (
    <ol className="space-y-6">
      {data.map((q) => (
        <li key={q.id} className="rounded-lg border bg-card p-6">
          <QuestionMeta capitulo={q.capitulo} secao={q.secao} assunto={q.assunto} />
          <h2 className="mt-2 font-sans text-base font-semibold leading-relaxed">{q.enunciado}</h2>
          <QuestionOptions opcoes={q.alternativas} selected={null} gabarito={{ resposta_correta: q.resposta_correta, alternativas: q.alternativas }} />
          <p className="mt-3 text-xs text-muted-foreground">Referência: {q.referencia_ebook}</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => m.mutate(q.id)} disabled={m.isPending}>Remover da revisão</Button>
        </li>
      ))}
    </ol>
  );
}
