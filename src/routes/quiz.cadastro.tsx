import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setStudentId, useQuizStudent } from "@/hooks/use-quiz-student";
import { recoverByEmailFn, registerStudentFn } from "@/lib/quiz.functions";
import { CONSENT_TEXT } from "@/lib/quiz-schema";

export const Route = createFileRoute("/quiz/cadastro")({
  head: () => ({
    meta: [
      { title: "Guardar meu desempenho — Quiz & Simulados" },
      { name: "description", content: "Informe nome e e-mail para guardar seu desempenho e acessá-lo em outro aparelho." },
      { property: "og:title", content: "Guardar meu desempenho — Quiz & Simulados" },
      { property: "og:description", content: "Informe nome e e-mail para guardar seu desempenho e acessá-lo em outro aparelho." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Cadastro,
});

function Cadastro() {
  const studentId = useQuizStudent();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const reg = useServerFn(registerStudentFn);
  const rec = useServerFn(recoverByEmailFn);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [emailRec, setEmailRec] = useState("");
  const done = (id: string) => { setStudentId(id); qc.clear(); navigate({ to: "/quiz/desempenho" }); };
  const regM = useMutation({ mutationFn: () => reg({ data: { studentId: studentId!, name: nome, email, consent } }), onSuccess: (r) => done(r.id) });
  const recM = useMutation({ mutationFn: () => rec({ data: { studentId: studentId!, email: emailRec } }), onSuccess: (r) => { if (r.found) done(r.id); } });
  const submit = (fn: () => void) => (e: FormEvent) => { e.preventDefault(); fn(); };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <form onSubmit={submit(() => regM.mutate())} className="rounded-lg border-t-4 border-lavender bg-card p-6 shadow-sm">
        <h2 className="text-3xl text-primary">Guardar meu desempenho</h2>
        <p className="mt-2 text-sm text-muted-foreground">Sem senha. O que você já fez neste navegador fica guardado no seu cadastro.</p>
        <div className="mt-5 space-y-4">
          <div className="space-y-1"><Label htmlFor="nome">Nome de exibição</Label><Input id="nome" required maxLength={80} value={nome} onChange={(e) => setNome(e.target.value)} /></div>
          <div className="space-y-1"><Label htmlFor="email">E-mail</Label><Input id="email" type="email" required maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" className="mt-1 size-4" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>{CONSENT_TEXT} (opcional)</span>
          </label>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Privacidade: guardamos apenas nome, e-mail e seu histórico de estudo no quiz. O e-mail não é verificado, então quem souber seu e-mail poderá ver seu desempenho. Você pode excluir tudo a qualquer momento em “Meu desempenho”.
        </p>
        {regM.isError && <p className="mt-3 text-sm text-destructive">{(regM.error as Error).message}</p>}
        <Button type="submit" className="mt-5" disabled={!studentId || regM.isPending}>Guardar</Button>
      </form>

      <form onSubmit={submit(() => recM.mutate())} className="rounded-lg border bg-card p-6">
        <h2 className="text-3xl text-primary">Já tenho cadastro</h2>
        <p className="mt-2 text-sm text-muted-foreground">Em outro aparelho? Informe o mesmo e-mail para continuar de onde parou.</p>
        <div className="mt-5 space-y-1"><Label htmlFor="email-rec">E-mail</Label><Input id="email-rec" type="email" required value={emailRec} onChange={(e) => setEmailRec(e.target.value)} /></div>
        {recM.data && !recM.data.found && <p className="mt-3 text-sm text-destructive">Não encontramos esse e-mail. Confira ou faça o cadastro ao lado.</p>}
        {recM.isError && <p className="mt-3 text-sm text-destructive">{(recM.error as Error).message}</p>}
        <Button type="submit" variant="outline" className="mt-5" disabled={!studentId || recM.isPending}>Recuperar histórico</Button>
      </form>
    </div>
  );
}
