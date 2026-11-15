# Contato do professor

## O que muda
- **Nova página "Contato"** no menu principal, com:
  - E-mail zemariofilho@gmail.com (botão que abre o e-mail do aluno)
  - WhatsApp (81) 98458-4308 (botão que abre conversa no WhatsApp)
  - Texto curto convidando para dúvidas e sugestões sobre a disciplina
- **Rodapé de todas as páginas**: e-mail e WhatsApp em uma linha discreta, além de link "Contato".

Obs.: dentro da pré-visualização do editor o WhatsApp pode aparecer bloqueado; no site publicado funciona normalmente.

## Detalhes técnicos
- Dados de contato centralizados em `src/content/contato.ts` (email, telefone exibido, link `https://wa.me/5581984584308`, `mailto:`).
- Nova rota `src/routes/contato.tsx` com head() próprio, usando PageHeader e visual marinho/dourado.
- Item "Contato" em `nav` do SiteHeader e links no SiteFooter.
- Teste em content.test.ts verificando e-mail e link do WhatsApp.
