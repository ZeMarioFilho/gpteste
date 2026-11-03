# Portal da disciplina: Gerenciamento de Projetos com Ênfase em Teste

Cópia da estrutura do Eticanaia para a nova disciplina, com visual novo, textos provisórios e espaços vazios para os materiais.

## Dados da disciplina
- Disciplina: Gerenciamento de Projetos com Ênfase em Teste
- Curso: Especialização em Teste e Qualidade de Software
- Professor: José Mário Souza
- Aulas (4 encontros, 14h no total):
  1. 13/11/2026, sexta, 19h às 22h
  2. 14/11/2026, sábado, 08h às 12h30
  3. 27/11/2026, sexta, 19h às 22h
  4. 28/11/2026, sábado, 08h às 12h30

## Páginas (as mesmas do Eticanaia)
- Página inicial: apresentação, crédito do professor e os 4 cards de aula com data e horário
- Aulas: lista e página de cada aula, com espaços "em breve" para slides, áudio, vídeo-resumo, infográfico e mapa mental
- E-book: capa, sumário, leitura por capítulo/seção, busca — com capítulos provisórios
- Materiais, Plano de ensino (seções a preencher), Referências (vazio)

## Visual novo
Direção técnica/engenharia de qualidade: fundo claro em tom papel quadriculado, tinta grafite, destaque verde "teste aprovado" e âmbar para avisos, títulos em fonte mono expressiva (ex.: JetBrains Mono) com texto em sans legível. Cards de aula como "casos de teste" (ID, data, status).

## Detalhes técnicos
- Copiar do snapshot: `src/components/portal/*`, `src/content/*` (estrutura e parser), `src/lib/ebook-navigation.ts`, rotas e testes de navegação.
- Não copiar os 18 arquivos de mídia nem o conteúdo dos capítulos; substituir por markdown provisório.
- Reescrever `src/content/aulas.ts` com as 4 datas, `title-page.ts`, `plano-de-ensino.ts`, `materiais.ts`, `referencias.ts`.
- Novo tema em `src/styles.css`; head() próprio em cada rota.
- Adaptar os testes: manter navegação do e-book e adicionar teste das 4 datas/horários; remover testes de conteúdo específico do Eticanaia.
- Salvar dados da disciplina na memória do projeto.
