import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminQuestionsFn, consentListFn, existingIdsFn, importQuestionsFn, isAdminFn } from "@/lib/quiz-admin.functions";
import { DIFICULDADE_LABEL, STATUS, incompletude, rowToJson, validateQuestions, type QuestaoImport, type Rejeitada } from "@/lib/quiz-schema";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Administração do Quiz — GP & Teste" },
      { name: "robots", content: "noindex" },
      { name: "description", content: "Área do professor para o banco de questões." },
      { property: "og:title", content: "Administração do Quiz — GP & Teste" },
      { property: "og:description", content: "Área do professor para o banco de questões." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data: d }) => setSession(d.session));
    return () => data.subscription.unsubscribe();
  }, []);
  const checkAdmin = useServerFn(isAdminFn);
  const { data: role } = useQuery({ queryKey: ["is-admin", session?.user.id], queryFn: () => checkAdmin(), enabled: !!session });

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
      <h1 className="text-5xl text-primary">Administração do Quiz</h1>
      {session === undefined ? (
        <p className="mt-6 text-muted-foreground">Carregando…</p>
      ) : !session ? (
        <SignIn />
      ) : !role ? (
        <p className="mt-6 text-muted-foreground">Verificando acesso…</p>
      ) : !role.admin ? (
        <div className="mt-6 space-y-4">
          <p>Esta área é restrita ao professor. Você entrou como {session.user.email}.</p>
          <Button variant="outline" onClick={() => supabase.auth.signOut()}>Sair</Button>
        </div>
      ) : (
        <>
          <p className="mt-2 text-sm text-muted-foreground">Conectado como {session.user.email} · <button className="underline" onClick={() => supabase.auth.signOut()}>Sair</button></p>
          <Painel />
          <Importar />
          <Consentimentos />
        </>
      )}
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function SignIn() {
  const [err, setErr] = useState<string | null>(null);
  const go = async (p: "google" | "lovable") => {
    const r = await lovable.auth.signInWithOAuth(p, { redirect_uri: `${window.location.origin}/admin` });
    if (r.error) setErr("Não foi possível entrar. Tente novamente.");
  };
  return (
    <div className="mt-6 max-w-sm space-y-3">
      <p className="text-muted-foreground">Entre com a conta do professor.</p>
      <Button type="button" variant="outline" className="w-full border-[#747775] bg-white text-[#1F1F1F] hover:bg-white" onClick={() => go("google")}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
        Continue with Google
      </Button>
      <Button type="button" variant="outline" className="w-full" onClick={() => go("lovable")}>
        <LovableMark className="size-[18px]" />
        Continue with Lovable
      </Button>
      {err && <p className="text-sm text-destructive">{err}</p>}
    </div>
  );
}

