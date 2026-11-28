/**
 * Configuração central dos endereços dos arquivos.
 * Substitua `null` pelo endereço real. Links `null` exibem "Material em preparação".
 */
import slidesAula01 from "@/assets/aula-01-slides.pdf.asset.json";
import audioAula01 from "@/assets/aula-01-audio.m4a.asset.json";
import videoAula01 from "@/assets/aula-01-video-resumo.mp4.asset.json";
import infograficoAula01 from "@/assets/aula-01-infografico.png.asset.json";
import mapaMentalAula01 from "@/assets/aula-01-mapa-mental.png.asset.json";
import ebookPdf from "@/assets/ebook.pdf.asset.json";
import planoDeEnsino from "@/assets/plano-de-ensino.pdf.asset.json";
import slidesAula02 from "@/assets/aula-02-slides.pdf.asset.json";
import audioAula02 from "@/assets/aula-02-audio.m4a.asset.json";
import videoAula02 from "@/assets/aula-02-video-resumo.mp4.asset.json";
import infograficoAula02 from "@/assets/aula-02-infografico.png.asset.json";
import mapaMentalAula02 from "@/assets/aula-02-mapa-mental.png.asset.json";
import slidesAula03 from "@/assets/aula-03-slides.pdf.asset.json";
import audioAula03 from "@/assets/aula-03-audio.m4a.asset.json";
import videoAula03 from "@/assets/aula-03-video-resumo.mp4.asset.json";
import infograficoAula03 from "@/assets/aula-03-infografico.png.asset.json";
import mapaMentalAula03 from "@/assets/aula-03-mapa-mental.png.asset.json";
import slidesAula04 from "@/assets/aula-04-slides.pdf.asset.json";
import audioAula04 from "@/assets/aula-04-audio.m4a.asset.json";
import videoAula04 from "@/assets/aula-04-video-resumo.mp4.asset.json";
import infograficoAula04 from "@/assets/aula-04-infografico.png.asset.json";
import mapaMentalAula04 from "@/assets/aula-04-mapa-mental.png.asset.json";

const tipos = ["slides", "audio", "video-resumo", "infografico", "mapa-mental"];

export const fileLinks: Record<string, string | null> = {
  "ebook-pdf": ebookPdf.url,
  "plano-ensino-pdf": planoDeEnsino.url,
  ...Object.fromEntries([1, 2, 3, 4].flatMap((n) => tipos.map((t) => [`aula-${n}-${t}`, null]))),
  "aula-1-slides": slidesAula01.url,
  "aula-1-audio": audioAula01.url,
  "aula-1-video-resumo": videoAula01.url,
  "aula-1-infografico": infograficoAula01.url,
  "aula-1-mapa-mental": mapaMentalAula01.url,
  "aula-2-slides": slidesAula02.url,
  "aula-2-audio": audioAula02.url,
  "aula-2-video-resumo": videoAula02.url,
  "aula-2-infografico": infograficoAula02.url,
  "aula-2-mapa-mental": mapaMentalAula02.url,
  "aula-3-slides": slidesAula03.url,
  "aula-3-audio": audioAula03.url,
  "aula-3-video-resumo": videoAula03.url,
  "aula-3-infografico": infograficoAula03.url,
  "aula-3-mapa-mental": mapaMentalAula03.url,
  "aula-4-slides": slidesAula04.url,
  "aula-4-audio": audioAula04.url,
  "aula-4-video-resumo": videoAula04.url,
  "aula-4-infografico": infograficoAula04.url,
  "aula-4-mapa-mental": mapaMentalAula04.url,
};

export function getLink(key?: string): string | null {
  if (!key) return null;
  const url = fileLinks[key];
  return url && url.trim() ? url : null;
}
