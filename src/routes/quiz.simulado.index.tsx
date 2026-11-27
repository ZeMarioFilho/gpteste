import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CAPITULOS } from "@/components/quiz/QuestionView";
import { useQuizStudent } from "@/hooks/use-quiz-student";
import { startExamFn } from "@/lib/quiz.functions";

export const Route = createFileRoute("/quiz/simulado/")({
  head: () => ({
    meta: [
      { title: "Montar simulado — Quiz & Simulados" },
      { name: "description", content: "Escolha quantidade, capítulos e dificuldade e faça um simulado da disciplina." },
      { property: "og:title", content: "Montar simulado — Quiz & Simulados" },
      { property: "og:description", content: "Escolha quantidade, capítulos e dificuldade e faça um simulado da disciplina." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MontarSimulado,
});

const QTDS = [10, 20, 30];
const DIFS = [
  { v: "", l: "Todas" },
  { v: "Facil", l: "Fácil" },
  { v: "Intermediaria", l: "Intermediária" },
  { v: "Dificil", l: "Difícil" },
] as const;

function MontarSimulado() {
  const studentId = useQuizStudent();
  const navigate = useNavigate();
  const [total, setTotal] = useState(10);
  const [caps, setCaps] = useState<number[]>([]);
  const [dif, setDif] = useState("");
  const start = useServerFn(startExamFn);
  const m = useMutation({
    mutationFn: () =>
      start({ data: { studentId: studentId!, total, filtro: { capitulos: caps, ...(dif ? { dificuldade: dif as "Facil" } : {}) } } }),
    onSuccess: (r) => navigate({ to: "/quiz/simulado/$id", params: { id: r.examId } }),
  });
  const toggle = (c: number) => setCaps((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));
  const chip = (on: boolean) => `rounded-full border px-4 py-1.5 text-sm font-medium ${on ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary/60"}`;

  return (
    <div className="max-w-2xl space-y-8">
      <fieldset>
        <legend className="font-semibold">Quantidade de questões</legend>
        <div className="mt-3 flex gap-2">
          {QTDS.map((n) => <button key={n} type="button" aria-pressed={total === n} className={chip(total === n)} onClick={() => setTotal(n)}>{n}</button>)}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-semibold">Abrangência</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" aria-pressed={!caps.length} className={chip(!caps.length)} onClick={() => setCaps([])}>Disciplina completa</button>
          {CAPITULOS.map((c) => <button key={c} type="button" aria-pressed={caps.includes(c)} className={chip(caps.includes(c))} onClick={() => toggle(c)}>Capítulo {c}</button>)}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-semibold">Dificuldade</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {DIFS.map((d) => <button key={d.v} type="button" aria-pressed={dif === d.v} className={chip(dif === d.v)} onClick={() => setDif(d.v)}>{d.l}</button>)}
        </div>
      </fieldset>
      <p className="text-sm text-muted-foreground">O gabarito só aparece depois que você finalizar. Você pode navegar entre as questões e marcar as que quiser revisar.</p>
      {m.isError && <p className="text-destructive">{(m.error as Error).message}</p>}
      <Button size="lg" onClick={() => m.mutate()} disabled={!studentId || m.isPending}>Iniciar simulado</Button>
    </div>
  );
}