function Painel() {
  const get = useServerFn(adminQuestionsFn);
  const { data = [] } = useQuery({ queryKey: ["admin-questions"], queryFn: () => get() });
  const [busca, setBusca] = useState("");
  const [soIncompletas, setSoIncompletas] = useState(false);
  const count = (k: (q: (typeof data)[number]) => string) => data.reduce<Record<string, number>>((m, q) => ({ ...m, [k(q)]: (m[k(q)] ?? 0) + 1 }), {});
  const porCap = count((q) => `Capítulo ${q.capitulo}`);
  const porDif = count((q) => DIFICULDADE_LABEL[q.dificuldade] ?? q.dificuldade);
  const porStatus = count((q) => q.status);
  const lista = useMemo(() => {
    const b = busca.trim().toLowerCase();
    return data
      .map((q) => ({ ...q, falta: incompletude(q) }))
      .filter((q) => (!b || q.id.toLowerCase().includes(b) || q.assunto.toLowerCase().includes(b)) && (!soIncompletas || q.falta.length));
  }, [data, busca, soIncompletas]);
  const Box = ({ t, m }: { t: string; m: Record<string, number> }) => (
    <section className="rounded-lg border bg-card p-4">
      <h3 className="font-sans text-sm font-semibold">{t}</h3>
      <ul className="mt-2 space-y-1 text-sm">{Object.entries(m).sort().map(([k, v]) => <li key={k} className="flex justify-between"><span>{k}</span><strong>{v}</strong></li>)}</ul>
    </section>
  );
  return (
    <section className="mt-8">
      <h2 className="text-3xl text-primary">Banco de questões · {data.length} questões</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Box t="Por capítulo" m={porCap} />
        <Box t="Por dificuldade" m={porDif} />
        <Box t="Por status" m={Object.fromEntries(STATUS.map((s) => [s, porStatus[s] ?? 0]))} />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Input placeholder="Pesquisar por ID ou assunto" value={busca} onChange={(e) => setBusca(e.target.value)} className="max-w-sm" aria-label="Pesquisar por ID ou assunto" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={soIncompletas} onChange={(e) => setSoIncompletas(e.target.checked)} /> Só incompletas</label>
      </div>
      <div className="mt-4 max-h-[480px] overflow-auto rounded-lg border bg-card">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-secondary text-left"><tr><th className="p-2">ID</th><th className="p-2">Cap.</th><th className="p-2">Assunto</th><th className="p-2">Dificuldade</th><th className="p-2">Status</th><th className="p-2">Versão</th><th className="p-2">Pendências</th></tr></thead>
          <tbody>
            {lista.slice(0, 500).map((q) => (
              <tr key={q.id} className="border-t"><td className="p-2 font-mono">{q.id}</td><td className="p-2">{q.capitulo}</td><td className="p-2">{q.assunto}</td><td className="p-2">{DIFICULDADE_LABEL[q.dificuldade]}</td><td className="p-2">{q.status}</td><td className="p-2">{q.version}</td><td className="p-2 text-muted-foreground">{q.falta.join(", ")}</td></tr>
            ))}
          </tbody>
        </table>
        {lista.length > 500 && <p className="p-2 text-xs text-muted-foreground">Mostrando 500 de {lista.length}. Refine a pesquisa.</p>}
      </div>
    </section>
  );
}

