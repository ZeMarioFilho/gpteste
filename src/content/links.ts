/**
 * Configuração central dos endereços dos arquivos.
 * Substitua `null` pelo endereço real. Links `null` exibem "Material em preparação".
 */
const tipos = ["slides", "audio", "video-resumo", "infografico", "mapa-mental"];

export const fileLinks: Record<string, string | null> = {
  "ebook-pdf": null,
  "plano-ensino-pdf": null,
  ...Object.fromEntries([1, 2, 3, 4].flatMap((n) => tipos.map((t) => [`aula-${n}-${t}`, null]))),
};

export function getLink(key?: string): string | null {
  if (!key) return null;
  const url = fileLinks[key];
  return url && url.trim() ? url : null;
}
