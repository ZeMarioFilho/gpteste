import { describe, expect, it } from "vitest";
import { filterKey, nota, rowToJson, validateQuestions } from "@/lib/quiz-schema";

const base = () => ({
  id: "GPTEST-00001",
  capitulo: 2,
  secao: "2.3",
  assunto: "Objetivos",
  tags: ["a"],
  enunciado: "Pergunta?",
  alternativas: ["A", "B", "C", "D", "E"].map((c) => ({ codigo: c, texto: `Texto ${c}`, explicacao: `Explicação ${c}` })),
  resposta_correta: "A",
  dificuldade: "Intermediaria",
  nivel_cognitivo: "Aplicar",
  referencia_ebook: "Capítulo 2, seção 2.3",
  pagina_ebook: null,
  status: "Publicada",
  observacoes: "",
});

describe("banco de questões", () => {
  it("aceita a questão no formato do JSON modelo", () => {
    expect(validateQuestions([base()]).validas).toHaveLength(1);
  });
  it("exige exatamente cinco alternativas", () => {
    const q = { ...base(), alternativas: base().alternativas.slice(0, 4) };
    expect(validateQuestions([q]).rejeitadas[0]?.erros).toContain("deve haver exatamente 5 alternativas");
  });
  it("exige explicação em todas as alternativas", () => {
    const q = base();
    q.alternativas[2]!.explicacao = "";
    expect(validateQuestions([q]).rejeitadas[0]?.erros).toContain("explicação da alternativa C ausente");
  });
  it("a resposta correta deve ser uma única letra de A a E", () => {
    expect(validateQuestions([{ ...base(), resposta_correta: "AB" }]).rejeitadas).toHaveLength(1);
  });
  it("rejeita IDs duplicados no mesmo arquivo", () => {
    const r = validateQuestions([base(), base()]);
    expect(r.validas).toHaveLength(1);
    expect(r.rejeitadas[0]?.erros).toContain("id duplicado no arquivo");
  });
  it("capítulo deve estar entre 1 e 6", () => {
    expect(validateQuestions([{ ...base(), capitulo: 7 }]).rejeitadas).toHaveLength(1);
  });
  it("converte a linha da planilha (tags separadas por ponto e vírgula)", () => {
    const row: Record<string, unknown> = { ...base(), tags: "riscos; planejamento" };
    for (const c of ["A", "B", "C", "D", "E"]) { row[`alternativa_${c}`] = `T${c}`; row[`explicacao_${c}`] = `E${c}`; }
    const r = validateQuestions([rowToJson(row)]);
    expect(r.validas[0]?.tags).toEqual(["riscos", "planejamento"]);
    expect(r.validas[0]?.alternativas.map((a) => a.texto)).toEqual(["TA", "TB", "TC", "TD", "TE"]);
  });
});

describe("simulados e não repetição", () => {
  it.each(["Facil", "Intermediaria", "Dificil"])("inclui a dificuldade %s no filtro combinado", (dificuldade) => {
    expect(filterKey({ capitulos: [2], assunto: "Objetivos", dificuldade })).toBe(`cap-2|a-Objetivos|d-${dificuldade}`);
  });
  it("nota proporcional de 0 a 10", () => {
    expect(nota(7, 10)).toBe(7);
    expect(nota(15, 20)).toBe(7.5);
    expect(nota(0, 10)).toBe(0);
  });
  it("cada filtro tem seu próprio ciclo, independente da ordem dos capítulos", () => {
    expect(filterKey({ capitulos: [] })).toBe("todos");
    expect(filterKey({ capitulos: [3, 2] })).toBe(filterKey({ capitulos: [2, 3] }));
    expect(filterKey({ capitulos: [2] })).not.toBe(filterKey({ capitulos: [2], dificuldade: "Facil" }));
  });
});
