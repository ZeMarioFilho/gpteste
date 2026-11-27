import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { DIFICULDADE_LABEL, type Alternativa } from "@/lib/quiz-schema";

const LETRAS = ["A", "B", "C", "D", "E"];

export type OpcaoPublica = { codigo: string; texto: string };
export type Gabarito = { resposta_correta: string; alternativas: Alternativa[]; referencia?: string };

export function QuestionMeta({ capitulo, secao, assunto, dificuldade }: { capitulo: number; secao: string; assunto: string; dificuldade?: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      Capítulo {capitulo} · Seção {secao} · {assunto}
      {dificuldade ? ` · ${DIFICULDADE_LABEL[dificuldade] ?? dificuldade}` : ""}
    </p>
  );
}

/** Alternativas embaralhadas: a letra exibida é a posição; a resposta é guardada pelo código original. */
export function QuestionOptions({
  opcoes,
  selected,
  onSelect,
  gabarito,
  disabled,
}: {
  opcoes: OpcaoPublica[];
  selected: string | null;
  onSelect?: (codigo: string) => void;
  gabarito?: Gabarito | null;
  disabled?: boolean;
}) {
  return (
    <ul className="mt-5 space-y-3" role="radiogroup">
      {opcoes.map((o, i) => {
        const isSel = selected === o.codigo;
        const isCorrect = gabarito?.resposta_correta === o.codigo;
        const exp = gabarito?.alternativas.find((a) => a.codigo === o.codigo)?.explicacao;
        return (
          <li key={o.codigo}>
            <button
              type="button"
              role="radio"
              aria-checked={isSel}
              disabled={disabled || !!gabarito}
              onClick={() => onSelect?.(o.codigo)}
              className={cn(
                "grid w-full grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-lg border-2 bg-card p-4 text-left transition-colors",
                !gabarito && "hover:border-primary/60",
                isSel && !gabarito && "border-primary bg-secondary",
                gabarito && isCorrect && "border-success bg-success/10",
                gabarito && isSel && !isCorrect && "border-destructive bg-destructive/10",
              )}
            >
              <span className={cn("flex size-7 items-center justify-center rounded-full border text-sm font-bold", isSel ? "border-primary bg-primary text-primary-foreground" : "border-border")}>
                {LETRAS[i]}
              </span>
              <span className="min-w-0">
                <span className="block">{o.texto}</span>
                {gabarito && (
                  <span className="mt-2 flex gap-2 text-sm text-muted-foreground">
                    {isCorrect ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-label="Correta" /> : <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-label="Incorreta" />}
                    <span>{exp}</span>
                  </span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export const CAPITULOS = [1, 2, 3, 4, 5, 6];
