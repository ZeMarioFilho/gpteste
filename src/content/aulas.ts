/** Aulas da disciplina e seus recursos complementares. */
import { chapters as capitulosDoEbook } from "./ebook";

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
  /** Números dos capítulos do e-book correspondentes (vazio quando ainda não foram publicados). */
  chapters: number[];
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

type Encontro = {
  n: number;
  weekday: string;
  date: string;
  time: string;
  theme: string;
  chapters: number[];
  topics: string[];
};

const encontros: Encontro[] = [
  {
    n: 1,
    weekday: "Sábado",
    date: "14/11",
    time: "08h às 12h30",
    theme: "Fundamentos do gerenciamento de projetos de teste",
    chapters: [1],
    topics: [
      "Abertura e contextualização da disciplina",
      "Projetos de teste e particularidades do gerenciamento",
      "Ciclo de vida e modelos de organização de projetos de teste",
      "Papéis, responsabilidades e organização das equipes",
      "Integração entre desenvolvimento, QA e gerenciamento de projetos",
    ],
  },
  {
    n: 2,
    weekday: "Quarta-feira",
    date: "25/11",
    time: "19h às 22h",
    theme: "Planejamento, estimativas, cronogramas e recursos",
    chapters: [2, 3],
    topics: [
      "Definição de objetivos, escopo e entregáveis",
      "EAP/WBS e estruturação do trabalho",
      "Estimativas de esforço, duração e custos",
      "Cronograma, dependências e recursos",
      "Gestão de riscos e priorização baseada em riscos",
    ],
  },
  {
    n: 3,
    weekday: "Sexta-feira",
    date: "27/11",
    time: "19h às 22h",
    theme: "Riscos, métricas e indicadores",
    chapters: [4],
    topics: [
      "Organização e acompanhamento da execução",
      "Gestão de defeitos, impedimentos e mudanças",
      "Indicadores e métricas de desempenho",
      "Monitoramento de cronograma, esforço e qualidade",
      "Relatórios gerenciais, comunicação e tomada de decisão",
    ],
  },
  {
    n: 4,
    weekday: "Sábado",
    date: "28/11",
    time: "08h às 12h30",
    theme: "Configuração, mudanças, execução e melhoria contínua",
    chapters: [5, 6],
    topics: [
      "Gerenciamento de testes em ambientes ágeis",
      "Integração com DevOps e CI/CD",
      "Gestão de iniciativas de automação de testes",
      "Governança e maturidade dos processos de teste",
      "Melhoria contínua e lições aprendidas",
    ],
  },
];

export const aulas: Aula[] = encontros.map(({ n, weekday, date, time, theme, chapters, topics }): Aula => ({
  slug: `aula-${n}`,
  number: n,
  title: `Aula ${n} — ${theme}`,
  description: `${theme}: ${topics.join("; ").toLowerCase()}.`,
  topics,
  slidesKey: `aula-${n}-slides`,
  materials: materiaisPadrao(n),
  caseStudies: [],
  extras: [],
  isSample: false,
  chapters,
  weekday,
  date,
  time,
  status: "disponivel",
}));

export const aulasDisponiveis = aulas.filter((a) => a.status === "disponivel");

export const getAula = (slug: string) => aulasDisponiveis.find((a) => a.slug === slug);

/** Números dos capítulos já publicados no e-book (a abertura e o encerramento não contam). */
const publicados = new Set(capitulosDoEbook.filter((c) => !c.isFront).map((c) => c.number));

const eList = (xs: readonly number[]) =>
  xs.length === 1 ? `${xs[0]}` : `${xs.slice(0, -1).join(", ")} e ${xs[xs.length - 1]}`;

/** Rótulo dos capítulos do e-book vinculados a uma aula. */
export function chapterLabel(chapters: readonly number[]): string {
  if (chapters.length === 0) return "Capítulo do e-book em preparação";
  const nome = chapters.length === 1 ? `Capítulo ${chapters[0]}` : `Capítulos ${eList(chapters)}`;
  const faltando = chapters.filter((n) => !publicados.has(n));
  if (faltando.length === 0) return `${nome} do e-book`;
  if (faltando.length === chapters.length) return `${nome} do e-book (em preparação)`;
  return `${nome} do e-book (${eList(faltando)} em preparação)`;
}
