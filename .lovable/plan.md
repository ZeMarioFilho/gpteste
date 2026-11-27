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

## 3. Identidade do aluno (sem senha, sem e-mail de confirmação)
Problema: só com nome + e-mail, qualquer pessoa que digite o mesmo e-mail poderia "reivindicar" o histórico. Por isso o e-mail **não** serve como chave de acesso.

Decisão confirmada: código de acesso pessoal.
1. Todo visitante recebe automaticamente uma sessão anônima do Lovable Cloud no primeiro uso do quiz. O histórico já é gravado no servidor, vinculado a essa sessão (não só no navegador).
2. "Cadastro simplificado" = completar o perfil dessa sessão com nome e e-mail. Nenhum e-mail é enviado.
3. No cadastro, o sistema gera um **código de acesso pessoal** (ex.: `GPT-7K4Q-92XM`), mostrado uma vez com botão de copiar/baixar. Para entrar em outro dispositivo, o aluno informa e-mail + código. O código fica guardado só como hash.
4. Mesmo e-mail cadastrado duas vezes não acessa o histórico do outro: o e-mail é único, mas a entrada exige o código.

Limitações: se o aluno perder o código, não há recuperação automática (sem e-mail). Alternativa: o professor reemite um código pela área administrativa, ou, no futuro, ativar link mágico por e-mail (já incluído no Lovable Cloud, sem contratar serviço externo).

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
- **students**: id (= usuário da sessão), display_name, email (único, opcional até o cadastro), access_code_hash, cycle_started_at, created_at.
- **question_views**: student_id, question_id, cycle (int), viewed_at. Chave única (student, question, cycle).
- **answers**: student_id, question_id, selected_letter, is_correct, mode (pratica/simulado), exam_id nulo, answered_at.
- **exams**: id, student_id, config (qtd, capítulos, dificuldade), started_at, finished_at, correct_count, total, score.
- **exam_questions**: exam_id, question_id, position, option_order (ordem embaralhada), selected_letter, marked_for_review.
- **review_marks**: student_id, question_id, created_at.
- **consent_records**: student_id, granted (bool), text_version, recorded_at; revogação = novo registro com granted=false (histórico preservado).

Segurança: RLS em todas as tabelas; aluno lê/escreve só as próprias linhas; alunos leem apenas questões `publicada`. A coluna `is_correct`/explicações não vai ao navegador antes da resposta: a correção é feita no servidor. Lista de consentimento e importação só para papel admin (tabela de papéis separada).

## 5. Não repetição (sorteio sem reposição)
- O sorteio roda no servidor: "questões publicadas do filtro escolhido que **não** têm view no ciclo atual do aluno", ordem aleatória, limite N. Índices em (student_id, cycle, question_id) e (status, chapter, difficulty) mantêm isso rápido com 10.000 questões e muitos alunos.
- A view é gravada no momento em que a questão é entregue (prática ou simulado), dentro da mesma operação, impedindo duplicação por acessos simultâneos (chave única).
- Histórico é único para Prática e Simulados; filtros por capítulo e disciplina consultam a mesma tabela, então o que foi visto no Cap. 2 não volta na disciplina completa.
- Quando o filtro não tem mais inéditas: aviso "ciclo concluído" + botão "iniciar novo ciclo" (incrementa o ciclo; histórico antigo é preservado para estatísticas).
- Vistas, respondidas, acertos e erros ficam em tabelas/colunas separadas.

## 6. Embaralhamento
A ordem das alternativas é sorteada por entrega e salva (`option_order`). As respostas são gravadas pela letra original, então gabarito, explicações e histórico nunca se desalinham.

## 7. Importação Excel/JSON (etapa futura)
Página admin aceita a planilha (.xlsx, aba Questoes, colunas exatas do modelo) ou o JSON (`schema_version` 1.0). Ambos são convertidos para o formato do JSON e validados de novo no servidor: campos obrigatórios, 5 alternativas, uma correta, explicação em todas, explicação que não seja só "correta"/"incorreta", referencia_ebook preenchida, enums válidos (dificuldade, nível cognitivo, status), capítulo 1–6, IDs duplicados (no arquivo e no banco). Mostra prévia e relatório de rejeitadas; só grava ao confirmar; sobrescrever existentes exige marcar "atualizar existentes" e gera nova versão. IDs, textos e status preservados. Exportação de volta para o modelo .xlsx também prevista.

## 8. LGPD
Consentimento opcional e desmarcado, com versão do texto e data; revogação pela página "Meu desempenho"; aviso curto de privacidade no cadastro; opção de excluir a conta e o histórico; dados mínimos (nome e e-mail). Nenhum serviço de envio de e-mail será integrado.

## 9. Etapas
1. Ativar Lovable Cloud; criar tabelas, papéis e políticas; carregar 30–60 questões de exemplo (ou as do professor).
2. Card na home, menu e página /quiz com sessão anônima.
3. Praticar (sorteio, feedback, explicações, novo ciclo).
4. Simulados (configuração, prova, marcação, resultado e revisão).
5. Meu desempenho + revisar marcadas.
6. Cadastro simplificado, código de acesso, entrada em outro dispositivo, consentimento.
7. Área admin: importação em lote e lista de consentimentos.
Cada etapa é testável e publicável isoladamente.

## 10. Custos, riscos e complexidade
- Custos: só o uso do Lovable Cloud (banco); nenhum serviço externo.
- Riscos: perda do código de acesso; produzir 10.000 questões de qualidade é o maior esforço (conteúdo, não código); planilhas com formatação irregular na importação.
- Complexidade: média-alta. Maiores pontos: regra de não repetição no servidor, correção sem expor gabarito, cadastro sem senha.

## Detalhes técnicos
- Funções de servidor (`createServerFn`) para: sortear próxima questão, iniciar simulado, responder, finalizar simulado, gerar/validar código de acesso (hash com sal).
- Sorteio via função SQL `security definer` que insere em `question_views` e retorna as questões sem `is_correct`/explicações.
- Testes Vitest para: não repetição por filtro, ciclo novo, nota 0–10, embaralhamento preservando gabarito, validação da importação.
