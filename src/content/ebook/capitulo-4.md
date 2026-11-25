---
slug: capitulo-4
number: 4
title: "Capítulo 4 - Gestão de Riscos, Métricas e Indicadores"
sample: false
---

# 4. Gestão de Riscos, Métricas e Indicadores

_Monitorando o desempenho, antecipando ameaças e tomando decisões em projetos de teste de software._

## 4.1. Introdução: do planejamento ao acompanhamento

Nos capítulos anteriores, compreendemos que o gerenciamento de projetos de teste começa com a organização do trabalho e a definição dos resultados esperados.

No Capítulo 2, estudamos como transformar uma necessidade de avaliação da qualidade em um projeto estruturado, definindo objetivos, escopo, requisitos, premissas, restrições, dependências, entregáveis e a Estrutura Analítica do Projeto (EAP). No Capítulo 3, avançamos para o dimensionamento do trabalho. Aprendemos a estimar o esforço necessário, identificar os recursos e as competências profissionais, organizar as dependências e construir um cronograma de referência.

Entretanto, existe uma questão fundamental: como saber se o projeto está evoluindo conforme o planejado?

A elaboração de um plano não garante que todas as atividades serão realizadas nas condições previstas. Durante a execução, podem surgir dificuldades técnicas, indisponibilidade de ambientes, atrasos nas entregas, mudanças de requisitos, ausência de profissionais e aumento da quantidade de defeitos identificados. Mesmo quando a equipe executa corretamente suas atividades, os resultados podem indicar que o projeto precisa de ajustes.

Imagine uma equipe responsável pelos testes de um novo sistema ERP. O planejamento estabelece que os testes funcionais deverão ser concluídos até determinada semana. Entretanto, ao acompanhar a execução, o gerente percebe que apenas 40% dos testes foram realizados, embora 70% do período previsto já tenha transcorrido.

Essa informação representa um sinal de alerta. O projeto pode estar enfrentando dificuldades de produtividade, problemas de ambiente, estimativas inadequadas ou dependências que não foram resolvidas.

Da mesma forma, a quantidade de defeitos identificados pode aumentar significativamente durante os testes. Esse crescimento pode indicar problemas importantes no produto, mas também pode representar o resultado de uma ampliação da cobertura de testes. Portanto, os números precisam ser interpretados considerando o contexto.

É nesse cenário que o monitoramento, o gerenciamento de riscos, as métricas e os indicadores assumem papel fundamental.

O gerenciamento de riscos permite identificar situações incertas que podem afetar os objetivos do projeto, avaliar sua importância e definir respostas adequadas.

As métricas e os indicadores fornecem informações sobre o andamento das atividades, o desempenho da equipe e a qualidade do produto avaliado.

Quando utilizados de maneira integrada, esses instrumentos ajudam o gerente a compreender a situação do projeto, antecipar problemas, avaliar tendências e tomar decisões fundamentadas.

Neste capítulo, estudaremos como acompanhar projetos de teste, identificar e tratar riscos, definir métricas, interpretar indicadores, analisar desvios e comunicar resultados. Ao longo do conteúdo, continuaremos utilizando o Projeto Alfa para demonstrar como essas práticas podem ser aplicadas a uma iniciativa realista de avaliação da qualidade de software.

**Reflexão inicial**

Uma equipe está executando os testes de um ERP. O cronograma indica que 70% das atividades deveriam estar concluídas, mas o relatório de acompanhamento apresenta apenas 40% de execução.

Ao mesmo tempo, a quantidade de defeitos identificados aumentou nas últimas semanas. O projeto está necessariamente atrasado?

- O aumento de defeitos significa que a qualidade do sistema piorou?
- Quais informações precisam ser analisadas antes de tomar uma decisão?
- O gerente deve alterar o cronograma, ampliar a equipe ou revisar as prioridades?

Essas perguntas demonstram que acompanhar um projeto não significa apenas verificar tarefas concluídas.

É necessário interpretar informações, compreender suas causas e avaliar as consequências das decisões.

## 4.2. Fundamentos do gerenciamento de riscos

Todo projeto está sujeito a incertezas. Mesmo quando existe um planejamento detalhado, não é possível prever com absoluta precisão todas as situações que poderão ocorrer durante sua execução.

No contexto dos projetos de teste, essas incertezas podem estar relacionadas à disponibilidade dos ambientes, à estabilidade das versões, à complexidade das funcionalidades, à integração com sistemas externos, à capacidade da equipe e à qualidade dos requisitos.

O gerenciamento de riscos consiste em identificar, analisar, avaliar, tratar e acompanhar essas situações, procurando reduzir ameaças e aproveitar oportunidades que possam influenciar os objetivos do projeto.

Um risco não representa necessariamente um problema já existente. Ele representa uma situação incerta que poderá acontecer e produzir consequências.

### 4.2.1. O que é um risco?

Um risco pode ser compreendido como um evento ou condição incerta que, caso ocorra, poderá afetar os objetivos do projeto de maneira positiva ou negativa.

Nos projetos de teste, alguns exemplos são:

- Indisponibilidade do ambiente de homologação.
- Atraso na disponibilização de uma API necessária aos testes.
- Ausência de um profissional especializado em automação.
- Identificação de uma quantidade elevada de defeitos críticos.
- Mudança frequente nos requisitos.
- Disponibilidade antecipada de uma ferramenta que reduza o esforço de execução.
- Liberação antecipada de uma versão estável do sistema.

Observe que nem todas as incertezas representam ameaças.

Algumas podem produzir resultados favoráveis, como a antecipação de uma entrega ou a disponibilidade de recursos adicionais.

Entretanto, no gerenciamento de projetos de teste, é comum concentrar a análise nos riscos negativos, especialmente quando podem comprometer prazos, custos, cobertura, qualidade ou critérios de aceitação.

### 4.2.2. Diferença entre risco, problema e incerteza

É importante distinguir situações que frequentemente são tratadas como se fossem equivalentes.

<table><thead><tr><th>Conceito</th><th>Significado</th><th>Exemplo no Projeto Alfa</th></tr></thead><tbody><tr><td>Risco</td><td>Evento incerto que poderá acontecer.</td><td>O ambiente de homologação poderá ficar indisponível.</td></tr><tr><td>Problema</td><td>Situação que já aconteceu e exige tratamento.</td><td>O ambiente está indisponível e a equipe não consegue executar os testes.</td></tr><tr><td>Incerteza</td><td>Falta de conhecimento ou informação suficiente sobre determinada situação.</td><td>A equipe ainda não sabe quando o ambiente estará disponível.</td></tr></tbody></table>

Essa distinção possui consequências práticas.

Quando existe um risco, a equipe pode planejar ações preventivas ou alternativas. Quando o risco se concretiza, passa a existir uma situação que precisa ser administrada como problema ou incidente, conforme o processo adotado pela organização.

Por exemplo, antes do início dos testes, a equipe identifica a possibilidade de indisponibilidade do ambiente. Essa situação é registrada como risco e recebe uma ação preventiva.

Caso o ambiente fique efetivamente indisponível, o gerente precisa administrar a ocorrência, avaliar os impactos e decidir como preservar a continuidade do trabalho.

### 4.2.3. Riscos de projeto e riscos de produto

Outra distinção importante está relacionada à origem e às consequências do risco.

Riscos de projeto são aqueles que podem comprometer a condução da iniciativa, afetando aspectos como prazo, custo, recursos, escopo e organização do trabalho.

Exemplos:

- Atraso na preparação do ambiente.
- Indisponibilidade de profissionais.
- Estimativas inadequadas.
- Falta de dados de teste.
- Dependência de fornecedores.
- Alterações frequentes no cronograma.

Riscos de produto são aqueles relacionados à possibilidade de o software apresentar comportamentos inadequados ou características que comprometam sua utilização.

Exemplos:

- Cálculo incorreto de valores financeiros.
- Falhas na integridade dos dados.
- Problemas de autenticação e autorização.
- Baixo desempenho em horários de maior utilização.
- Falhas nas integrações.
- Comportamentos inesperados em situações específicas.

Os dois tipos de risco estão relacionados.

<table><thead><tr><th>Aspecto</th><th>Risco de projeto</th><th>Risco de produto</th></tr></thead><tbody><tr><td>Foco</td><td>Condução do projeto.</td><td>Qualidade e comportamento do software.</td></tr><tr><td>Principal preocupação</td><td>Conseguir realizar o trabalho conforme os objetivos e restrições.</td><td>O produto apresentar falhas ou características inadequadas.</td></tr><tr><td>Exemplo</td><td>Atraso na entrega do ambiente.</td><td>O ERP calcular incorretamente os pagamentos.</td></tr><tr><td>Possível consequência</td><td>Atraso, aumento de esforço ou custo.</td><td>Prejuízo operacional, financeiro ou insatisfação dos usuários.</td></tr></tbody></table>

Uma falha grave no produto pode exigir novos ciclos de testes, aumentar o esforço de correção e comprometer o cronograma. Da mesma forma, uma restrição no projeto pode reduzir a abrangência dos testes e aumentar a exposição a riscos do produto.

Por isso, o gerente precisa considerar essas duas perspectivas de maneira integrada.

### 4.2.4. Riscos positivos e oportunidades

Embora o gerenciamento de riscos seja frequentemente associado a ameaças, também existem incertezas que podem gerar benefícios.

