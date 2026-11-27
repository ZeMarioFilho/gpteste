# Quiz & Simulados — plano técnico

## 1. Arquitetura atual (verificada)
- Portal em TanStack Start (React), conteúdo estático em `src/content/*` (e-book em Markdown, aulas, materiais, links de mídia via Lovable Assets).
- Não há banco de dados nem cadastro hoje. Lovable Cloud está disponível e será ativado para este módulo.
- Reutilizáveis: cabeçalho/rodapé (`SiteHeader`/`SiteFooter`), estilo dos cards da home, tokens de cor e fontes (marinho + dourado, Bebas Neue/Open Sans/Montserrat), slugs dos capítulos e seções do e-book (para vincular a explicação à seção certa), suíte de testes Vitest.
- Arquivos de referência analisados:
  - `Modelo_Banco_Questoes_Quiz.xlsx`: aba **Questoes** (uma linha por questão, 23 colunas: id, capitulo, secao, assunto, tags, enunciado, alternativa_A…E, explicacao_A…E, resposta_correta, dificuldade, nivel_cognitivo, referencia_ebook, pagina_ebook, status, observacoes), abas **Leia-me** e **Dicionario** com as regras.
  - `modelo_importacao_quiz.json`: `schema_version`, `source` e lista `questions` com os mesmos campos, mas alternativas como lista de 5 objetos `{codigo, texto, explicacao}` e `tags` como lista.
  - A planilha é o arquivo mestre de autoria; o JSON é o formato de importação. O banco espelha esses campos com os mesmos nomes de conceito.

## 2. Telas e navegação
```text
Home (5º card "Quiz & Simulados")
  └─ /quiz  (abas: Praticar | Simulados | Meu desempenho | Revisar)
       ├─ /quiz/praticar   filtro disciplina/capítulo/assunto → 1 questão por vez → feedback + 5 explicações → próxima
       ├─ /quiz/simulado   config (10/20/30, capítulos, dificuldade) → prova com navegação, marcação e progresso
       │     └─ /quiz/simulado/$id/resultado  acertos, %, nota 0–10, tempo, por capítulo/assunto, revisão completa
       ├─ /quiz/desempenho vistas, respondidas, acertos/erros, histórico, evolução, por capítulo e dificuldade
       └─ /quiz/cadastro   nome + e-mail + consentimento opcional (desmarcado)
/admin/quiz/importar  (etapa futura) upload → validação → prévia → relatório → confirmar
```
Item "Quiz" também entra no menu superior. Tudo segue o visual atual; sem identidade própria.

## 3. Identificação do aluno (simplificada)
- Uso livre sem cadastro: o navegador guarda um identificador anônimo e o histórico fica no servidor vinculado a ele.
- "Guardar meu desempenho": o aluno informa nome de exibição e e-mail; o histórico anônimo passa a ficar ligado a esse e-mail.
- Em outro dispositivo, basta informar o mesmo e-mail: o sistema vincula a nova sessão ao cadastro existente, sem criar outro cadastro nem sobrescrever dados. Se essa sessão já tinha atividade anônima, ela é somada ao histórico existente.
- Sem senha, código, confirmação por e-mail ou serviço externo de autenticação.
- Limitação aceita: quem souber o e-mail de um aluno consegue ver o desempenho dele no quiz. O histórico contém apenas estatísticas de estudo (nada sensível), e o aviso de privacidade no cadastro deixa isso claro.

## 4. Banco de dados (Lovable Cloud)
```text
questions 1─5 question_options
    │
    ├──< question_views >── students ──< consent_records
    ├──< answers ───────────┘   │
    ├──< review_marks ──────────┤
    └──< exam_questions >── exams ┘
```
- **questions** (campos da planilha): id (texto, ex. `GPTEST-00001`, nunca reutilizado), capitulo (1–6), secao (ex. "2.3"), assunto, tags[] (planilha separa por `;`), enunciado, resposta_correta (A–E), dificuldade (Facil/Intermediaria/Dificil), nivel_cognitivo (Conhecer…Criar), referencia_ebook (obrigatória), pagina_ebook (opcional), status (Rascunho/Em revisão/Aprovada/Publicada/Arquivada), observacoes (só admin, nunca exibida ao aluno), version (incrementa a cada atualização), created_at, updated_at.
- **question_options**: question_id, codigo (A–E), texto, explicacao, is_correct (derivado de resposta_correta). Restrições: exatamente 5 por questão, uma única correta (validado na importação e por índice único parcial).
- **students**: id, display_name (opcional), email (único, opcional até o cadastro), created_at.
- **question_views**: student_id, question_id, filter_key (filtro selecionado, ex. `cap-2` ou `todos`), cycle (int), viewed_at.
- **student_cycles**: student_id, filter_key, current_cycle.
- **question_versions**: question_id, version, cópia congelada de enunciado, alternativas, explicações e gabarito. Criada a cada importação nova ou alterada.
- **answers**: student_id, question_id, question_version, selected_letter, is_correct, mode (pratica/simulado), exam_id nulo, answered_at.
- **exams**: id, student_id, config (qtd, capítulos, dificuldade), started_at, finished_at, correct_count, total, score.
- **exam_questions**: exam_id, question_id, question_version, position, option_order (ordem embaralhada), selected_letter, marked_for_review.
- **review_marks**: student_id, question_id, created_at.
- **consent_records**: student_id, granted (bool), text_version, recorded_at; revogação = novo registro com granted=false (histórico preservado).