function Importar() {
  const qc = useQueryClient();
  const checkIds = useServerFn(existingIdsFn);
  const doImport = useServerFn(importQuestionsFn);
  const [parsed, setParsed] = useState<{ validas: QuestaoImport[]; rejeitadas: Rejeitada[]; existentes: string[] } | null>(null);
  const [overwrite, setOverwrite] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [resultado, setResultado] = useState<string | null>(null);

  const onFile = async (file: File) => {
    setErro(null); setResultado(null); setParsed(null);
    try {
      let raw: unknown[];
      if (file.name.toLowerCase().endsWith(".json")) {
        const j = JSON.parse(await file.text()) as { questions?: unknown };
        if (!Array.isArray(j.questions)) throw new Error("O JSON precisa ter a lista \"questions\", como no modelo.");
        raw = j.questions;
      } else {
        const { readSheet } = await import("read-excel-file/browser");
        const rows = await readSheet(file, "Questoes");
        const [header, ...body] = rows;
        if (!header?.includes("id") || !header.includes("alternativa_A")) throw new Error("A aba \"Questoes\" precisa ter as colunas do modelo.");
        raw = body
          .filter((r) => r.some((c: unknown) => c != null && String(c).trim() !== ""))
          .map((r) => rowToJson(Object.fromEntries(header.map((h: unknown, i: number) => [String(h), r[i]]))));
      }
      const v = validateQuestions(raw);
      const existentes = await checkIds({ data: { ids: v.validas.map((q) => q.id) } });
      setParsed({ ...v, existentes });
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível ler o arquivo.");
    }
  };
  const m = useMutation({
    mutationFn: async () => {
      const tot = { inseridas: 0, atualizadas: 0, ignoradas: 0 };
      const list = parsed!.validas;
      for (let i = 0; i < list.length; i += 200) {
        const r = await doImport({ data: { questions: list.slice(i, i + 200), overwrite } });
        tot.inseridas += r.inseridas; tot.atualizadas += r.atualizadas; tot.ignoradas += r.ignoradas;
      }
      return tot;
    },
    onSuccess: (t) => {
      setResultado(`${t.inseridas} inseridas, ${t.atualizadas} atualizadas, ${t.ignoradas} já existentes mantidas sem alteração.`);
      setParsed(null);
      qc.invalidateQueries({ queryKey: ["admin-questions"] });
    },
  });

  return (
    <section className="mt-12">
      <h2 className="text-3xl text-primary">Importar questões</h2>
      <p className="mt-2 text-sm text-muted-foreground">Envie a planilha modelo (aba “Questoes”) ou o JSON de importação. Nada é gravado antes da sua confirmação.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href="/modelo-banco-questoes-quiz.xlsx"
          download="Modelo_Banco_Questoes_Quiz.xlsx"
          className="inline-flex h-10 items-center gap-2 rounded-md border border-[#747775] bg-white px-4 text-sm font-medium text-[#1F1F1F] transition-colors hover:bg-white/90"
        >
          <DownloadIcon />
          Baixar modelo em planilha (.xlsx)
        </a>
        <a
          href="/modelo-importacao-quiz.json"
          download="modelo_importacao_quiz.json"
          className="inline-flex h-10 items-center gap-2 rounded-md border border-[#747775] bg-white px-4 text-sm font-medium text-[#1F1F1F] transition-colors hover:bg-white/90"
        >
          <DownloadIcon />
          Baixar modelo em JSON
        </a>
      </div>
      <input type="file" accept=".xlsx,.json" className="mt-4 block text-sm" aria-label="Arquivo de questões" onChange={(e) => { const f = e.target.files?.[0]; if (f) void onFile(f); }} />
      {erro && <p className="mt-3 text-destructive">{erro}</p>}
      {resultado && <p className="mt-3 font-semibold text-success">Importação concluída: {resultado}</p>}
      {parsed && (
        <div className="mt-5 space-y-4 rounded-lg border bg-card p-5">
          <p><strong>{parsed.validas.length}</strong> questões válidas ({parsed.validas.length - parsed.existentes.length} novas, {parsed.existentes.length} com ID já cadastrado) · <strong>{parsed.rejeitadas.length}</strong> rejeitadas.</p>
          {parsed.rejeitadas.length > 0 && (
            <details open className="text-sm">
              <summary className="cursor-pointer font-semibold text-destructive">Questões rejeitadas</summary>
              <ul className="mt-2 max-h-56 space-y-1 overflow-auto">{parsed.rejeitadas.map((r) => <li key={r.index}>Linha {r.index + 1}{r.id ? ` (${r.id})` : ""}: {r.erros.join("; ")}</li>)}</ul>
            </details>
          )}
          <details className="text-sm">
            <summary className="cursor-pointer font-semibold">Prévia das válidas</summary>
            <ul className="mt-2 max-h-56 space-y-1 overflow-auto">{parsed.validas.slice(0, 200).map((q) => <li key={q.id}><span className="font-mono">{q.id}</span> · Cap. {q.capitulo} · {q.status} · {q.enunciado.slice(0, 90)}{parsed.existentes.includes(q.id) ? " · já existe" : ""}</li>)}</ul>
          </details>
          {parsed.existentes.length > 0 && (
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="mt-1" checked={overwrite} onChange={(e) => setOverwrite(e.target.checked)} />
              <span>Atualizar as {parsed.existentes.length} questões já cadastradas. Cada alteração gera uma nova versão; resultados anteriores dos alunos não mudam.</span>
            </label>
          )}
          {m.isError && <p className="text-destructive">{(m.error as Error).message}</p>}
          <Button onClick={() => m.mutate()} disabled={!parsed.validas.length || m.isPending}>{m.isPending ? "Importando…" : "Confirmar importação"}</Button>
        </div>
      )}
    </section>
  );
}

function Consentimentos() {
  const get = useServerFn(consentListFn);
  const { data: consentData } = useQuery({ queryKey: ["admin-consent"], queryFn: () => get() });
  const data = consentData ?? [];
  return (
    <section className="mt-12">
      <h2 className="text-3xl text-primary">Alunos que autorizaram comunicações · {data.length}</h2>
      <ul className="mt-4 divide-y rounded-lg border bg-card text-sm">
        {data.map((s) => <li key={s.email} className="p-3">{s.display_name} · {s.email} · desde {s.consent_at ? new Date(s.consent_at).toLocaleDateString("pt-BR") : "—"}</li>)}
        {!data.length && <li className="p-3 text-muted-foreground">Ninguém autorizou ainda.</li>}
      </ul>
    </section>
  );
}