Imagine que uma equipe esteja desenvolvendo testes automatizados para o módulo financeiro. Durante o projeto, a organização disponibiliza uma ferramenta que facilita a execução dos cenários e reduz o esforço de regressão. Essa situação pode representar uma oportunidade de melhorar a produtividade.

Outros exemplos:

- Disponibilidade antecipada de uma versão do sistema.
- Participação de um especialista adicional.
- Reutilização de uma infraestrutura já validada.
- Automatização de atividades repetitivas.
- Disponibilidade de dados históricos que melhorem as estimativas.

A equipe pode explorar essas oportunidades quando houver condições favoráveis e quando os benefícios justificarem a iniciativa.

## 4.3. Identificação de riscos em projetos de teste

A identificação de riscos é uma atividade que procura reconhecer situações que podem afetar os objetivos do projeto.

Essa atividade deve começar durante o planejamento e continuar ao longo de toda a execução. Novos riscos podem surgir à medida que a equipe conhece melhor o produto, os ambientes, as dependências e as condições de trabalho.

Não existe uma lista universal de riscos aplicável a todos os projetos. A identificação precisa considerar as características específicas do produto, da organização, da equipe e do contexto tecnológico.

### 4.3.1. Principais categorias de riscos

Uma forma de organizar a identificação consiste em agrupar os riscos por categorias.

<table><thead><tr><th>Categoria</th><th>Exemplos de riscos</th><th>Possíveis consequências</th></tr></thead><tbody><tr><td>Escopo e requisitos</td><td>Requisitos incompletos ou alterações frequentes.</td><td>Retrabalho, ampliação do escopo e falhas de cobertura.</td></tr><tr><td>Prazo e cronograma</td><td>Estimativas inadequadas ou dependências atrasadas.</td><td>Atrasos e redução do tempo disponível para testes.</td></tr><tr><td>Recursos humanos</td><td>Ausência de especialistas ou sobrecarga da equipe.</td><td>Redução da capacidade produtiva e atrasos.</td></tr><tr><td>Infraestrutura</td><td>Ambientes instáveis ou indisponíveis.</td><td>Interrupção das atividades e perda de produtividade.</td></tr><tr><td>Integrações</td><td>APIs externas indisponíveis ou instáveis.</td><td>Bloqueio dos testes de integração.</td></tr><tr><td>Tecnologia</td><td>Ferramentas inadequadas ou incompatibilidades.</td><td>Dificuldade de execução e aumento do esforço.</td></tr><tr><td>Produto</td><td>Falhas críticas e comportamento inesperado.</td><td>Retrabalho, riscos operacionais e impedimento da liberação.</td></tr><tr><td>Comunicação</td><td>Falta de alinhamento entre desenvolvimento e QA.</td><td>Decisões tardias e expectativas divergentes.</td></tr><tr><td>Segurança e dados</td><td>Dados inadequados ou exposição de informações sensíveis.</td><td>Problemas de conformidade e segurança.</td></tr></tbody></table>

A classificação facilita a análise e ajuda a equipe a evitar que a identificação fique restrita a problemas técnicos.

### 4.3.2. Técnicas de identificação de riscos

Existem diferentes técnicas que podem apoiar esse trabalho. A escolha depende da complexidade do projeto, da experiência dos participantes e das informações disponíveis.

Brainstorming: Consiste em reunir os participantes para levantar situações que possam comprometer o projeto. A técnica favorece a participação de diferentes profissionais e permite identificar riscos sob perspectivas variadas. Entrevistas com especialistas: Consiste em conversar com profissionais que possuem experiência em determinadas tecnologias, processos ou produtos. Um especialista em infraestrutura, por exemplo, pode identificar riscos relacionados à configuração dos ambientes. Análise de documentação: Consiste em examinar requisitos, cronogramas, contratos, registros de projetos anteriores, arquitetura, planos de teste e outros documentos que possam revelar condições de risco. Lições aprendidas: Experiências anteriores ajudam a identificar situações recorrentes. Se projetos anteriores frequentemente apresentaram atrasos em razão da indisponibilidade de APIs, essa informação pode orientar a análise de novas iniciativas. Análise de premissas e dependências: Premissas ainda não confirmadas e dependências externas representam fontes importantes de incerteza. Quanto maior a dependência de elementos fora do controle da equipe, maior pode ser a exposição do projeto. Análise de causa e efeito: Ferramentas como o diagrama de Ishikawa podem ajudar a investigar possíveis causas de uma situação indesejada, organizando fatores relacionados a pessoas, processos, tecnologia, ambiente e recursos.

### 4.3.3. Registro de riscos

Identificar um risco não é suficiente. É necessário registrá-lo de maneira que possa ser compreendido, acompanhado e tratado.

Um registro de riscos deve conter informações que permitam identificar a situação, avaliar suas consequências e definir responsabilidades.

<table><thead><tr><th>Campo</th><th>Finalidade</th></tr></thead><tbody><tr><td>Identificador</td><td>Permite localizar e referenciar o risco.</td></tr><tr><td>Descrição</td><td>Explica a situação incerta.</td></tr><tr><td>Causa</td><td>Apresenta o fator que pode originar o risco.</td></tr><tr><td>Consequência</td><td>Descreve o possível efeito sobre o projeto ou produto.</td></tr><tr><td>Probabilidade</td><td>Representa a possibilidade de ocorrência.</td></tr><tr><td>Impacto</td><td>Representa a dimensão das consequências.</td></tr><tr><td>Criticidade</td><td>Apoia a priorização do risco.</td></tr><tr><td>Resposta</td><td>Define a estratégia de tratamento.</td></tr><tr><td>Responsável</td><td>Identifica quem acompanhará o risco.</td></tr><tr><td>Situação</td><td>Indica se está aberto, em tratamento, materializado ou encerrado.</td></tr></tbody></table>

Uma boa descrição deve deixar claro o que poderá acontecer e por que isso representa uma ameaça ou oportunidade.

Compare:

- Descrição genérica: "Problema no ambiente".
- Descrição melhor estruturada: "A indisponibilidade do ambiente de homologação, causada por falhas na infraestrutura, poderá impedir a execução dos testes funcionais e comprometer o cronograma".

A segunda descrição apresenta a causa, o evento incerto e a consequência potencial.

### 4.3.4. A estrutura causa, evento e consequência

Uma forma útil de escrever riscos é utilizar a seguinte estrutura: Devido a [causa], poderá ocorrer [evento], provocando [consequência].

Exemplo: "Devido à dependência de uma API externa ainda não disponibilizada, poderá ocorrer atraso nos testes de integração, provocando impacto no cronograma e na homologação do ERP."

Essa estrutura ajuda a evitar descrições vagas e facilita a definição das respostas.

## 4.4. Análise e avaliação dos riscos

Depois de identificar os riscos, é necessário avaliar sua importância e determinar quais exigem maior atenção.

Nem todos os riscos possuem a mesma probabilidade de ocorrência ou produzem consequências equivalentes. Por isso, a equipe precisa utilizar critérios que permitam comparar as situações identificadas.

A análise pode ser qualitativa ou quantitativa.

### 4.4.1. Análise qualitativa

A análise qualitativa classifica os riscos a partir de critérios previamente definidos, como probabilidade e impacto.

É uma abordagem bastante utilizada em projetos de teste porque permite priorizar situações mesmo quando não existem dados históricos suficientes para realizar cálculos financeiros ou estatísticos mais elaborados.

A equipe pode utilizar escalas como baixa, média e alta ou valores numéricos associados a essas classificações.

Exemplo de escala:

A classificação precisa ser acompanhada de critérios claros. Caso contrário, diferentes participantes podem atribuir valores distintos ao mesmo risco.

### 4.4.2. Matriz de probabilidade e impacto

A matriz de probabilidade e impacto permite combinar as duas dimensões e visualizar quais riscos merecem maior prioridade. Uma forma simplificada de cálculo é: Criticidade = Probabilidade × Impacto

Considere um risco com probabilidade alta, representada pelo valor 3, e impacto alto, também representado pelo valor 3. Criticidade = 3 × 3 = 9.

Já um risco com probabilidade baixa e impacto médio teria: Criticidade = 1 × 2 = 2.

A pontuação não representa uma probabilidade estatística exata. É um instrumento de classificação e apoio à decisão.

Exemplo de matriz: Uma organização pode estabelecer faixas de classificação, por exemplo:

- 1 e 2: baixa criticidade.
- 3 e 4: criticidade moderada.
- 6: alta criticidade.
- 9: criticidade muito alta.

Essas faixas são ilustrativas. Cada organização deve estabelecer critérios compatíveis com seu contexto e sua tolerância ao risco.

Atenção: a multiplicação de probabilidade e impacto é uma simplificação. Não deve ser interpretada como uma medida universal de risco nem substituir a avaliação profissional.

### 4.4.3. Análise quantitativa

A análise quantitativa procura estimar numericamente os efeitos dos riscos sobre os objetivos do projeto. Pode utilizar dados históricos, estimativas financeiras, probabilidades, distribuições estatísticas e técnicas de simulação.

Um exemplo simplificado é a exposição financeira ao risco: Exposição = Probabilidade × Impacto financeiro

