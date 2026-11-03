import { createFileRoute, redirect } from "@tanstack/react-router";
import { ebookEntry } from "@/lib/ebook-navigation";

export const Route = createFileRoute("/ebook/")({
  beforeLoad: () => {
    throw redirect({ ...ebookEntry, statusCode: 301 });
  },
  head: () => ({
    meta: [
      { title: "Sumário do e-book — Gerenciamento de Projetos com Ênfase em Teste" },
      { name: "description", content: "Abertura e capítulos do e-book Gerenciamento de Projetos com Ênfase em Teste." },
      { property: "og:title", content: "Sumário do e-book — Gerenciamento de Projetos com Ênfase em Teste" },
      { property: "og:description", content: "Abertura e capítulos do e-book Gerenciamento de Projetos com Ênfase em Teste." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
