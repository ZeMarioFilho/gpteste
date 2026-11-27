import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Quiz & Simulados — Gerenciamento de Projetos com Ênfase em Teste" },
      { name: "description", content: "Pratique questões, faça simulados e acompanhe sua evolução na disciplina." },
      { property: "og:title", content: "Quiz & Simulados — GP & Teste" },
      { property: "og:description", content: "Teste seus conhecimentos, pratique questões e acompanhe sua evolução na disciplina." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: QuizLayout,
});

const tabs = [
  { to: "/quiz/praticar", label: "Praticar" },
  { to: "/quiz/simulado", label: "Simulados" },
  { to: "/quiz/desempenho", label: "Meu desempenho" },
  { to: "/quiz/revisar", label: "Revisar" },
] as const;

function QuizLayout() {
  return (
    <div className="flex-1 bg-background">
      <section className="bg-hero text-navy-foreground">
        <div className="mx-auto max-w-5xl px-5 pb-6 pt-10">
          <Link to="/quiz" className="font-display text-5xl md:text-6xl">Quiz <span className="text-lavender">&amp;</span> Simulados</Link>
          <nav aria-label="Quiz" className="mt-6 flex flex-wrap gap-2">
            {tabs.map((t) => (
              <Link key={t.to} to={t.to} className="rounded-full border border-navy-foreground/30 px-4 py-1.5 text-sm font-medium text-navy-foreground/85 hover:bg-navy-foreground/10" activeProps={{ className: "bg-lavender text-navy border-lavender" }}>
                {t.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-5 py-10">
        <Outlet />
      </div>
    </div>
  );
}
