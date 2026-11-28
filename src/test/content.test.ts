import { describe, expect, it } from "vitest";
import { getLink } from "@/content/links";
import { filterMateriais, materiais } from "@/content/materiais";
import { aulas, chapterLabel } from "@/content/aulas";
import { planoDeEnsino } from "@/content/plano-de-ensino";

describe("conteúdo do portal", () => {
  it("a disciplina tem carga horária de 20h conforme confirmado pelo professor", () => {
    expect(planoDeEnsino.cargaHoraria).toBe("20 h");
  });
  it("material sem link fica em preparação", () => {
    expect(getLink("ebook-pdf")).toMatch(/^\/__l5e\/assets-v1\/.*\.pdf$/);
    expect(getLink("material-inexistente")).toBeNull();
  });
  it.each(["slides", "audio", "video-resumo", "infografico", "mapa-mental"])("disponibiliza %s da Aula 01", (tipo) => {
    expect(getLink(`aula-1-${tipo}`)).toMatch(/^\/__l5e\/assets-v1\/.+/);
  });
  it.each(["slides", "audio", "video-resumo", "infografico", "mapa-mental"])("disponibiliza %s da Aula 02", (tipo) => {
    expect(getLink(`aula-2-${tipo}`)).toMatch(/^\/__l5e\/assets-v1\/.+/);
  });
  it.each(["slides", "audio", "video-resumo", "infografico", "mapa-mental"])("disponibiliza %s da Aula 03", (tipo) => {
    expect(getLink(`aula-3-${tipo}`)).toMatch(/^\/__l5e\/assets-v1\/.+/);
  });
  it.each(["slides", "audio", "video-resumo", "infografico", "mapa-mental"])("disponibiliza %s da Aula 04", (tipo) => {
    expect(getLink(`aula-4-${tipo}`)).toMatch(/^\/__l5e\/assets-v1\/.+/);
  });
  it("filtra por categoria e aula", () => {
    const r = filterMateriais(materiais, { categoria: "Slides", aula: "aula-1" });
    expect(r.map((m) => m.id)).toEqual(["aula-1-slides"]);
  });
  it("tem as 4 aulas com as datas, dias e horários do cronograma", () => {
    expect(aulas.map((a) => [a.weekday, a.date, a.time])).toEqual([
      ["Sábado", "14/11", "08h às 12h30"],
      ["Quarta-feira", "25/11", "19h às 22h"],
      ["Sexta-feira", "27/11", "19h às 22h"],
      ["Sábado", "28/11", "08h às 12h30"],
    ]);
  });
  it("cada aula tem o tema e os 5 conteúdos do cronograma", () => {
    expect(aulas.map((a) => a.title)).toEqual([
      "Aula 1 — Fundamentos do gerenciamento de projetos de teste",
      "Aula 2 — Planejamento, estimativas, cronogramas e recursos",
      "Aula 3 — Riscos, métricas e indicadores",
      "Aula 4 — Configuração, mudanças, execução e melhoria contínua",
    ]);
    expect(aulas.map((a) => a.topics.length)).toEqual([5, 5, 5, 5]);
    expect(aulas[0]?.topics[0]).toBe("Abertura e contextualização da disciplina");
    expect(aulas[1]?.topics[1]).toBe("EAP/WBS e estruturação do trabalho");
    expect(aulas[2]?.topics[2]).toBe("Indicadores e métricas de desempenho");
    expect(aulas[3]?.topics[4]).toBe("Melhoria contínua e lições aprendidas");
  });
  it("vincula cada aula aos capítulos do e-book do cronograma", () => {
    expect(aulas.map((a) => a.chapters)).toEqual([[1], [2, 3], [4], [5, 6]]);
  });
  it("mostra como em preparação o capítulo ainda não publicado no e-book", () => {
    expect(chapterLabel([1])).toBe("Capítulo 1 do e-book");
    expect(chapterLabel([2, 3])).toBe("Capítulos 2 e 3 do e-book");
    expect(chapterLabel([4])).toBe("Capítulo 4 do e-book");
    expect(chapterLabel([5, 6])).toBe("Capítulos 5 e 6 do e-book");
    expect(chapterLabel([])).toBe("Capítulo do e-book em preparação");
  });
});

import { contato } from "@/content/contato";
describe("contato do professor", () => {
  it("usa o e-mail e o WhatsApp informados", () => {
    expect(contato.email).toBe("zemariofilho@gmail.com");
    expect(contato.whatsappHref).toBe("https://wa.me/5581984584308");
  });
});
