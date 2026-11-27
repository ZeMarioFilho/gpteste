import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { setStudentId, useQuizStudent } from "@/hooks/use-quiz-student";
import { deleteStudentFn, setConsentFn, statsFn } from "@/lib/quiz.functions";
import { CONSENT_TEXT, DIFICULDADE_LABEL } from "@/lib/quiz-schema";

export const Route = createFileRoute("/quiz/desempenho")({
  head: () => ({
    meta: [
      { title: "Meu desempenho — Quiz & Simulados" },
      { name: "description", content: "Acompanhe acertos, simulados e evolução por capítulo." },
      { property: "og:title", content: "Meu desempenho — Quiz & Simulados" },
      { property: "og:description", content: "Acompanhe acertos, simulados e evolução por capítulo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Desempenho,
});

const pct = (a: number, t: number) => (t ? Math.round((a / t) * 100) : 0);

function Barra({ label, a, t }: { label: string; a: number; t: number }) {
  return (
    <li>
      <div className="flex justify-between text-sm"><span>{label}</span><span className="font-semibold">{pct(a, t)}% ({a}/{t})</span></div>
      <div className="mt-1 h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${pct(a, t)}%` }} /></div>
    </li>
  );
}

function Desempenho() {
  const studentId = useQuizStudent();
  const qc = useQueryClient();
  const get = useServerFn(statsFn);
  const consent = useServerFn(setConsentFn);
  const del = useServerFn(deleteStudentFn);
  const [confirmDel, setConfirmDel] = useState(false);
  const key = ["quiz-stats", studentId];
  const { data, error } = useQuery({ queryKey: key, queryFn: () => get({ data: { studentId: studentId! } }), enabled: !!studentId });
  const consentM = useMutation({ mutationFn: (g: boolean) => consent({ data: { studentId: studentId!, granted: g } }), onSuccess: () => qc.invalidateQueries({ queryKey: key }) });
  const delM = useMutation({ mutationFn: () => del({ data: { studentId: studentId! } }), onSuccess: () => { qc.clear(); setStudentId(null); setConfirmDel(false); } });

  if (error) return <p className="text-destructive">{(error as Error).message}</p>;
  if (!data) return <p className="text-muted-foreground">Carregando…</p>;
  const s = data.student;

  return (
    <div className="space-y-10">
      <div className="rounded-lg border bg-card p-5 text-sm">
        {s.email ? (
          <p>Desempenho guardado para <strong>{s.display_name}</strong> ({s.email}).</p>
        ) : (
          <p>Você está usando sem cadastro. <Link to="/quiz/cadastro" className="font-semibold text-primary underline">Guarde seu desempenho</Link> para acessá-lo em outro aparelho.</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {[["Vistas", data.vistas], ["Respondidas", data.respondidas], ["Acertos", data.acertos], ["Erros", data.erros], ["Aproveitamento", `${pct(data.acertos, data.respondidas)}%`], ["Para revisar", data.marcadas]].map(([l, v]) => (
          <div key={l as string} className="rounded-lg border-t-4 border-lavender bg-card p-4 shadow-sm">
            <p className="text-xs text-muted-foreground">{l}</p>
            <p className="mt-1 font-display text-3xl text-primary">{v}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-lg border bg-card p-5">
          <h2 className="font-sans text-base font-semibold">Por capítulo</h2>
          {data.porCapitulo.length ? <ul className="mt-4 space-y-3">{data.porCapitulo.map((g) => <Barra key={g.chave} label={`Capítulo ${g.chave}`} a={g.acertos} t={g.total} />)}</ul> : <p className="mt-3 text-sm text-muted-foreground">Responda algumas questões para ver.</p>}
        </section>
        <section className="rounded-lg border bg-card p-5">
          <h2 className="font-sans text-base font-semibold">Por dificuldade</h2>
          {data.porDificuldade.length ? <ul className="mt-4 space-y-3">{data.porDificuldade.map((g) => <Barra key={g.chave} label={DIFICULDADE_LABEL[g.chave] ?? g.chave} a={g.acertos} t={g.total} />)}</ul> : <p className="mt-3 text-sm text-muted-foreground">Responda algumas questões para ver.</p>}
        </section>
      </div>

      <section>
        <h2 className="text-3xl text-primary">Simulados realizados</h2>
        {data.simulados.length ? (
          <>
            <div className="mt-4 flex h-32 items-end gap-2 rounded-lg border bg-card p-4" aria-label="Evolução das notas">
              {data.simulados.map((e) => <div key={e.id} title={`Nota ${e.nota}`} className="w-6 rounded-t bg-primary" style={{ height: `${Math.max(4, e.nota * 10)}%` }} />)}
            </div>
            <ul className="mt-4 divide-y rounded-lg border bg-card">
              {data.simulados.slice().reverse().map((e) => (
                <li key={e.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 p-4 text-sm">
                  <span>{new Date(e.data).toLocaleDateString("pt-BR")} · {e.acertos}/{e.total} acertos · {e.minutos} min</span>
                  <Link to="/quiz/simulado/$id" params={{ id: e.id }} className="font-semibold text-primary underline">Nota {e.nota.toFixed(1).replace(".", ",")}</Link>
                </li>
              ))}
            </ul>
          </>
        ) : <p className="mt-3 text-muted-foreground">Nenhum simulado finalizado ainda.</p>}
      </section>

      {s.email && (
        <section className="rounded-lg border bg-card p-5">
          <h2 className="font-sans text-base font-semibold">Comunicações por e-mail</h2>
          <label className="mt-3 flex items-start gap-3 text-sm">
            <input type="checkbox" className="mt-1 size-4" checked={s.consent_granted} disabled={consentM.isPending} onChange={(e) => consentM.mutate(e.target.checked)} />
            <span>{CONSENT_TEXT}</span>
          </label>
        </section>
      )}

      <section className="rounded-lg border border-destructive/40 bg-card p-5">
        <h2 className="font-sans text-base font-semibold">Excluir meu histórico</h2>
        <p className="mt-2 text-sm text-muted-foreground">Apaga seu nome, e-mail, questões vistas, respostas, simulados e marcações. Não é possível desfazer.</p>
        {!confirmDel ? (
          <Button variant="outline" className="mt-4" onClick={() => setConfirmDel(true)}>Excluir histórico</Button>
        ) : (
          <div className="mt-4 flex gap-2">
            <Button variant="destructive" onClick={() => delM.mutate()} disabled={delM.isPending}>Sim, excluir tudo</Button>
            <Button variant="outline" onClick={() => setConfirmDel(false)}>Cancelar</Button>
          </div>
        )}
      </section>
    </div>
  );
}
