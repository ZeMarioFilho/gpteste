import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock, CircleCheck, CircleDashed } from "lucide-react";
import { chapterLabel, type Aula } from "@/content/aulas";
import { cn } from "@/lib/utils";

export function AulaCards({ aulas }: { aulas: Aula[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {aulas.map((a) => (
        <li key={a.slug} className="flex">
          <AulaCard aula={a} />
        </li>
      ))}
    </ul>
  );
}

function AulaCard({ aula: a }: { aula: Aula }) {
  const ready = a.status === "disponivel";
  const body = (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-dashed pb-3 font-display text-xs uppercase tracking-wider text-muted-foreground">
        <span>TC-{String(a.number).padStart(2, "0")}</span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 font-semibold",
            ready ? "text-primary" : "text-secondary-foreground",
          )}
        >
          {ready ? <CircleCheck className="size-4" aria-hidden /> : <CircleDashed className="size-4" aria-hidden />}
          {ready ? "Disponível" : "Em construção"}
        </span>
      </div>
      <h3 className={cn("mt-4 text-xl leading-snug", ready && "group-hover:text-primary")}>{a.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{chapterLabel(a.chapters)}</p>
      <dl className="mt-5 grid grid-cols-2 gap-3 rounded-sm bg-muted p-3 text-sm">
        <div>
          <dt className="font-display text-[10px] uppercase tracking-wider text-muted-foreground">Data</dt>
          <dd className="mt-1 flex items-center gap-1.5 font-semibold">
            <CalendarDays className="size-4 text-primary" aria-hidden />
            {a.date ? `${a.weekday}, ${a.date}` : "A definir"}
          </dd>
        </div>
        <div>
          <dt className="font-display text-[10px] uppercase tracking-wider text-muted-foreground">Horário</dt>
          <dd className="mt-1 flex items-center gap-1.5 font-semibold">
            <Clock className="size-4 text-primary" aria-hidden />
            {a.time ?? "—"}
          </dd>
        </div>
      </dl>
      {ready && (
        <span className="mt-auto flex items-center gap-1 pt-6 font-display text-sm font-semibold text-primary">
          Detalhar aula <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      )}
    </>
  );
  const cls =
    "group flex w-full flex-col rounded-sm border border-l-4 border-l-primary bg-card p-6 text-card-foreground";
  return ready ? (
    <Link
      to="/aulas/$aula"
      params={{ aula: a.slug }}
      className={cn(cls, "shadow-sm transition hover:-translate-y-0.5 hover:shadow-md")}
    >
      {body}
    </Link>
  ) : (
    <div
      className={cn(cls, "border-dashed border-l-secondary-foreground bg-muted/40")}
      aria-label={`Aula ${a.number}, em construção`}
    >
      {body}
    </div>
  );
}