Imagine que exista uma probabilidade estimada de 30% de ocorrer uma falha de infraestrutura que provoque um custo adicional de R$ 20.000. Exposição estimada = 0,30 × R$ 20.000. Exposição estimada = R$ 6.000.

Esse valor representa uma estimativa de exposição esperada sob as premissas utilizadas. Não significa que a organização necessariamente perderá R$ 6.000.

Em projetos maiores, podem ser utilizadas técnicas como:

- Análise de sensibilidade.
- Valor monetário esperado.
- Árvore de decisão.
- Simulação de Monte Carlo.
- Análise de cenários.

Essas técnicas são especialmente úteis quando os riscos possuem consequências financeiras relevantes e existem dados suficientes para construir estimativas.

### 4.4.4. Priorização dos riscos

A priorização define quais riscos precisam receber maior atenção, considerando sua criticidade e a importância dos objetivos ameaçados. Entretanto, a pontuação não deve ser o único critério.

Um risco com pontuação relativamente baixa pode exigir atenção especial quando envolve segurança, obrigações legais, integridade financeira ou proteção de dados.

Da mesma forma, um risco que possui alta pontuação pode ter uma resposta simples e de baixo custo. A decisão deve considerar:

- Probabilidade de ocorrência.
- Impacto sobre o projeto.
- Impacto sobre o produto.
- Urgência da resposta.
- Possibilidade de detecção antecipada.
- Custo e viabilidade do tratamento.
- Tolerância ao risco da organização.

### 4.4.5. Priorização dos testes baseada em risco

O gerenciamento de riscos também influencia diretamente a estratégia de testes. Quando o tempo e os recursos são limitados, pode não ser possível executar todos os cenários com a mesma profundidade.

Nesse contexto, a equipe deve priorizar funcionalidades e condições de teste que representem maior risco para o negócio. Considere um ERP com os seguintes módulos:

<table><thead><tr><th>Funcionalidade</th><th>Possível consequência de falha</th><th>Prioridade sugerida</th></tr></thead><tbody><tr><td>Cálculo de pagamentos</td><td>Prejuízo financeiro e inconsistência de registros.</td><td>Muito alta</td></tr><tr><td>Integração bancária</td><td>Falha em operações financeiras.</td><td>Muito alta</td></tr><tr><td>Controle de estoque</td><td>Divergência entre estoque físico e sistema.</td><td>Alta</td></tr><tr><td>Cadastro de clientes</td><td>Problemas de informação e relacionamento.</td><td>Média</td></tr><tr><td>Relatórios gerenciais</td><td>Informações incorretas para tomada de decisão.</td><td>Variável conforme o relatório</td></tr></tbody></table>

A priorização deve considerar a criticidade do negócio, a probabilidade de falha, a complexidade técnica e o histórico de problemas. Isso não significa abandonar os testes de menor prioridade. Significa organizar a execução para que os recursos disponíveis sejam direcionados inicialmente às situações de maior exposição.

## 4.5. Estratégias de tratamento dos riscos

Depois de identificar e avaliar os riscos, a equipe precisa decidir como responder a eles. A resposta depende da natureza do risco, de sua criticidade, dos recursos disponíveis e da tolerância da organização.

As estratégias mais conhecidas para ameaças incluem evitar, mitigar, transferir e aceitar.

### 4.5.1. Evitar

Consiste em modificar o planejamento ou as condições do projeto para eliminar a ameaça ou impedir que ela possa afetar os objetivos.

Exemplo: A equipe identifica que uma versão do sistema apresenta instabilidade grave e que iniciar os testes com essa versão produzirá resultados pouco confiáveis. Uma alternativa é adiar o início da execução até que uma versão adequada seja disponibilizada.

A decisão procura eliminar a exposição à condição que originaria o risco, embora possa produzir consequências sobre o cronograma.

### 4.5.2. Mitigar

Consiste em adotar ações para reduzir a probabilidade de ocorrência ou diminuir o impacto do risco.

Exemplo: A equipe identifica a possibilidade de indisponibilidade do ambiente de homologação. Como resposta, decide validar a infraestrutura antecipadamente, confirmar acessos, monitorar a disponibilidade e preparar procedimentos de contingência.

A mitigação não elimina necessariamente o risco, mas procura reduzir sua exposição.

### 4.5.3. Transferir

Consiste em atribuir a outra parte a responsabilidade pelo gerenciamento de determinada ameaça ou por suas consequências, normalmente por meio de acordos, contratos, seguros ou mecanismos formais.

Exemplo: Uma organização contrata um fornecedor especializado para operar determinada infraestrutura, estabelecendo responsabilidades, níveis de serviço e condições de atendimento.

A transferência não significa que o risco desapareceu. A organização ainda precisa acompanhar o fornecedor e considerar os riscos residuais.

É importante não confundir transferência com simples comunicação ou negociação de uma nova data.

### 4.5.4. Aceitar

Consiste em reconhecer o risco e decidir não adotar uma ação preventiva adicional naquele momento.

A aceitação pode ser passiva, quando a equipe apenas acompanha a situação, ou ativa, quando existe uma reserva ou plano de contingência para responder caso o risco se concretize.

Exemplo: A equipe identifica uma pequena possibilidade de indisponibilidade de um especialista em determinada atividade.

Como existe outro profissional com conhecimento suficiente para prestar apoio, o gerente decide aceitar o risco, mantendo a documentação e o plano de substituição disponíveis.

### 4.5.5. Estratégias para oportunidades

Quando o risco representa uma oportunidade, podem ser adotadas respostas como:

- Explorar: agir para assegurar que a oportunidade aconteça.
- Aumentar: ampliar a probabilidade ou o benefício esperado.
- Compartilhar: estabelecer parcerias para aproveitar a oportunidade.
- Aceitar: aproveitar a oportunidade caso ela se concretize, sem investimento adicional significativo.

Exemplo: A organização identifica que a automação de determinados testes de regressão pode reduzir o esforço de execução.

A equipe decide explorar essa oportunidade, priorizando os cenários repetitivos e de maior frequência, desde que o investimento de desenvolvimento e manutenção dos scripts seja justificável.

### 4.5.6. Plano de resposta aos riscos

Uma resposta precisa ser transformada em ações concretas.

O plano deve identificar:

- Qual ação será executada.
- Quem será responsável.
- Quando deverá ser realizada.
- Quais recursos serão necessários.
- Como será verificada sua efetividade.
- Qual será a alternativa caso o risco se concretize.

Exemplo:

<table><thead><tr><th>Risco</th><th>Estratégia</th><th>Ação</th><th>Responsável</th></tr></thead><tbody><tr><td>Indisponibilidade do ambiente</td><td>Mitigar</td><td>Validar infraestrutura antecipadamente e preparar contingência.</td><td>Responsável pela infraestrutura</td></tr><tr><td>Falha no módulo financeiro</td><td>Mitigar</td><td>Ampliar cobertura de cenários críticos e regressão.</td><td>Líder de testes</td></tr><tr><td>Atraso na disponibilização de APIs</td><td>Mitigar</td><td>Acompanhar dependências e negociar datas de entrega.</td><td>Gerente do projeto</td></tr><tr><td>Ausência de especialista</td><td>Aceitar</td><td>Manter documentação e profissional de apoio identificado.</td><td>Líder de QA</td></tr></tbody></table>

O plano deve ser revisado quando houver mudanças nas condições do projeto.

## 4.6. Monitoramento e acompanhamento dos riscos

O gerenciamento de riscos não termina quando a matriz é preenchida. Durante a execução, a probabilidade e o impacto podem mudar. Novas situações podem surgir e riscos anteriormente identificados podem deixar de representar uma ameaça.

Por isso, o acompanhamento deve ser contínuo.

### 4.6.1. Registro e atualização dos riscos

O registro de riscos deve ser atualizado à medida que novas informações são obtidas. Uma situação inicialmente classificada como baixa pode se tornar crítica quando surgem evidências de que sua ocorrência está mais próxima. Da mesma forma, uma ação preventiva bem-sucedida pode reduzir a exposição de determinado risco.

O gerente precisa acompanhar:

- Situação atual do risco.
- Mudanças na probabilidade.
- Ações de resposta executadas.
- Efetividade das respostas.
- Riscos residuais.
- Novos riscos identificados.

### 4.6.2. Gatilhos e sinais de alerta

Um gatilho é uma condição ou sinal que indica que determinado risco pode estar próximo de acontecer ou que sua situação precisa ser reavaliada. Exemplos:

<table><thead><tr><th>Risco</th><th>Gatilho ou sinal de alerta</th></tr></thead><tbody><tr><td>Atraso na entrega de uma API</td><td>Ausência de confirmação da data de disponibilização.</td></tr><tr><td>Indisponibilidade do ambiente</td><td>Aumento da frequência de falhas de acesso.</td></tr><tr><td>Excesso de defeitos críticos</td><td>Crescimento de falhas de alta severidade.</td></tr><tr><td>Sobrecarga da equipe</td><td>Acúmulo de atividades e aumento do esforço realizado.</td></tr><tr><td>Alterações frequentes no sistema</td><td>Liberação recorrente de versões não previstas.</td></tr></tbody></table>

A definição de gatilhos ajuda a equipe a agir antes que o risco produza consequências mais graves.

### 4.6.3. Riscos residuais e riscos secundários

Depois que uma resposta é executada, pode permanecer uma parcela do risco original. Essa parcela é chamada de risco residual.

