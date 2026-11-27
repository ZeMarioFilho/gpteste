/** Regras do banco de questões (seguras para o navegador e para o servidor). */
export const CODIGOS = ["A", "B", "C", "D", "E"] as const;
export type Codigo = (typeof CODIGOS)[number];
export const DIFICULDADES = ["Facil", "Intermediaria", "Dificil"] as const;
export const NIVEIS = ["Conhecer", "Compreender", "Aplicar", "Analisar", "Avaliar", "Criar"] as const;
export const STATUS = ["Rascunho", "Em revisão", "Aprovada", "Publicada", "Arquivada"] as const;
export const DIFICULDADE_LABEL: Record<string, string> = { Facil: "Fácil", Intermediaria: "Intermediária", Dificil: "Difícil" };
export const CONSENT_TEXT =
  "Quero receber por e-mail informações sobre atualizações, novos materiais, conteúdos e funcionalidades da plataforma.";
export const CONSENT_VERSION = "2026-11-27";

export type Alternativa = { codigo: Codigo; texto: string; explicacao: string };
export type QuestaoImport = {
  id: string;
  capitulo: number;
  secao: string;
  assunto: string;
  tags: string[];
  enunciado: string;
  alternativas: Alternativa[];
  resposta_correta: Codigo;
  dificuldade: (typeof DIFICULDADES)[number];
  nivel_cognitivo: (typeof NIVEIS)[number];
  referencia_ebook: string;
  pagina_ebook: number | null;
  status: (typeof STATUS)[number];
  observacoes: string | null;
};

const str = (v: unknown) => (v == null ? "" : String(v).trim());
const strip = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function matchEnum<T extends readonly string[]>(list: T, v: string): T[number] | undefined {
  return list.find((x) => strip(x) === strip(v));
}

/** Converte uma linha da aba "Questoes" da planilha para o formato do JSON de importação. */
export function rowToJson(row: Record<string, unknown>): Record<string, unknown> {
  return {
    id: row["id"],
    capitulo: row["capitulo"],
    secao: row["secao"],
    assunto: row["assunto"],
    tags: str(row["tags"]).split(";").map((t) => t.trim()).filter(Boolean),
    enunciado: row["enunciado"],
    alternativas: CODIGOS.map((c) => ({ codigo: c, texto: row[`alternativa_${c}`], explicacao: row[`explicacao_${c}`] })),
    resposta_correta: row["resposta_correta"],
    dificuldade: row["dificuldade"],
    nivel_cognitivo: row["nivel_cognitivo"],
    referencia_ebook: row["referencia_ebook"],
    pagina_ebook: row["pagina_ebook"],
    status: row["status"],
    observacoes: row["observacoes"],
  };
}

export type Rejeitada = { index: number; id: string; erros: string[] };

/** Validação básica: campos obrigatórios, estrutura e IDs duplicados no arquivo. */
export function validateQuestions(raw: unknown[]): { validas: QuestaoImport[]; rejeitadas: Rejeitada[] } {
  const validas: QuestaoImport[] = [];
  const rejeitadas: Rejeitada[] = [];
  const vistos = new Set<string>();
  raw.forEach((item, index) => {
    const r = (item ?? {}) as Record<string, unknown>;
    const erros: string[] = [];
    const id = str(r["id"]);
    if (!id) erros.push("id ausente");
    else if (vistos.has(id)) erros.push("id duplicado no arquivo");
    const capitulo = Number(r["capitulo"]);
    if (!Number.isInteger(capitulo) || capitulo < 1 || capitulo > 6) erros.push("capítulo deve ser de 1 a 6");
    for (const campo of ["secao", "assunto", "enunciado", "referencia_ebook"]) if (!str(r[campo])) erros.push(`${campo} ausente`);
    const altsRaw = Array.isArray(r["alternativas"]) ? (r["alternativas"] as Record<string, unknown>[]) : [];
    const alternativas: Alternativa[] = [];
    if (altsRaw.length !== 5) erros.push("deve haver exatamente 5 alternativas");
    for (const c of CODIGOS) {
      const a = altsRaw.find((x) => str(x?.["codigo"]).toUpperCase() === c);
      if (!a || !str(a["texto"])) erros.push(`alternativa ${c} ausente`);
      else if (!str(a["explicacao"])) erros.push(`explicação da alternativa ${c} ausente`);
      if (a) alternativas.push({ codigo: c, texto: str(a["texto"]), explicacao: str(a["explicacao"]) });
    }
    const resposta = str(r["resposta_correta"]).toUpperCase();
    if (!CODIGOS.includes(resposta as Codigo)) erros.push("resposta_correta deve ser A, B, C, D ou E");
    const dificuldade = matchEnum(DIFICULDADES, str(r["dificuldade"]));
    if (!dificuldade) erros.push("dificuldade inválida");
    const nivel = matchEnum(NIVEIS, str(r["nivel_cognitivo"]));
    if (!nivel) erros.push("nível cognitivo inválido");
    const status = matchEnum(STATUS, str(r["status"]));
    if (!status) erros.push("status inválido");
    const pagRaw = r["pagina_ebook"];
    const pagina = pagRaw == null || str(pagRaw) === "" ? null : Number(pagRaw);
    if (pagina !== null && !Number.isInteger(pagina)) erros.push("página deve ser um número inteiro");
    const tags = Array.isArray(r["tags"]) ? (r["tags"] as unknown[]).map(str).filter(Boolean) : [];
    if (id) vistos.add(id);
    if (erros.length) {
      rejeitadas.push({ index, id, erros });
      return;
    }
    validas.push({
      id,
      capitulo,
      secao: str(r["secao"]),
      assunto: str(r["assunto"]),
      tags,
      enunciado: str(r["enunciado"]),
      alternativas,
      resposta_correta: resposta as Codigo,
      dificuldade: dificuldade!,
      nivel_cognitivo: nivel!,
      referencia_ebook: str(r["referencia_ebook"]),
      pagina_ebook: pagina,
      status: status!,
      observacoes: str(r["observacoes"]) || null,
    });
  });
  return { validas, rejeitadas };
}

/** Questão incompleta: falta algo que não impede a importação, mas empobrece o estudo. */
export function incompletude(q: { tags: string[]; alternativas: { explicacao: string }[]; pagina_ebook: number | null }): string[] {
  const f: string[] = [];
  if (!q.tags.length) f.push("sem tags");
  if (q.alternativas.some((a) => a.explicacao.trim().length < 20)) f.push("explicação muito curta");
  if (q.pagina_ebook == null) f.push("sem página");
  return f;
}

export type Filtro = { capitulos: number[]; assunto?: string | undefined; dificuldade?: string | undefined };
/** Chave do ciclo de não repetição: cada combinação de filtros tem seu próprio ciclo. */
export function filterKey(f: Filtro): string {
  const caps = [...new Set(f.capitulos)].sort((a, b) => a - b);
  return [caps.length ? `cap-${caps.join(".")}` : "todos", f.assunto ? `a-${f.assunto}` : "", f.dificuldade ? `d-${f.dificuldade}` : ""]
    .filter(Boolean)
    .join("|");
}

/** Nota proporcional de 0 a 10, com duas casas. */
export function nota(acertos: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((acertos / total) * 1000) / 100;
}
