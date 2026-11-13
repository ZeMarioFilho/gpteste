# E-book real, visual do e-book e nova página inicial

## 1. Visual igual ao do e-book
Cores e fontes tiradas do PDF:
- Azul-marinho profundo (fundo das capas e do topo do site), dourado (títulos de destaque, como "COM ÊNFASE EM TESTE" e "CAPÍTULO 1"), azul-petróleo claro como cor secundária, fundo branco/cinza bem claro nas páginas de leitura.
- Títulos em **Bebas Neue** (letras altas, como "APRESENTAÇÃO"), texto em **Open Sans**, detalhes (subtítulos, nome do autor) em **Montserrat**.
- Sai o tema grafite/verde com quadriculado e a fonte mono.

## 2. Conteúdo do e-book no site
Substituir os textos provisórios pelo texto do PDF, mantendo a navegação por capítulo/seção e a busca:
- **Abertura:** Folha de Rosto (título, subtítulo "Do planejamento à governança de projetos de qualidade de software", curso, disciplina, autor, aviso de direitos autorais) e Apresentação (com a citação de abertura).
- **Introdução** como página própria.
- **Capítulo 1 — Fundamentos do Gerenciamento de Projetos de Teste**, dividido nas seções 1.1 a 1.11.
- **Capítulo 2 — Planejamento e Estruturação de Projetos de Teste**, nas seções do PDF até onde ele vai.
- Tabelas viram tabelas; diagramas viram listas ou ficam como imagem recortada do PDF quando não der para reescrever.
- Os capítulos 3 e 4 provisórios saem (voltam quando você enviar).
- A capa do e-book no site passa a ser a capa do PDF.

## 3. Nova página inicial
- Mantém a faixa de abertura (título, curso, crédito do professor), agora no visual azul e dourado.
- Abaixo, só **4 cards grandes**: E-book, Aulas, Materiais e Plano de Ensino, cada um com ícone, uma frase e link.
- Saem as áreas "Aulas", "Materiais recentes" e "Sobre a disciplina".

## Detalhes técnicos
- Texto extraído com pdftotext das 60 páginas (o leitor automático só pegou 50), limpando cabeçalhos/rodapés repetidos ("E-BOOK - ...", números de página) e o sumário do PDF (que está com textos de modelo em inglês, então não será usado).
- Arquivos: `src/content/ebook/abertura.md`, novo `introducao.md`, `capitulo-1.md`, `capitulo-2.md`; remover `capitulo-3.md`/`capitulo-4.md`; ajustar número do encerramento.
- Capa: renderizar a página 1 do PDF e substituir `src/assets/ebook-capa.jpg`.
- Tema em `src/styles.css` (tokens navy/lavender remapeados para marinho/dourado) e fontes no `<link>` de `__root.tsx`.
- `src/routes/index.tsx` reescrito com 4 cards.
- Atualizar testes de conteúdo/navegação que citam capítulos provisórios; atualizar a memória do projeto (visual novo substitui grafite/verde).