Por exemplo, a preparação de um ambiente reserva pode reduzir o impacto de uma indisponibilidade, mas não elimina completamente a possibilidade de interrupção das atividades.

Também podem surgir riscos secundários em consequência da resposta adotada.

A contratação de um novo fornecedor, por exemplo, pode reduzir um risco de infraestrutura, mas criar uma dependência contratual ou tecnológica.

Por isso, toda resposta precisa ser avaliada considerando seus benefícios e possíveis consequências.

## 4.7. Fundamentos de métricas em projetos de teste

Enquanto o gerenciamento de riscos ajuda a compreender situações incertas, as métricas e os indicadores permitem acompanhar o comportamento do projeto e do produto.

Uma métrica transforma uma observação em uma informação mensurável. Os indicadores utilizam essas informações para apoiar a avaliação de desempenho e a tomada de decisão.

No contexto de teste de software, medir não significa simplesmente contar casos executados ou defeitos encontrados. É necessário definir o que será observado, como a informação será obtida e qual decisão poderá ser apoiada pelo resultado.

### 4.7.1. Diferença entre medida, métrica e indicador

Esses conceitos são relacionados, mas possuem significados distintos.

<table><thead><tr><th>Conceito</th><th>Significado</th><th>Exemplo</th></tr></thead><tbody><tr><td>Medida</td><td>Valor obtido diretamente por uma observação.</td><td>Foram executados 80 casos de teste.</td></tr><tr><td>Métrica</td><td>Relação ou cálculo construído a partir de medidas.</td><td>80 casos executados em relação a 100 planejados.</td></tr><tr><td>Indicador</td><td>Informação utilizada para avaliar uma condição ou apoiar decisões.</td><td>Percentual de execução abaixo da meta prevista.</td></tr></tbody></table>

Na prática, as organizações podem utilizar esses termos de maneiras diferentes. O importante é definir claramente o que está sendo medido e como o resultado será interpretado.

### 4.7.2. Métricas de processo, projeto e produto

As métricas podem observar diferentes dimensões.

**Métricas de processo**

Avaliam o comportamento e a eficiência das atividades executadas. Exemplos:

- Tempo médio para preparar casos de teste.
- Tempo médio de tratamento de defeitos.
- Percentual de atividades concluídas conforme o processo.
- Frequência de retrabalho.
- Tempo de espera por ambientes.

**Métricas de projeto**

Avaliam o andamento da iniciativa e sua relação com o planejamento. Exemplos:

- Percentual de atividades concluídas.
- Esforço planejado versus realizado.
- Variação do cronograma.
- Consumo de recursos.
- Quantidade de riscos críticos em aberto.

**Métricas de produto**

Avaliam características ou comportamentos do software. Exemplos:

- Quantidade de defeitos identificados.
- Distribuição de defeitos por severidade.
- Cobertura de requisitos.
- Taxa de falhas em funcionalidades.
- Resultados de testes de performance e segurança.

Essas dimensões podem se relacionar. Um aumento no tempo de tratamento dos defeitos, por exemplo, pode afetar o cronograma do projeto e indicar dificuldades no processo de desenvolvimento.

### 4.7.3. O que medir e por que medir?

Uma métrica só possui valor gerencial quando ajuda a compreender uma situação ou apoiar uma decisão.

Antes de estabelecer um indicador, a equipe deve responder: 1.Qual objetivo pretendemos acompanhar? 2.Qual informação será necessária? 3.Como essa informação será coletada? 4.Com que frequência será atualizada? 5.Quem será responsável? 6.Como o resultado será interpretado? 7.Qual decisão poderá ser tomada a partir dele? Medir sem um objetivo definido pode gerar excesso de informações, relatórios extensos e pouco valor para a gestão.

### 4.7.4. Cuidados na definição de métricas

Algumas práticas precisam ser observadas:

- Utilizar definições consistentes.
- Estabelecer critérios de coleta.
- Evitar comparar projetos com características muito diferentes sem contextualização.
- Verificar a qualidade dos dados.
- Não utilizar indicadores isoladamente.
- Evitar metas que incentivem comportamentos inadequados.
- Revisar periodicamente a utilidade das métricas.

Por exemplo, estabelecer uma meta de quantidade de defeitos encontrados pode incentivar a identificação de falhas pouco relevantes apenas para aumentar o número apresentado.

Da mesma forma, utilizar a quantidade de casos executados como único indicador pode incentivar a execução de muitos testes simples, deixando funcionalidades críticas sem avaliação adequada.

O objetivo não é maximizar números isolados, mas produzir informações que contribuam para decisões melhores.

## 4.8. Métricas de execução dos testes

As métricas de execução permitem acompanhar o andamento das atividades de teste e verificar quanto do trabalho planejado já foi realizado.

São especialmente úteis durante a execução, quando o gerente precisa compreender se a equipe está avançando conforme o cronograma.

### 4.8.1. Testes planejados, executados e restantes

Uma das métricas mais simples consiste em comparar a quantidade de testes planejados com a quantidade efetivamente executada.

Percentual de execução = (Testes executados ÷ Testes planejados) × 100 Imagine que o projeto tenha planejado 120 casos de teste e que 90 já tenham sido executados. Percentual de execução = (90 ÷ 120) × 100. Percentual de execução = 75%. Isso significa que 75% dos casos planejados foram submetidos à execução, considerando a regra de contagem adotada.

É importante definir se os testes bloqueados serão considerados executados, pois diferentes organizações podem utilizar critérios distintos.

### 4.8.2. Situação dos casos de teste

Os casos de teste podem ser classificados em diferentes estados.

<table><thead><tr><th>Situação</th><th>Significado</th></tr></thead><tbody><tr><td>Aprovado</td><td>O resultado observado atende ao comportamento esperado.</td></tr><tr><td>Reprovado</td><td>O resultado observado não atende ao comportamento esperado.</td></tr><tr><td>Bloqueado</td><td>Não foi possível executar o teste devido a uma condição impeditiva.</td></tr><tr><td>Não executado</td><td>O teste ainda não foi submetido à execução.</td></tr><tr><td>Em execução</td><td>A atividade está em andamento.</td></tr></tbody></table>

A equipe precisa manter critérios consistentes para a classificação.

Um teste bloqueado não deve ser tratado automaticamente como aprovado ou concluído. Ele representa uma atividade que ainda não produziu evidência suficiente sobre o comportamento avaliado.

### 4.8.3. Percentual de aprovação

O percentual de aprovação permite observar a proporção de testes aprovados em relação aos testes que produziram um resultado conclusivo.

Uma fórmula possível é: Percentual de aprovação = (Testes aprovados ÷ Testes concluídos) × 100 Considere:

- 72 testes aprovados.
- 12 testes reprovados.
- 84 testes concluídos.

Percentual de aprovação = (72 ÷ 84) × 100. Percentual de aprovação ≈ 85,7%. Os testes bloqueados não foram incluídos no denominador porque ainda não produziram um Esse indicador deve ser analisado em conjunto com a cobertura, a criticidade dos cenários e a quantidade de testes pendentes. Uma taxa de aprovação elevada não significa necessariamente que o produto está pronto. A equipe pode ter executado apenas testes simples ou deixado funcionalidades importantes sem avaliação.

### 4.8.4. Cobertura de requisitos

A cobertura de requisitos procura demonstrar quanto dos requisitos identificados possui testes associados ou evidências de avaliação.

Uma fórmula simplificada é: Cobertura de requisitos = (Requisitos cobertos por testes ÷ Total de requisitos previstos) × 100 Imagine que o projeto tenha 50 requisitos e que 45 possuam pelo menos um caso de teste associado. Cobertura de requisitos = (45 ÷ 50) × 100. Cobertura de requisitos = 90%.

É importante distinguir cobertura planejada de cobertura efetivamente testada.

Um requisito pode possuir casos de teste definidos, mas ainda não ter sido executado. Por isso, a organização deve especificar qual dimensão está sendo apresentada.

### 4.8.5. Cobertura de funcionalidades críticas

Além da cobertura geral, pode ser interessante acompanhar separadamente as funcionalidades de maior criticidade.

Imagine que o módulo financeiro possua dez funcionalidades classificadas como críticas. Se oito já tiverem sido avaliadas, a cobertura dessas funcionalidades será de 80%.

Essa informação pode ser mais relevante para a decisão gerencial do que uma cobertura geral elevada, caso os requisitos ainda não avaliados sejam justamente aqueles que representam maior risco para o negócio.

## 4.9. Métricas de defeitos e qualidade

Os defeitos identificados durante os testes fornecem informações importantes sobre o comportamento do produto.

Entretanto, sua quantidade precisa ser interpretada com cuidado. Um aumento no número de defeitos pode indicar problemas na implementação, maior cobertura de testes ou maior capacidade de detecção da equipe.

Por isso, é necessário analisar os defeitos considerando sua severidade, prioridade, situação, origem e evolução.

### 4.9.1. Quantidade de defeitos identificados

A contagem de defeitos permite acompanhar quantas falhas foram registradas durante determinado período ou ciclo de testes.

<table><thead><tr><th>Período</th><th>Defeitos identificados</th></tr></thead><tbody><tr><td>Semana 3</td><td>8</td></tr><tr><td>Semana 4</td><td>12</td></tr><tr><td>Semana 5</td><td>18</td></tr><tr><td>Semana 6</td><td>10</td></tr></tbody></table>

