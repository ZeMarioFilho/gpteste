/**
 * Configuração central dos endereços dos arquivos.
 * Substitua `null` pelo endereço real. Links `null` exibem "Material em preparação".
 */
import slidesAula01 from "@/assets/aula-01-slides.pdf.asset.json";
import audioAula01 from "@/assets/aula-01-audio.m4a.asset.json";
import videoAula01 from "@/assets/aula-01-video-resumo.mp4.asset.json";
import infograficoAula01 from "@/assets/aula-01-infografico.png.asset.json";
import mapaMentalAula01 from "@/assets/aula-01-mapa-mental.png.asset.json";
import planoDeEnsino from "@/assets/plano-de-ensino.pdf.asset.json";

const tipos = ["slides", "audio", "video-resumo", "infografico", "mapa-mental"];

export const fileLinks: Record<string, string | null> = {
  "ebook-pdf": null,
  "plano-ensino-pdf": planoDeEnsino.url,
  ...Object.fromEntries([1, 2, 3, 4].flatMap((n) => tipos.map((t) => [`aula-${n}-${t}`, null]))),
  "aula-1-slides": slidesAula01.url,
  "aula-1-audio": audioAula01.url,
  "aula-1-video-resumo": videoAula01.url,
  "aula-1-infografico": infograficoAula01.url,
  "aula-1-mapa-mental": mapaMentalAula01.url,
};

export function getLink(key?: string): string | null {
  if (!key) return null;
  const url = fileLinks[key];
  return url && url.trim() ? url : null;
}
