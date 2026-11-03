/** Biblioteca de materiais. Os endereços ficam em links.ts. */
export const categorias = ["Plano de ensino", "E-book", "Slides", "Estudos de caso", "Leituras", "Atividades", "Vídeos", "Áudios", "Infográficos e mapas"] as const;
export type Categoria = (typeof categorias)[number];

export type Material = {
  id: string;
  title: string;
  description: string;
  category: Categoria;
  aula?: string;
  related?: string;
  linkKey: string;
  date: string; // ISO
  external?: boolean;
};

const datas = ["2026-11-13", "2026-11-14", "2026-11-27", "2026-11-28"];

export const materiais: Material[] = [
  { id: "plano-de-ensino", title: "Plano de Ensino da disciplina (PDF)", description: "Ementa, conteúdo programático e bibliografia.", category: "Plano de ensino", related: "Todas as aulas", linkKey: "plano-ensino-pdf", date: "2026-11-03" },
  { id: "ebook", title: "E-book completo (PDF)", description: "Versão em PDF do e-book da disciplina.", category: "E-book", related: "Todos os capítulos", linkKey: "ebook-pdf", date: "2026-11-03" },
  ...datas.flatMap((date, i): Material[] => {
    const n = i + 1;
    const nn = String(n).padStart(2, "0");
    const base = { aula: `aula-${n}`, related: `Aula ${n}`, date };
    return [
      { ...base, id: `aula-${n}-slides`, title: `Slides da Aula ${nn}`, description: `Slides da Aula ${nn} em PDF.`, category: "Slides", linkKey: `aula-${n}-slides` },
      { ...base, id: `aula-${n}-video-resumo`, title: `Vídeo-resumo da Aula ${nn}`, description: `Síntese da Aula ${nn} em vídeo.`, category: "Vídeos", linkKey: `aula-${n}-video-resumo`, external: true },
      { ...base, id: `aula-${n}-audio`, title: `Áudio da Aula ${nn}`, description: `Conteúdos da Aula ${nn} em áudio.`, category: "Áudios", linkKey: `aula-${n}-audio`, external: true },
      { ...base, id: `aula-${n}-infografico`, title: `Infográfico da Aula ${nn}`, description: `Principais conceitos da Aula ${nn}.`, category: "Infográficos e mapas", linkKey: `aula-${n}-infografico`, external: true },
      { ...base, id: `aula-${n}-mapa-mental`, title: `Mapa mental da Aula ${nn}`, description: `Organização dos temas da Aula ${nn}.`, category: "Infográficos e mapas", linkKey: `aula-${n}-mapa-mental`, external: true },
    ];
  }),
];

export function filterMateriais(list: Material[], f: { categoria?: string | undefined; aula?: string | undefined }) {
  return list.filter((m) => (!f.categoria || m.category === f.categoria) && (!f.aula || m.aula === f.aula));
}

export const recentes = (n = 3) => [...materiais].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