Exemplo: O crescimento entre as semanas 3 e 5 pode indicar uma concentração de problemas, mas não permite concluir isoladamente que o produto piorou.

É necessário verificar:

- Quantidade de testes executados.
- Funcionalidades avaliadas.
- Tipos de teste realizados.
- Complexidade dos cenários.
- Quantidade de defeitos reabertos.
- Alterações recentes no produto.

### 4.9.2. Severidade e prioridade dos defeitos

Severidade e prioridade são conceitos relacionados, mas diferentes. Severidade representa a dimensão técnica ou funcional da consequência provocada pelo defeito.

Prioridade representa a urgência com que o defeito deve ser tratado, considerando necessidades do negócio, cronograma e decisões organizacionais.

Exemplo: Uma falha em uma funcionalidade financeira pode ter alta severidade porque compromete operações importantes.

Entretanto, uma falha visual em uma tela utilizada frequentemente pode receber prioridade elevada em determinado contexto, mesmo possuindo menor severidade técnica.

A classificação precisa seguir critérios estabelecidos pela organização.

### 4.9.3. Distribuição de defeitos por severidade

A distribuição permite identificar a concentração de falhas em diferentes níveis.

<table><thead><tr><th>Severidade</th><th>Quantidade</th><th>Participação</th></tr></thead><tbody><tr><td>Crítica</td><td>2</td><td>10%</td></tr><tr><td>Alta</td><td>5</td><td>25%</td></tr><tr><td>Média</td><td>8</td><td>40%</td></tr><tr><td>Baixa</td><td>5</td><td>25%</td></tr><tr><td>Total</td><td>20</td><td>100%</td></tr></tbody></table>

A distribuição mostra que existem sete defeitos classificados como críticos ou altos. Essa informação pode exigir uma avaliação específica antes da homologação ou liberação do produto.

### 4.9.4. Taxa de reabertura de defeitos

Um defeito pode ser considerado corrigido e, durante o reteste, voltar a apresentar o mesmo comportamento inadequado.

A taxa de reabertura procura acompanhar essa situação. Taxa de reabertura = (Defeitos reabertos ÷ Defeitos que passaram por reteste) × 100 Imagine que dez defeitos tenham sido submetidos a reteste e que dois tenham sido reabertos. Taxa de reabertura = (2 ÷ 10) × 100. Taxa de reabertura = 20%. Uma taxa elevada pode indicar correções incompletas, entendimento inadequado dos requisitos, problemas de comunicação ou insuficiência na análise das causas.

A interpretação precisa considerar a quantidade de defeitos avaliados e o período observado.

### 4.9.5. Defeitos pendentes e resolvidos

O acompanhamento da situação dos defeitos permite verificar se a equipe de desenvolvimento está conseguindo tratar as falhas identificadas.

Exemplo:

<table><thead><tr><th>Situação</th><th>Quantidade</th></tr></thead><tbody><tr><td>Abertos</td><td>7</td></tr><tr><td>Em correção</td><td>5</td></tr><tr><td>Aguardando reteste</td><td>3</td></tr><tr><td>Resolvidos</td><td>10</td></tr></tbody></table>

Esses valores representam um retrato de determinado momento. A equipe deve observar sua evolução ao longo do tempo, especialmente quando existem defeitos críticos ou de alta severidade ainda pendentes.

### 4.9.6. Idade dos defeitos

A idade de um defeito representa o tempo transcorrido desde sua identificação ou abertura. Defeitos que permanecem abertos por períodos prolongados podem indicar dificuldades de reprodução, falta de prioridade, dependências técnicas ou problemas de comunicação.

A análise pode considerar faixas de tempo, como:

- Até dois dias.
- Entre três e cinco dias.
- Entre seis e dez dias.
- Acima de dez dias.

As faixas devem ser definidas conforme a realidade do projeto e a criticidade dos defeitos.

### 4.9.7. Limitações das métricas de defeitos

É importante compreender que uma quantidade elevada de defeitos não significa automaticamente que a equipe de testes teve baixo desempenho. Da mesma forma, uma quantidade pequena de defeitos não comprova que o produto possui qualidade elevada.

A quantidade identificada depende de fatores como:

- Abrangência dos testes.
- Complexidade do produto.
- Experiência dos profissionais.
- Qualidade dos requisitos.
- Tipos de teste executados.
- Condições do ambiente.
- Momento em que os testes foram realizados.

Portanto, os defeitos devem ser analisados em conjunto com a cobertura, a execução, a severidade e o contexto do produto.

## 4.10. Métricas de produtividade e desempenho

Além de acompanhar a execução dos testes e os defeitos, o gerente precisa verificar se o projeto está utilizando adequadamente os recursos disponíveis.

As métricas de produtividade e desempenho ajudam a comparar o planejamento com os resultados obtidos.

### 4.10.1. Esforço planejado versus esforço realizado

O esforço planejado representa a quantidade de trabalho estimada inicialmente. O esforço realizado representa o trabalho efetivamente executado. A comparação permite identificar diferenças entre a previsão e a realidade.

Exemplo:

<table><thead><tr><th>Indicador</th><th>Valor</th></tr></thead><tbody><tr><td>Esforço planejado</td><td>160 horas</td></tr><tr><td>Esforço realizado</td><td>110 horas</td></tr><tr><td>Esforço restante estimado</td><td>70 horas</td></tr><tr><td>Previsão atualizada de esforço total</td><td>180 horas</td></tr></tbody></table>

Embora tenham sido realizadas 110 horas, a equipe estima que ainda serão necessárias 70 horas para concluir o trabalho. A previsão atualizada passa a ser de 180 horas, vinte horas acima da estimativa inicial.

Essa informação permite avaliar se as estimativas precisam ser revistas e quais fatores estão provocando o desvio.

### 4.10.2. Variação de esforço

A variação pode ser calculada pela diferença entre o esforço previsto e o esforço realizado ou estimado.

**Variação de esforço = Esforço atualizado − Esforço planejado**

No exemplo: Variação de esforço = 180 − 160. Variação de esforço = 20 horas.

A variação percentual é:

**Variação percentual = (Variação de esforço ÷ Esforço planejado) × 100**

Variação percentual = (20 ÷ 160) × 100. Variação percentual = 12,5%. O projeto apresenta uma previsão de esforço 12,5% superior à estimativa inicial.

É importante diferenciar esforço realizado de esforço previsto para conclusão. A comparação deve utilizar informações equivalentes.

### 4.10.3. Produtividade da equipe

A produtividade pode ser observada por meio da relação entre o resultado produzido e os recursos utilizados. No contexto de testes, alguns exemplos são:

- Casos de teste elaborados por hora.
- Casos executados por profissional em determinado período.
- Defeitos tratados por ciclo.
- Funcionalidades avaliadas por unidade de esforço.

Entretanto, esses indicadores precisam ser utilizados com cuidado. Dois profissionais podem executar quantidades diferentes de testes porque trabalham com funcionalidades de complexidades distintas.

Por isso, a quantidade produzida não deve ser utilizada isoladamente para comparar desempenho individual.

A produtividade precisa considerar a complexidade, a qualidade dos resultados, o retrabalho e as condições de execução.

### 4.10.4. Acompanhamento do cronograma

O cronograma estabelece a referência temporal para a realização das atividades. Durante a execução, o gerente compara o progresso real com o progresso previsto.

Exemplo:

<table><thead><tr><th>Atividade</th><th>Progresso planejado</th><th>Progresso realizado</th></tr></thead><tbody><tr><td>Preparação do ambiente</td><td>100%</td><td>100%</td></tr><tr><td>Casos de teste</td><td>100%</td><td>90%</td></tr><tr><td>Testes funcionais</td><td>70%</td><td>45%</td></tr><tr><td>Testes de integração</td><td>50%</td><td>30%</td></tr><tr><td>Testes de performance</td><td>20%</td><td>10%</td></tr></tbody></table>

Essa comparação permite identificar atividades que apresentam desvios e investigar suas causas. Uma atividade atrasada pode não comprometer imediatamente o prazo final. É necessário verificar suas dependências, folgas e relação com o caminho crítico.

### 4.10.5. Tendências e estimativas revisadas

As informações coletadas durante a execução permitem atualizar as previsões.

Se determinada atividade está consumindo mais esforço do que o previsto, o gerente precisa avaliar se o comportamento representa uma situação pontual ou uma tendência.

O acompanhamento deve considerar:

- Esforço planejado.
- Esforço realizado.
- Esforço restante.
- Duração prevista.
- Duração real.
- Dependências.
- Capacidade disponível.
- Mudanças no escopo.

A estimativa revisada permite ajustar as expectativas e discutir alternativas com os envolvidos.

## 4.11. Construção e interpretação de indicadores

Um indicador transforma dados em informações que podem apoiar decisões. Para que seja útil, precisa possuir definição clara, método de cálculo, fonte de dados, frequência de atualização e critérios de interpretação.

### 4.11.1. Elementos de um indicador

Um indicador bem definido deve apresentar:

