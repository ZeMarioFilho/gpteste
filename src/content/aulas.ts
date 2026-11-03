/** Aulas da disciplina e seus recursos complementares. */
export type AulaResource = { title: string; description?: string; linkKey: string };
export type Aula = {
  slug: string;
  number: number;
  title: string;
  description: string;
  topics: string[];
  slidesKey?: string;
  materials: AulaResource[];
  caseStudies: AulaResource[];
  extras: AulaResource[];
  isSample: boolean;
  chapter: number;
  weekday: string | null;
  date: string | null;
  time: string | null;
  status: "disponivel" | "em-construcao";
};

const materiaisPadrao = (n: number): AulaResource[] => {
  const nn = String(n).padStart(2, "0");
  return [
    { title: `Vídeo-resumo da Aula ${nn}`, description: "Síntese da aula em vídeo curto.", linkKey: `aula-${n}-video-resumo` },
    { title: `Áudio da Aula ${nn}`, description: "Os conteúdos da aula em formato de áudio.", linkKey: `aula-${n}-audio` },
    { title: "Infográfico", description: "Os principais conceitos da aula em uma imagem.", linkKey: `aula-${n}-infografico` },
    { title: "Mapa mental", description: "A organização dos temas da aula.", linkKey: `aula-${n}-mapa-mental` },
  ];
};

export const aulas: Aula[] = ([
  [1, "Sexta", "13/11", "19h às 22h"],
  [2, "Sábado", "14/11", "08h às 12h30"],
  [3, "Sexta", "27/11", "19h às 22h"],
  [4, "Sábado", "28/11", "08h às 12h30"],
] as const).map(([n, weekday, date, time]): Aula => ({
  slug: `aula-${n}`,
  number: n,
  title: `Aula ${n} — título a definir`,
  description: "Descrição da aula em preparação.",
  topics: [],
  slidesKey: `aula-${n}-slides`,
  materials: materiaisPadrao(n),
  caseStudies: [],
  extras: [],
  isSample: true,
  chapter: n,
  weekday,
  date,
  time,
  status: "disponivel",
}));

export const aulasDisponiveis = aulas.filter((a) => a.status === "disponivel");

export const getAula = (slug: string) => aulasDisponiveis.find((a) => a.slug === slug);
