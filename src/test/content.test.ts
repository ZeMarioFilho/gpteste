import { describe, expect, it } from "vitest";
import { getLink } from "@/content/links";
import { filterMateriais, materiais } from "@/content/materiais";
import { aulas } from "@/content/aulas";

describe("conteúdo do portal", () => {
  it("material sem link fica em preparação", () => {
    expect(getLink("ebook-pdf")).toBeNull();
    expect(getLink("aula-1-slides")).toBeNull();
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
      "Aula 2 — Planejamento e estruturação de projetos de teste",
      "Aula 3 — Execução, monitoramento e controle de projetos de teste",
      "Aula 4 — Governança, DevOps e melhoria contínua",
    ]);
    expect(aulas.map((a) => a.topics.length)).toEqual([5, 5, 5, 5]);
    expect(aulas[0]?.topics[0]).toBe("Abertura e contextualização da disciplina");
    expect(aulas[1]?.topics[1]).toBe("EAP/WBS e estruturação do trabalho");
    expect(aulas[2]?.topics[2]).toBe("Indicadores e métricas de desempenho");
    expect(aulas[3]?.topics[4]).toBe("Melhoria contínua e lições aprendidas");
  });
  it("só vincula capítulo do e-book quando ele existe", () => {
    expect(aulas.map((a) => a.chapter)).toEqual([1, 2, null, null]);
  });
});
