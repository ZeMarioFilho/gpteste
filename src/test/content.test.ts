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
  it("tem as 4 aulas com as datas e horários da disciplina", () => {
    expect(aulas.map((a) => [a.weekday, a.date, a.time])).toEqual([
      ["Sexta", "13/11", "19h às 22h"],
      ["Sábado", "14/11", "08h às 12h30"],
      ["Sexta", "27/11", "19h às 22h"],
      ["Sábado", "28/11", "08h às 12h30"],
    ]);
  });
});
