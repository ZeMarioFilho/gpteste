import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, ClipboardList, Lightbulb, UserRound } from "lucide-react";

export const Route = createFileRoute("/quiz/")({
  head: () => ({
    meta: [
      { title: "Quiz & Simulados — Gerenciamento de Projetos com Ênfase em Teste" },
      { name: "description", content: "Pratique questões com explicações, monte simulados e acompanhe seu desempenho." },
      { property: "og:title", content: "Quiz & Simulados — GP & Teste" },
      { property: "og:description", content: "Pratique questões com explicações, monte simulados e acompanhe seu desempenho." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: QuizHome,
});

const cards = [
  { to: "/quiz/praticar", icon: Lightbulb, title: "Praticar", text: "Uma questão por vez, com correção imediata e a explicação de cada alternativa." },
  { to: "/quiz/simulado", icon: ClipboardList, title: "Simulados", text: "Monte uma prova de 10, 20 ou 30 questões e veja sua nota ao final." },
  { to: "/quiz/desempenho", icon: BarChart3, title: "Meu desempenho", text: "Acertos, simulados realizados e desempenho por capítulo." },
] as const;

function QuizHome() {
  return (
    <>
      <p className="max-w-2xl text-lg text-muted-foreground">
        Teste seus conhecimentos com questões baseadas no e-book da disciplina. As questões não se repetem até você ter visto todas as disponíveis.
      </p>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {cards.map(({ to, icon: Icon, title, text }) => (
          <li key={to}>
            <Link to={to} className="group flex h-full flex-col rounded-lg border-t-4 border-lavender bg-card p-6 shadow-lg transition-transform hover:-translate-y-1">
              <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary"><Icon className="size-6" aria-hidden /></span>
              <h2 className="mt-5 text-3xl text-primary">{title}</h2>
              <p className="mt-2 text-muted-foreground">{text}</p>
              <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-semibold text-primary group-hover:underline">Acessar <ArrowRight className="size-4" /></span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-lg border bg-card p-5">
        <UserRound className="mt-1 size-6 text-primary" aria-hidden />
        <div className="min-w-0">
          <p className="font-semibold">Use sem cadastro.</p>
          <p className="text-sm text-muted-foreground">
            Seu progresso fica neste navegador. Para guardar o desempenho e acessá-lo em outro aparelho, <Link to="/quiz/cadastro" className="font-semibold text-primary underline">informe seu nome e e-mail</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