Segurança (simples): o navegador não acessa as tabelas diretamente; tudo passa por funções do servidor. Resposta correta e explicações só são enviadas depois que o aluno responde. Alunos só recebem questões `Publicada`. O painel administrativo exige login do professor (Lovable Cloud, só a conta dele).

## 5. Não repetição (sorteio sem reposição, por filtro)
- Ciclos controlados por filtro selecionado (disciplina toda, capítulo ou assunto); nada disso aparece ao aluno.
- Sorteio no servidor: questões publicadas do filtro que ainda não foram vistas no ciclo atual daquele filtro. Na disciplina completa, considera também as já vistas nos estudos por capítulo.
- A questão é marcada como vista no momento em que é apresentada (prática ou simulado, histórico compartilhado). Sem retomada de pendentes.
- Esgotadas as inéditas, o ciclo daquele filtro reinicia sozinho, com aviso discreto ("você já viu todas as questões deste conjunto — recomeçando").
- Vistas, respondidas, acertos e erros registrados separadamente. Índices garantem rapidez com 10.000 questões.

## 6. Embaralhamento
A ordem das alternativas é sorteada por entrega e salva (`option_order`). As respostas são gravadas pela letra original, então gabarito, explicações e histórico nunca se desalinham.

## 7. Importação Excel/JSON
Página admin aceita a planilha (aba Questoes, colunas do modelo) ou o JSON (`schema_version` 1.0). Validações básicas: campos obrigatórios, 5 alternativas com explicação, resposta_correta entre A–E, valores válidos de dificuldade/nível/status, capítulo 1–6, IDs duplicados (no arquivo e no banco) e estrutura incompatível. Mostra prévia e lista de rejeitadas; grava ao confirmar; IDs existentes só são atualizados se o professor marcar "atualizar existentes"; cada atualização gera nova versão, e respostas e simulados anteriores continuam ligados à versão que o aluno viu, então resultados passados nunca mudam.

## 7b. Painel administrativo
Total de questões; quantidade por capítulo, dificuldade e status; pesquisa por ID e assunto; lista de questões incompletas; lista de alunos que autorizaram comunicações (para uso futuro).

## 8. LGPD
Consentimento opcional e desmarcado, com versão do texto e data; revogação pela página "Meu desempenho"; aviso de privacidade no cadastro (incluindo que o e-mail não é verificado); exclusão do histórico apaga tudo do aluno (perfil, questões vistas, respostas, simulados, marcações e ciclos); apenas o registro mínimo de consentimento/revogação (data, versão do texto, sem nome) pode ser mantido como comprovação legal; dados mínimos (nome e e-mail). Nenhum serviço de envio de e-mail será integrado.

## 9. Etapas
1. Ativar Lovable Cloud; criar tabelas; login do professor; importação Excel/JSON e painel administrativo (permite carregar as questões reais primeiro).
2. Card na home, menu e página /quiz.
3. Praticar (sorteio, feedback, explicações).
4. Simulados (configuração, prova, marcação, resultado e revisão).
5. Meu desempenho + revisar marcadas.
6. Guardar desempenho com nome + e-mail, recuperar em outro dispositivo, consentimento.
Cada etapa é testável e publicável isoladamente.

## 10. Custos, riscos e complexidade
- Custos: só o uso do Lovable Cloud; nenhum serviço externo.
- Riscos: e-mail não verificado (aceito); qualidade e volume das questões dependem da planilha.
- Complexidade: média. Ponto principal: sorteio sem repetição por filtro.

## Detalhes técnicos
- Funções de servidor (`createServerFn`) para: sortear próxima questão, iniciar simulado, responder, finalizar simulado, vincular/recuperar por e-mail, importar e estatísticas admin.
- Sorteio via função SQL `security definer` que insere em `question_views` e retorna as questões sem `is_correct`/explicações.
- Testes Vitest para: não repetição por filtro, reinício de ciclo por filtro, nota 0–10, embaralhamento preservando gabarito, validação da importação.