<table><thead><tr><th>Elemento</th><th>Descrição</th></tr></thead><tbody><tr><td>Nome</td><td>Identificação do indicador.</td></tr><tr><td>Objetivo</td><td>O que se pretende acompanhar.</td></tr><tr><td>Fórmula</td><td>Como o resultado será calculado.</td></tr><tr><td>Unidade</td><td>Percentual, quantidade, horas, dias etc.</td></tr><tr><td>Fonte</td><td>De onde serão obtidos os dados.</td></tr><tr><td>Frequência</td><td>Quando será atualizado.</td></tr><tr><td>Responsável</td><td>Quem realizará a coleta ou análise.</td></tr><tr><td>Referência</td><td>Meta ou faixa utilizada para interpretação.</td></tr><tr><td>Ação associada</td><td>O que fazer diante de determinado resultado.</td></tr></tbody></table>

A definição desses elementos evita interpretações diferentes e aumenta a confiabilidade das informações.

### 4.11.2. Indicadores antecedentes e posteriores

Os indicadores podem oferecer diferentes perspectivas sobre o comportamento do projeto.

Indicadores antecedentes ajudam a identificar condições que podem influenciar resultados futuros. Exemplos:

- Quantidade de requisitos ainda sem casos de teste.
- Percentual de ambientes preparados.
- Quantidade de dependências pendentes.
- Número de riscos críticos em aberto.

Indicadores posteriores demonstram resultados que já ocorreram. Exemplos:

- Quantidade de defeitos identificados.
- Percentual de testes aprovados.
- Esforço efetivamente consumido.
- Atraso registrado no cronograma.

A utilização conjunta permite acompanhar tanto os sinais de alerta quanto os resultados já observados.

### 4.11.3. Definição de metas e limites de referência

Um indicador precisa de critérios que permitam avaliar seu resultado. Imagine que a organização estabeleça uma referência de 90% de execução dos testes previstos até determinado marco.

Se o resultado for de 65%, será necessário investigar as causas. Entretanto, a meta precisa considerar o cronograma, as dependências e a criticidade das atividades.

Uma meta genérica de 100% de aprovação, por exemplo, não deve ser utilizada como único critério de liberação. O projeto pode apresentar testes aprovados e ainda possuir requisitos sem cobertura ou riscos relevantes não avaliados.

### 4.11.4. Exemplos de indicadores para projetos de teste

<table><thead><tr><th>Indicador</th><th>Fórmula simplificada</th><th>Finalidade</th></tr></thead><tbody><tr><td>Execução dos testes</td><td>Executados ÷ Planejados × 100</td><td>Acompanhar o avanço.</td></tr><tr><td>Aprovação dos testes</td><td>Aprovados ÷ Concluídos × 100</td><td>Observar os resultados da execução.</td></tr><tr><td>Cobertura de requisitos</td><td>Requisitos cobertos ÷ Total × 100</td><td>Verificar a abrangência.</td></tr><tr><td>Taxa de reabertura</td><td>Reabertos ÷ Retestados × 100</td><td>Acompanhar a efetividade das correções.</td></tr><tr><td>Variação de esforço</td><td>Esforço atualizado − Planejado</td><td>Identificar desvios de esforço.</td></tr><tr><td>Defeitos críticos em aberto</td><td>Contagem de defeitos críticos não resolvidos</td><td>Apoiar decisões de risco e liberação.</td></tr><tr><td>Riscos críticos em aberto</td><td>Contagem de riscos acima do limite definido</td><td>Acompanhar exposição do projeto.</td></tr></tbody></table>

A seleção deve considerar os objetivos da iniciativa. Nem todos os indicadores precisam ser utilizados em todos os projetos.

### 4.11.5. Indicadores não substituem análise

Um indicador apresenta uma informação, mas não explica automaticamente suas causas. Imagine que o percentual de execução dos testes esteja abaixo do planejado.

Essa situação pode estar relacionada a:

- Indisponibilidade do ambiente.
- Atraso na entrega de funcionalidades.
- Aumento da complexidade dos cenários.
- Ausência de profissionais.
- Estimativas inadequadas.
- Necessidade de retrabalho.

O gerente precisa investigar a situação antes de definir uma resposta.

Um bom indicador provoca perguntas e orienta análises. Não deve ser tratado como uma conclusão automática.

## 4.12. Análise de desvios e tomada de decisão

O monitoramento permite identificar diferenças entre o que foi planejado e o que está acontecendo. Entretanto, identificar um desvio é apenas o primeiro passo. O gerente precisa compreender sua origem, avaliar suas consequências e definir ações.

### 4.12.1. Identificação de desvios

Um desvio ocorre quando os resultados observados diferem das referências estabelecidas. Exemplos:

- Atividades atrasadas em relação ao cronograma.
- Esforço realizado superior ao previsto.
- Cobertura inferior à planejada.
- Crescimento de defeitos críticos.
- Quantidade elevada de testes bloqueados.
- Dependências não resolvidas.

Nem todo desvio representa uma crise. Alguns podem ser pequenos, temporários ou compatíveis com a tolerância definida para o projeto.

A avaliação precisa considerar a dimensão, a tendência e o impacto potencial.

### 4.12.2. Análise de causas

Antes de decidir como agir, é necessário investigar por que o desvio aconteceu. Uma técnica simples é utilizar os cinco porquês, procurando aprofundar a análise da causa.

Exemplo: Problema: os testes de integração estão atrasados. 1.Por que estão atrasados? Porque as APIs externas não estão disponíveis. 2.Por que não estão disponíveis? Porque a equipe responsável ainda não concluiu a implementação. 3.Por que a implementação não foi concluída? Porque houve alteração no contrato da interface. 4.Por que a alteração não foi identificada antes? Porque a comunicação entre as equipes ocorreu tardiamente. 5.Por que a comunicação foi tardia? Porque não existia um acompanhamento formal dessa dependência.

A análise mostra que o problema não está simplesmente na execução dos testes. Existe uma questão de gerenciamento de dependências e comunicação.

A resposta poderá envolver o acompanhamento das entregas, a definição de responsáveis e a revisão das datas previstas.

### 4.12.3. Ações corretivas e preventivas

Uma ação corretiva procura eliminar ou reduzir a causa de um problema já identificado. Uma ação preventiva procura reduzir a possibilidade de ocorrência de uma situação indesejada.

Exemplo:

- Problema: o ambiente apresentou indisponibilidade durante a execução.
- Ação corretiva: restabelecer o ambiente e recuperar as condições de execução.
- Ação preventiva: implementar verificações periódicas, monitoramento e procedimentos de contingência.

A equipe deve avaliar se a ação realmente resolve a causa ou apenas reduz temporariamente seus efeitos.

### 4.12.4. Replanejamento

Quando as condições do projeto mudam, pode ser necessário atualizar o planejamento. O replanejamento pode envolver:

- Revisão das estimativas.
- Alteração da sequência de atividades.
- Redistribuição de recursos.
- Ajuste do cronograma.
- Revisão de prioridades.
- Avaliação de mudanças no escopo.
- Atualização dos riscos.
- Comunicação aos stakeholders.

As alterações precisam ser avaliadas e registradas de acordo com os mecanismos de controle adotados pela organização.

### 4.12.5. Decisões baseadas em evidências

Uma decisão gerencial deve considerar informações verificáveis, e não apenas impressões individuais. Considere a seguinte situação:

A equipe informa que os testes estão atrasados. O gerente consulta o painel de acompanhamento e identifica que:

- A execução está abaixo do planejado.
- Existem seis testes bloqueados.
- A principal dependência é a indisponibilidade de uma API.
- A quantidade de defeitos críticos permanece estável.
- O esforço realizado está próximo da estimativa inicial.

Essas informações permitem direcionar a decisão para a resolução da dependência, em vez de ampliar imediatamente a equipe.

A qualidade da decisão depende da qualidade dos dados e da capacidade de interpretar o contexto.

## 4.13. Relatórios e comunicação gerencial

O acompanhamento de um projeto exige comunicação constante entre os profissionais envolvidos.

Os resultados dos testes precisam ser apresentados de maneira que gestores, desenvolvedores, representantes do negócio e demais stakeholders compreendam a situação do projeto.

Um relatório não deve ser apenas uma coleção de números. Ele precisa apresentar informações relevantes, destacar desvios, registrar riscos e apoiar decisões.

### 4.13.1. Relatórios de acompanhamento

Um relatório de acompanhamento pode apresentar: 1.Identificação do projeto. 2.Período de referência. 3.Resumo executivo. 4.Situação do cronograma. 5.Progresso da execução. 6.Indicadores de qualidade. 7.Situação dos defeitos. 8.Riscos e impedimentos. 9.Decisões necessárias. 10.Próximas atividades. O nível de detalhamento deve considerar o público destinatário. Um relatório destinado à direção pode priorizar situação geral, riscos críticos e decisões necessárias. Já um relatório técnico pode apresentar informações detalhadas sobre casos de teste, defeitos, evidências e ambientes.

### 4.13.2. Painéis de indicadores (dashboards)

Um dashboard reúne informações importantes em uma representação visual. Pode apresentar:

- Percentual de execução.
- Percentual de aprovação.
- Cobertura de requisitos.
- Defeitos por severidade.
- Defeitos pendentes.
- Evolução do cronograma.
- Esforço planejado e realizado.
- Riscos críticos.
- Atividades bloqueadas.

Um bom painel deve facilitar a identificação de situações relevantes, evitando excesso de informações e elementos sem utilidade gerencial.

### 4.13.3. Comunicação com stakeholders

