import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/portal/MaterialAction";
import { contato } from "@/content/contato";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Gerenciamento de Projetos com Ênfase em Teste" },
      { name: "description", content: "Fale com o Prof. José Mário Souza para dúvidas e sugestões sobre a disciplina." },
      { property: "og:title", content: "Contato — Gerenciamento de Projetos com Ênfase em Teste" },
      { property: "og:description", content: "E-mail e WhatsApp do professor para dúvidas e sugestões." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  const cards = [
    { href: contato.emailHref, icon: Mail, title: "E-mail", value: contato.email, external: false },
    { href: contato.whatsappHref, icon: MessageCircle, title: "WhatsApp", value: contato.telefone, external: true },
  ];
  return (
    <>
      <PageHeader eyebrow="Contato" title="Fale com o professor">
        Tem alguma dúvida ou sugestão sobre a disciplina? Entre em contato com o Prof. José Mário Souza.
      </PageHeader>
      <ul className="mx-auto grid w-full max-w-3xl gap-5 px-5 py-12 sm:grid-cols-2">
        {cards.map(({ href, icon: Icon, title, value, external }) => (
          <li key={title}>
            <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex h-full flex-col rounded-lg border-t-4 border-lavender bg-card p-6 shadow-lg transition-transform hover:-translate-y-1">
              <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary"><Icon className="size-6" aria-hidden /></span>
              <h2 className="mt-5 text-3xl text-primary">{title}</h2>
              <p className="mt-1 break-all font-medium">{value}</p>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
