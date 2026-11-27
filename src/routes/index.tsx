import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarDays, FileText, Library, ListChecks } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gerenciamento de Projetos com Ênfase em Teste — Portal da Disciplina" },
      { name: "description", content: "E-book, aulas, materiais e plano de ensino da disciplina Gerenciamento de Projetos com Ênfase em Teste." },
      { property: "og:title", content: "Gerenciamento de Projetos com Ênfase em Teste — Portal da Disciplina" },
      { property: "og:description", content: "Do planejamento à governança de projetos de qualidade de software." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const cards = [
  { to: "/ebook", icon: BookOpen, title: "E-book", text: "Leia o livro da disciplina por capítulo, com sumário e busca." },
  { to: "/aulas", icon: CalendarDays, title: "Aulas", text: "Datas, horários e conteúdos dos quatro encontros." },
  { to: "/materiais", icon: Library, title: "Materiais", text: "Slides, áudios, vídeos, infográficos e mapas mentais." },
  { to: "/plano-de-ensino", icon: FileText, title: "Plano de Ensino", text: "Ementa, conteúdo programático e bibliografia." },
  { to: "/quiz", icon: ListChecks, title: "Quiz & Simulados", text: "Teste seus conhecimentos, pratique questões e acompanhe sua evolução na disciplina." },
] as const;

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero text-navy-foreground">
        <div className="neural-lines absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-36 pt-20 md:pt-28">
          <p className="font-[family-name:var(--font-accent)] text-sm font-semibold uppercase tracking-[0.2em] text-navy-foreground/80">Especialização em Teste e Qualidade de Software</p>
          <h1 className="mt-4 max-w-4xl text-6xl leading-[0.95] md:text-8xl">
            Gerenciamento de Projetos <span className="text-lavender">com Ênfase em Teste</span>
          </h1>
          <p className="mt-6 max-w-xl font-[family-name:var(--font-accent)] text-xl italic text-navy-foreground/85">
            Do planejamento à governança de projetos de qualidade de software
          </p>
          <p className="mt-6 flex items-center gap-3 text-sm font-medium tracking-wide text-navy-foreground/80">
            <span className="h-px w-8 bg-lavender" aria-hidden />
            Material elaborado pelo Prof. José Mário Souza
          </p>
        </div>
      </section>

      <section className="relative mx-auto -mt-24 w-full max-w-6xl px-5 pb-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ to, icon: Icon, title, text }) => (
            <li key={to}>
              <Link to={to} className="group flex h-full flex-col rounded-lg border-t-4 border-lavender bg-card p-6 shadow-lg transition-transform hover:-translate-y-1">
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary"><Icon className="size-6" aria-hidden /></span>
                <h2 className="mt-5 text-4xl text-primary">{title}</h2>
                <p className="mt-2 text-muted-foreground">{text}</p>
                <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-semibold text-primary group-hover:underline">Acessar <ArrowRight className="size-4" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