Os diferentes envolvidos possuem necessidades de informação distintas.

<table><thead><tr><th>Público</th><th>Informação prioritária</th></tr></thead><tbody><tr><td>Direção</td><td>Situação geral, riscos relevantes e decisões necessárias.</td></tr><tr><td>Gerente do projeto</td><td>Cronograma, recursos, esforço, dependências e desvios.</td></tr><tr><td>Líder de testes</td><td>Execução, cobertura, defeitos e capacidade da equipe.</td></tr><tr><td>Desenvolvimento</td><td>Defeitos, prioridades, evidências e condições de reprodução.</td></tr><tr><td>Representantes do negócio</td><td>Comportamento das funcionalidades e critérios de aceitação.</td></tr><tr><td>Infraestrutura</td><td>Disponibilidade, configuração e problemas dos ambientes.</td></tr></tbody></table>

A comunicação deve ocorrer no momento adequado, com informações claras e responsáveis definidos.

### 4.13.4. Como transformar dados em informações úteis

Considere duas formas de apresentar o mesmo resultado. Apresentação apenas numérica:

- 90 testes executados.
- 72 aprovados.
- 12 reprovados.
- 6 bloqueados.

Apresentação gerencial: "A equipe concluiu 84 dos 120 testes previstos, representando 70% de execução conclusiva. Existem seis testes bloqueados em razão de dependências do ambiente. Dos testes concluídos, 85,7% foram aprovados. A equipe recomenda priorizar a resolução dos bloqueios e revisar a previsão de conclusão das atividades de integração."

A segunda apresentação contextualiza os dados, identifica uma situação e sugere uma ação. Esse é o papel da comunicação gerencial: transformar resultados técnicos em informações que apoiem

## 4.14. Estudo de caso: Projeto Alfa — Monitoramento e controle dos testes do ERP

Nos capítulos anteriores, acompanhamos a estruturação e o dimensionamento do Projeto Alfa. A empresa de tecnologia está desenvolvendo um ERP destinado a empresas de médio porte, contemplando os módulos financeiro, compras, vendas, estoque, gestão de clientes e relatórios gerenciais.

O projeto de teste foi organizado para avaliar o funcionamento das funcionalidades, a integração entre os componentes e características não funcionais prioritárias.

No Capítulo 2, foram definidos os objetivos, o escopo, os requisitos, as premissas, as restrições, os entregáveis e a EAP.

No Capítulo 3, foram estimados os esforços, identificados os recursos, organizadas as dependências e elaborado um cronograma de referência de oito semanas.

Agora, imagine que o projeto esteja em execução e que o gerente precise acompanhar os resultados. Os dados apresentados a seguir são hipotéticos e têm finalidade didática.

### 4.14.1. Contexto do acompanhamento

A equipe iniciou as atividades conforme o cronograma de referência. Durante a execução, foram identificadas algumas situações:

- O ambiente de homologação apresentou períodos de instabilidade.
- A disponibilização de uma API externa ocorreu depois da data inicialmente prevista.
- Os testes funcionais identificaram falhas no módulo financeiro.
- A equipe precisou realizar novos ciclos de reteste.
- O esforço realizado começou a se aproximar da estimativa inicial antes da conclusão das atividades.

Diante desse cenário, o gerente precisa verificar se o projeto continua viável e quais decisões devem ser tomadas.

### 4.14.2. Atualização do registro de riscos

A equipe revisa os riscos identificados durante o planejamento.

<table><thead><tr><th>ID</th><th>Risco</th><th>Probabilidade</th><th>Impacto</th><th>Criticidade</th></tr></thead><tbody><tr><td>R1</td><td>Falhas no módulo financeiro</td><td>3</td><td>3</td><td>9</td></tr><tr><td>R2</td><td>Indisponibilidade do ambiente</td><td>3</td><td>2</td><td>6</td></tr><tr><td>R3</td><td>Atraso na disponibilização de APIs</td><td>2</td><td>3</td><td>6</td></tr><tr><td>R4</td><td>Ausência de especialista em automação</td><td>1</td><td>2</td><td>2</td></tr></tbody></table>

A análise demonstra que os riscos R1, R2 e R3 merecem atenção prioritária. O risco R1 está relacionado ao produto e pode comprometer operações financeiras importantes. O risco R2 está relacionado à infraestrutura e pode interromper a execução. O risco R3 está associado a uma dependência externa e pode afetar os testes de integração. O risco R4 permanece em acompanhamento, com uma alternativa de apoio definida.

### 4.14.3. Acompanhamento das respostas aos riscos

A equipe atualiza as ações de tratamento.

<table><thead><tr><th>Risco</th><th>Ação definida</th><th>Situação</th></tr></thead><tbody><tr><td>R1 — Falhas financeiras</td><td>Ampliar os testes de regressão e revisar cenários críticos.</td><td>Em execução.</td></tr><tr><td>R2 — Ambiente instável</td><td>Monitorar a infraestrutura e preparar alternativa de execução.</td><td>Em tratamento.</td></tr><tr><td>R3 — API atrasada</td><td>Alinhar a disponibilização com a equipe responsável e revisar dependências.</td><td>Em acompanhamento</td></tr><tr><td>R4 — Ausência de especialista</td><td>Manter documentação e profissional de apoio identificado.</td><td>Monitorado.</td></tr></tbody></table>

Observe que o registro não deve permanecer estático. A situação dos riscos precisa ser atualizada conforme as ações são executadas e novas evidências são obtidas.

### 4.14.4. Acompanhamento da execução dos testes

O plano de testes prevê 120 casos de teste.

Em determinado momento do projeto, a equipe apresenta a seguinte situação:

<table><thead><tr><th>Situação</th><th>Quantidade</th></tr></thead><tbody><tr><td>Aprovados</td><td>72</td></tr><tr><td>Reprovados</td><td>12</td></tr><tr><td>Bloqueados</td><td>6</td></tr><tr><td>Não executados</td><td>30</td></tr><tr><td>Total planejado</td><td>120</td></tr></tbody></table>

A partir desses dados, podemos calcular alguns indicadores.

**Percentual de execução considerando testes submetidos à execução:**

Testes submetidos à execução = 72 + 12 + 6 = 90. Percentual de execução = (90 ÷ 120) × 100. Percentual de execução = 75%.

**Percentual de execução conclusiva:**

Testes concluídos = 72 + 12 = 84. Percentual de execução conclusiva = (84 ÷ 120) × 100. Percentual de execução conclusiva = 70%.

**Percentual de aprovação:**

Percentual de aprovação = (72 ÷ 84) × 100. Percentual de aprovação ≈ 85,7%.

Esses indicadores apresentam perspectivas diferentes. O percentual de execução considera os testes que já foram submetidos à execução, incluindo aqueles bloqueados. O percentual de execução conclusiva considera apenas os testes que produziram um resultado conclusivo. O percentual de aprovação demonstra a proporção de testes aprovados entre aqueles que foram concluídos.

A equipe precisa apresentar claramente os critérios utilizados para evitar interpretações equivocadas.

### 4.14.5. Análise dos defeitos identificados

Durante a execução, foram registrados vinte defeitos.

<table><thead><tr><th>Severidade</th><th>Quantidade</th></tr></thead><tbody><tr><td>Crítica</td><td>2</td></tr><tr><td>Alta</td><td>5</td></tr><tr><td>Média</td><td>8</td></tr><tr><td>Baixa</td><td>5</td></tr><tr><td>Total</td><td>20</td></tr></tbody></table>

A existência de dois defeitos críticos e cinco defeitos de alta severidade exige atenção.

O gerente não deve considerar apenas a quantidade total. É necessário compreender quais funcionalidades foram afetadas, quais operações podem ser comprometidas e se existem condições de contorno. A equipe decide priorizar os defeitos relacionados ao módulo financeiro, pois podem afetar operações importantes do ERP.

### 4.14.6. Acompanhamento do esforço

O esforço inicialmente planejado para determinada frente de trabalho era de 160 horas. Durante o acompanhamento, a equipe apresenta:

<table><thead><tr><th>Indicador</th><th>Valor</th></tr></thead><tbody><tr><td>Esforço planejado</td><td>160 horas</td></tr><tr><td>Esforço realizado</td><td>110 horas</td></tr><tr><td>Esforço restante estimado</td><td>70 horas</td></tr><tr><td>Previsão atualizada</td><td>180 horas</td></tr></tbody></table>

A previsão atualizada é obtida pela soma do esforço realizado com o esforço restante estimado. Previsão atualizada = 110 + 70. Previsão atualizada = 180 horas. A diferença em relação ao planejamento inicial é de vinte horas, equivalente a 12,5%.

Esse resultado exige investigação. A equipe precisa verificar se o aumento está relacionado à instabilidade do ambiente, aos retestes, à complexidade dos defeitos ou a estimativas inicialmente insuficientes.

### 4.14.7. Análise do cronograma

A equipe compara o progresso planejado com o progresso realizado.

<table><thead><tr><th>Atividade</th><th>Progresso planejado</th><th>Progresso realizado</th></tr></thead><tbody><tr><td>Planejamento dos testes</td><td>100%</td><td>100%</td></tr><tr><td>Preparação da infraestrutura</td><td>100%</td><td>90%</td></tr><tr><td>Testes funcionais</td><td>70%</td><td>45%</td></tr><tr><td>Testes de integração</td><td>50%</td><td>30%</td></tr><tr><td>Testes de performance</td><td>20%</td><td>10%</td></tr></tbody></table>

Os resultados demonstram que algumas atividades estão abaixo do progresso previsto. A preparação da infraestrutura ainda não foi concluída, o que pode explicar parte das dificuldades observadas nas atividades seguintes.

Os testes funcionais e de integração também apresentam diferenças relevantes em relação ao planejamento. O gerente precisa verificar as dependências e avaliar se o atraso está concentrado em atividades críticas para a conclusão do projeto.

### 4.14.8. Análise integrada dos resultados

A análise isolada dos indicadores pode produzir conclusões inadequadas. Quando os dados são observados em conjunto, é possível identificar relações importantes: A instabilidade do ambiente contribui para o bloqueio de testes.

- O atraso da API afeta o avanço dos testes de integração.
- Os defeitos identificados exigem novos ciclos de correção e reteste.
- O esforço restante estimado é superior ao previsto inicialmente.
- Algumas atividades apresentam progresso inferior ao planejado.

Essas informações demonstram que os desvios não são necessariamente independentes. O gerente precisa investigar as causas e avaliar alternativas que considerem o conjunto das condições.

### 4.14.9. Decisões gerenciais

Com base nas informações disponíveis, o gerente reúne a equipe e define algumas ações.

**Decisão 1 — Priorizar defeitos críticos**

Os defeitos relacionados ao módulo financeiro serão tratados prioritariamente, considerando os impactos potenciais sobre as operações do negócio.

**Decisão 2 — Resolver as dependências do ambiente**

A equipe responsável pela infraestrutura deverá apresentar uma previsão de estabilização e validar as condições necessárias para a continuidade dos testes.

**Decisão 3 — Reavaliar as atividades de integração**

O cronograma será revisado considerando a nova previsão de disponibilização da API externa.

**Decisão 4 — Atualizar as estimativas**

O esforço restante será reavaliado após a conclusão dos próximos ciclos de execução e reteste.

**Decisão 5 — Intensificar o acompanhamento**

Os indicadores de execução, bloqueio, defeitos críticos e esforço serão atualizados com maior frequência durante o período de recuperação do cronograma.

Essas decisões demonstram que o monitoramento não deve ser uma atividade meramente informativa. Ele precisa produzir ações que contribuam para a condução do projeto.

### 4.14.10. Exemplo de relatório de acompanhamento

Projeto: Projeto Alfa — Testes do ERP Período: Semana 6 Situação geral: Atenção

**Resumo executivo**

O projeto apresenta progresso inferior ao planejado em algumas frentes de teste, especialmente nas atividades funcionais e de integração. Foram identificados vinte defeitos, incluindo dois classificados como críticos e cinco de alta severidade.

**Execução dos testes**

Dos 120 casos planejados, 90 foram submetidos à execução. Entretanto, apenas 84 produziram resultados conclusivos. O percentual de aprovação entre os testes concluídos é de aproximadamente 85,7%.

**Riscos e impedimentos**

A instabilidade do ambiente e o atraso na disponibilização de uma API externa representam as principais condições que podem comprometer a continuidade das atividades.

**Esforço**

A previsão atualizada indica 180 horas para a conclusão da frente analisada, vinte horas acima do planejamento inicial.

**Ações recomendadas**

- Priorizar a correção dos defeitos críticos.
- Estabilizar o ambiente de homologação.
- Acompanhar a disponibilização da API.
- Revisar as estimativas de esforço.
- Atualizar o cronograma conforme as novas condições.
- Intensificar o acompanhamento dos indicadores.

O relatório transforma dados técnicos em informações que permitem compreender a situação e orientar decisões.

### 4.14.11. O que aconteceria se a situação piorasse?

Imagine que, na semana seguinte, o ambiente apresente novas interrupções e que a API continue indisponível.

O gerente deverá avaliar se as ações adotadas foram suficientes. Algumas alternativas poderão ser consideradas:

- Executar atividades que não dependam da API.
- Reorganizar a sequência dos testes.
- Priorizar funcionalidades de maior criticidade.
- Avaliar um ambiente alternativo.
- Negociar novas datas com as equipes responsáveis.
- Revisar o cronograma e comunicar os impactos.
- Avaliar formalmente mudanças no escopo, se necessário.

A escolha depende das condições do projeto e das consequências de cada alternativa.

O gerente não deve simplesmente apresentar um novo prazo sem demonstrar as causas e os impactos que justificam a alteração.

### 4.14.12. Resultado do acompanhamento

Ao final dessa etapa, o Projeto Alfa passa a possuir informações atualizadas sobre:

- Situação dos riscos.
- Progresso da execução.
- Cobertura dos testes.
- Quantidade e severidade dos defeitos.
- Esforço realizado e restante.
- Desvios em relação ao cronograma.
- Dependências e impedimentos.
- Ações corretivas e preventivas.
- Decisões gerenciais.
- Previsões atualizadas.

O projeto deixa de ser acompanhado apenas a partir do planejamento inicial e passa a utilizar informações reais para orientar sua condução.

## 4.15. O que aprendemos com o Projeto Alfa?

O estudo de caso demonstra que o gerenciamento de projetos de teste exige acompanhamento contínuo e decisões fundamentadas.

A equipe não pode considerar que o projeto está sob controle apenas porque existe um cronograma aprovado ou porque as atividades estão sendo executadas.

É necessário verificar se os resultados correspondem ao esperado, se existem riscos que podem comprometer os objetivos e se os recursos continuam adequados às necessidades. Também aprendemos que indicadores isolados podem produzir interpretações equivocadas.

Uma taxa de aprovação elevada não significa necessariamente que o produto está suficientemente avaliado. Uma quantidade pequena de defeitos não comprova ausência de problemas. Um percentual de execução elevado não garante que os requisitos mais críticos foram testados.

A interpretação depende do contexto, da qualidade dos dados e dos objetivos estabelecidos.

No Projeto Alfa, a combinação das informações permitiu identificar que a instabilidade do ambiente e o atraso das integrações estavam afetando a execução. Também demonstrou que os defeitos críticos exigiam prioridade e que a estimativa de esforço precisava ser revisada.

Essas decisões reforçam a importância de integrar gerenciamento de riscos, métricas, indicadores e comunicação.

**O principal aprendizado é que monitorar não significa apenas observar o que aconteceu.** Significa utilizar as informações disponíveis para compreender o que está acontecendo, antecipar o que poderá acontecer e decidir o que precisa ser feito.

## 4.16. Síntese do capítulo

O gerenciamento de riscos, as métricas e os indicadores são instrumentos fundamentais para acompanhar projetos de teste e apoiar a tomada de decisão.

Neste capítulo, estudamos como identificar e analisar riscos, avaliar sua criticidade, definir estratégias de tratamento e acompanhar sua evolução durante a execução.

Também compreendemos que métricas e indicadores permitem observar diferentes dimensões do projeto, incluindo execução dos testes, cobertura, defeitos, esforço, produtividade e cronograma. A análise dessas informações precisa considerar o contexto e os objetivos estabelecidos. Indicadores isolados não são suficientes para determinar a qualidade de um produto ou o desempenho de uma equipe.

O acompanhamento deve produzir informações úteis, permitindo identificar desvios, investigar causas, revisar estimativas, atualizar riscos e estabelecer ações corretivas ou preventivas.

Os relatórios e dashboards contribuem para organizar essas informações e facilitar a comunicação com os stakeholders.

Ao longo do Projeto Alfa, observamos como os dados coletados durante a execução podem revelar situações que não estavam evidentes no planejamento inicial.

Assim, o gerenciamento de projetos de teste deixa de ser uma atividade concentrada na elaboração de documentos e passa a representar um processo contínuo de análise, acompanhamento e decisão.

**Principais conceitos**

<table><thead><tr><th>Conceito</th><th>Aplicação</th></tr></thead><tbody><tr><td>Risco</td><td>Identificar situações incertas que podem afetar os objetivos.</td></tr><tr><td>Probabilidade e impacto</td><td>Avaliar a criticidade dos riscos.</td></tr><tr><td>Tratamento de riscos</td><td>Definir respostas para ameaças e oportunidades.</td></tr><tr><td>Métrica</td><td>Quantificar características do projeto, processo ou produto.</td></tr><tr><td>Indicador</td><td>Apoiar a avaliação e a tomada de decisão.</td></tr><tr><td>Cobertura</td><td>Verificar a abrangência dos testes.</td></tr><tr><td>Defeitos</td><td>Avaliar falhas identificadas durante a execução.</td></tr><tr><td>Desvio</td><td>Identificar diferenças entre o planejado e o realizado.</td></tr><tr><td>Dashboard</td><td>Apresentar informações de maneira visual e organizada.</td></tr><tr><td>Replanejamento</td><td>Atualizar as referências do projeto diante de novas condições.</td></tr></tbody></table>

**Conexão com o próximo capítulo**

Nos próximos capítulos, avançaremos para o gerenciamento de configuração, mudanças e releases, além da execução, governança e melhoria contínua.

Esses temas complementam o acompanhamento estudado aqui, pois permitem compreender como controlar versões, administrar alterações, manter a rastreabilidade e assegurar que as atividades de teste ocorram sobre produtos e ambientes adequadamente identificados.
