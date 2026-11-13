---
slug: capitulo-1
number: 1
title: "Capítulo 1 - Fundamentos do Gerenciamento de Projetos de Teste"
sample: false
---

# 1. Fundamentos do Gerenciamento de Projetos de Teste

*Compreendendo a gestão, a organização e os desafios dos projetos de teste de software.*

*Compreendendo a gestão, a organização e os desafios dos projetos de teste de software.*

## 1.1. Introdução: por que gerenciar projetos de teste?

Imagine uma empresa de tecnologia que está desenvolvendo um novo sistema de gestão empresarial. O projeto possui um cronograma definido, orçamento aprovado, equipe de desenvolvimento experiente e requisitos funcionais documentados.

Após meses de trabalho, o sistema está tecnicamente concluído e a organização se prepara para disponibilizá-lo aos seus clientes.

Entretanto, durante a utilização inicial, começam a surgir problemas:
* Operações financeiras apresentam resultados inconsistentes.
* Algumas funcionalidades deixam de funcionar após atualizações.
* O sistema apresenta lentidão em horários de maior utilização.
* Determinadas integrações não funcionam corretamente.
* Os usuários identificam falhas que deveriam ter sido detectadas antes da implantação.

A empresa investiu tempo, dinheiro e recursos humanos no desenvolvimento, mas não conseguiu assegurar que o produto estivesse suficientemente preparado para utilização em produção.

O que aconteceu?
Uma das possíveis explicações está na ausência de um gerenciamento adequado das atividades de teste e qualidade.

Talvez os testes tenham começado tarde demais. Talvez a equipe fosse insuficiente. Talvez não existisse um planejamento estruturado, uma estratégia de priorização ou um acompanhamento efetivo dos resultados.

Também é possível que os testes tenham sido executados, mas sem critérios claros para determinar se o produto estava realmente pronto para ser disponibilizado.

Esse cenário demonstra uma questão fundamental: realizar testes de software não significa, necessariamente, gerenciar adequadamente um projeto de teste.

Testar envolve executar atividades técnicas destinadas a avaliar um produto. Gerenciar envolve organizar essas atividades, estabelecer objetivos, dimensionar recursos, administrar riscos, acompanhar resultados e tomar decisões.

Em projetos de software, essas duas dimensões precisam trabalhar de maneira integrada.

O gerenciamento de projetos de teste busca assegurar que as atividades de verificação e validação sejam planejadas e conduzidas de forma estruturada, considerando as características do produto, os objetivos organizacionais e as restrições existentes.

Isso significa que a qualidade não deve ser tratada apenas como uma etapa realizada ao final do desenvolvimento. Ela precisa ser considerada durante todo o ciclo de vida do software.

#### Reflexão inicial

* *Um software pode ser entregue dentro do prazo e do orçamento, atendendo aos requisitos funcionais, mas apresentar problemas graves de qualidade. Quem deveria ter identificado esse risco? E como o gerenciamento de projetos poderia ter contribuído para evitar esse cenário?*

A pergunta não possui uma resposta restrita ao profissional responsável pelos testes. A qualidade é uma responsabilidade compartilhada, mas sua gestão exige organização, planejamento, acompanhamento e responsabilidades claramente definidas.

É nesse contexto que surge a importância do gerenciamento de projetos com ênfase em teste.

## 1.2. O que é gerenciamento de projetos?

Antes de compreender as particularidades dos projetos de teste, precisamos estabelecer alguns conceitos fundamentais.

Um projeto é um empreendimento temporário realizado para produzir um produto, serviço ou resultado único. Essa definição é amplamente utilizada pelo Project Management Institute (PMI) e ajuda a distinguir projetos de atividades operacionais contínuas.

A característica temporária não significa necessariamente que o projeto tenha curta duração. Significa que ele possui um início e um encerramento definidos, ainda que sua execução possa durar meses ou anos.

Da mesma forma, a característica de unicidade não significa que o resultado nunca tenha sido produzido anteriormente. Significa que existe um contexto, objetivo ou conjunto de condições que torna aquele empreendimento específico.

Por exemplo:
- Desenvolver um novo sistema de gestão é um projeto.
- Implantar uma nova plataforma de testes automatizados é um projeto.
- Migrar uma aplicação para uma nova infraestrutura tecnológica é um projeto.
- Estruturar uma nova estratégia de qualidade de software em uma organização pode ser um projeto.

Em contrapartida, atividades como executar testes de regressão diariamente, monitorar continuamente a qualidade de uma aplicação ou acompanhar indicadores operacionais podem fazer parte de uma rotina permanente.

O PMI apresenta o gerenciamento de projetos como um conjunto de práticas utilizadas para estruturar e conduzir empreendimentos em direção aos resultados pretendidos.

### 1.2.1. Projetos, programas e operações

É importante compreender que nem toda atividade relacionada à tecnologia constitui um projeto. As organizações desenvolvem diferentes tipos de trabalho, que podem ser classificados em projetos, programas e operações.

<table><thead><tr><th>Natureza</th><th>Característica</th><th>Exemplo em tecnologia</th></tr></thead><tbody><tr><td>Projeto</td><td>Empreendimento temporário com resultado específico.</td><td>Implantação de uma nova plataforma de automação de testes.</td></tr><tr><td>Programa</td><td>Conjunto de projetos e atividades coordenadas para alcançar benefícios estratégicos.</td><td>Programa corporativo de transformação digital e qualidade de software.</td></tr><tr><td>Operação</td><td>Atividade contínua que mantém produtos e serviços funcionando.</td><td>Execução recorrente de testes de regressão e monitoramento da qualidade.</td></tr></tbody></table>

Essa distinção é importante porque a forma de gerenciamento pode variar de acordo com a natureza do trabalho. Um projeto de implantação de uma ferramenta de automação, por exemplo, exige planejamento, cronograma, orçamento, equipe, riscos e critérios de encerramento.

Já a execução recorrente dos testes automatizados exige processos operacionais, monitoramento contínuo, manutenção e acompanhamento de indicadores. Embora sejam atividades diferentes, elas podem estar diretamente relacionadas.

### 1.2.2. As dimensões do gerenciamento de projetos

Gerenciar um projeto envolve muito mais do que acompanhar tarefas e verificar se os prazos estão sendo cumpridos.

O responsável pelo gerenciamento precisa considerar diferentes dimensões que influenciam os resultados.

As principais são:
**Escopo:** define o que será realizado e quais resultados deverão ser entregues.
**Prazo:** estabelece quando as atividades deverão ocorrer e quando os resultados são esperados.
**Custos:** considera os recursos financeiros necessários para realizar o trabalho.
**Recursos:** envolve pessoas, infraestrutura, ferramentas, ambientes e demais recursos necessários.
**Qualidade:** estabelece critérios e expectativas que devem ser atendidos pelo produto e pelos processos.
**Riscos:** identifica situações incertas que podem afetar positiva ou negativamente os objetivos.
**Comunicação:** garante que as informações relevantes cheguem às pessoas certas, no momento adequado.
**Stakeholders:** considera as pessoas e organizações que influenciam ou são influenciadas pelo projeto.

Essas dimensões não devem ser administradas isoladamente. Uma alteração no escopo pode aumentar o prazo, exigir mais recursos e modificar a exposição aos riscos. Da mesma forma, uma redução no orçamento pode comprometer a disponibilidade de ambientes e profissionais necessários aos testes.

No contexto de teste de software, essas relações tornam-se ainda mais evidentes. Imagine que, durante a execução dos testes, seja identificada a necessidade de validar uma nova integração com um sistema externo. Essa demanda pode exigir novos cenários, acesso a ambientes adicionais, especialistas de integração e ampliação do cronograma.

A decisão de incorporar essa atividade precisa considerar seus impactos sobre todo o projeto.

flow_chart: PMBOK 10 Areas of Knowledge

## 1.3. Projetos de software e suas particularidades

Projetos de software possuem características que os diferenciam de muitos outros tipos de empreendimento.

Embora compartilhem fundamentos gerais de gerenciamento de projetos, apresentam desafios relacionados à natureza intangível do produto, à complexidade tecnológica, à evolução dos requisitos e à dependência entre diferentes componentes.

Entre suas principais particularidades, destacam-se:

#### 1. Intangibilidade do produto

Diferentemente de um produto físico, o software não pode ser avaliado apenas por sua aparência ou características materiais. Seu funcionamento depende de componentes lógicos, dados, integrações, infraestrutura e condições específicas de execução.

#### 2. Complexidade e interdependência

Uma aplicação pode envolver diversos módulos, serviços, APIs, bancos de dados, dispositivos e sistemas externos. Uma alteração aparentemente simples pode produzir efeitos em diferentes partes do sistema.

#### 3. Mudanças frequentes

Requisitos podem ser modificados durante o desenvolvimento em razão de novas necessidades do negócio, alterações regulatórias, problemas identificados ou mudanças tecnológicas.

#### 4. Dependência de ambientes e infraestrutura

A execução de testes depende de ambientes adequados, dados de teste, configurações, acessos e integrações. A indisponibilidade de qualquer um desses elementos pode comprometer o cronograma.

#### 5. Dificuldade de prever todos os cenários

Mesmo aplicações aparentemente simples podem apresentar comportamentos inesperados quando submetidas a diferentes condições de utilização, volumes de dados e combinações de funcionalidades.

#### 6. Necessidade de evolução contínua

O software não termina necessariamente quando é implantado. Correções, atualizações, novas funcionalidades e mudanças na infraestrutura exigem acompanhamento permanente da qualidade.

Essas características tornam o gerenciamento dos projetos de software uma atividade que exige adaptação, comunicação constante e capacidade de resposta a mudanças.

Quando o foco está especificamente nos testes, esses desafios precisam ser considerados desde o planejamento inicial.

### 1.3.1. A qualidade como responsabilidade compartilhada

Um equívoco comum nas organizações é atribuir toda a responsabilidade pela qualidade aos profissionais de teste. Essa interpretação reduz a qualidade a uma atividade de inspeção realizada depois que o desenvolvimento termina.

Na realidade, a qualidade depende de decisões tomadas durante todo o ciclo de vida do software. Analistas de negócio contribuem para a clareza dos requisitos. Desenvolvedores devem considerar padrões de implementação e boas práticas. Arquitetos precisam avaliar aspectos estruturais e tecnológicos. Profissionais de teste identificam riscos e verificam o comportamento do produto. Gestores precisam assegurar condições adequadas para que essas atividades sejam realizadas.

O profissional de teste possui uma responsabilidade importante na avaliação da qualidade, mas não é o único responsável por construir-la.

Uma equipe de desenvolvimento que trabalha de maneira integrada com QA tende a identificar problemas mais cedo, compartilhar informações e reduzir retrabalho.

#### Exemplo prático: qualidade desde o início

Uma equipe está desenvolvendo um módulo de pagamentos.
* O analista de negócio identifica regras financeiras e critérios de aceitação.
* O arquiteto define a integração com o sistema bancário.
* O desenvolvedor implementa as funcionalidades e realiza testes unitários.
* O profissional de QA analisa cenários, riscos e condições de teste.
* O gerente coordena dependências, recursos, prazos e prioridades.

A qualidade é construída por meio da contribuição de todos, enquanto as atividades de teste fornecem evidências importantes para avaliar se o produto atende às expectativas.

## 1.4. O que caracteriza um projeto de teste de software?

Um projeto de teste de software é um empreendimento organizado para planejar, estruturar, executar e avaliar atividades de teste relacionadas a um produto, sistema, serviço ou conjunto de funcionalidades.

Seu objetivo é produzir evidências que permitam avaliar se o software atende aos requisitos estabelecidos e apresenta condições adequadas de qualidade para o uso pretendido.

É importante observar que um projeto de teste não se resume à execução de casos de teste. Ele envolve um conjunto de atividades gerenciais e técnicas que precisam ser coordenadas para alcançar os resultados esperados.

Entre suas principais características, podemos destacar:
* **Objetivos definidos:** estabelecer o que precisa ser avaliado e quais resultados são esperados.
* **Escopo delimitado:** identificar quais funcionalidades, componentes, integrações e características serão testados.
* **Prazo e recursos:** determinar o tempo disponível, a equipe necessária, as ferramentas e a infraestrutura.
* **Entregáveis:** estabelecer quais produtos de trabalho deverão ser produzidos, como planos de teste, registros de execução e relatórios.
* **Riscos identificados:** reconhecer situações que podem comprometer a qualidade, o prazo ou a execução dos testes.
* **Critérios de conclusão:** definir as condições necessárias para considerar as atividades de teste concluídas.
* **Responsabilidades estabelecidas:** determinar quem planeja, executa, acompanha, aprova e comunica os resultados.

Observe que essas características são semelhantes às encontradas em outros projetos. A particularidade está na natureza do trabalho e nos resultados que se pretende alcançar.

### 1.4.1. O que precisa ser gerenciado em um projeto de teste?

Para compreender melhor essa particularidade, vamos imaginar um projeto de teste para uma aplicação financeira.

O sistema possui funcionalidades de cadastro de clientes, transferências, pagamentos, consultas de saldo e emissão de extratos.

A equipe precisa verificar não apenas se cada funcionalidade funciona isoladamente, mas também se as operações estão integradas, se os dados são consistentes e se o sistema suporta o volume esperado de utilização.

O gerenciamento precisará considerar diferentes frentes de trabalho.

<table><thead><tr><th>Dimensão</th><th>Questão gerencial</th></tr></thead><tbody><tr><td>Escopo</td><td>Quais funcionalidades e características serão testadas?</td></tr><tr><td>Estratégia</td><td>Quais abordagens e níveis de teste serão utilizados?</td></tr><tr><td>Equipe</td><td>Quais competências profissionais serão necessárias?</td></tr><tr><td>Infraestrutura</td><td>Quais ambientes, ferramentas e dados serão disponibilizados?</td></tr><tr><td>Cronograma</td><td>Quando cada atividade deverá acontecer?</td></tr><tr><td>Riscos</td><td>Quais falhas podem representar maior impacto para o negócio?</td></tr><tr><td>Comunicação</td><td>Como os resultados e problemas serão comunicados?</td></tr><tr><td>Controle</td><td>Como será avaliado o progresso e a conclusão dos testes?</td></tr></tbody></table>

Perceba que a gestão precisa integrar atividades que, embora relacionadas, podem ser executadas por profissionais diferentes e depender de áreas distintas da organização.

Um especialista em segurança pode precisar de acesso a um ambiente específico. Um profissional responsável por testes de API pode depender da disponibilização de serviços por outra equipe. A execução dos testes de performance pode exigir infraestrutura adicional.

Sem coordenação, essas dependências podem provocar atrasos, retrabalho e dificuldades para avaliar o progresso real do projeto.

### 1.4.2. Projeto de teste não é sinônimo de plano de teste

Outro ponto importante é diferenciar o projeto de teste do plano de teste. O projeto de teste representa o empreendimento como um todo, incluindo sua organização, objetivos, recursos, cronograma, riscos, execução, monitoramento e encerramento.

O plano de teste é um artefato de planejamento que documenta aspectos como objetivos, escopo, abordagem, recursos, cronograma, critérios e responsabilidades das atividades de teste.

Portanto, o plano de teste é um dos instrumentos utilizados no gerenciamento, mas não substitui a gestão do projeto.

Um projeto pode possuir diferentes planos de teste, dependendo dos níveis, tipos, produtos ou ciclos de entrega envolvidos.

Por exemplo, um sistema pode possuir planos específicos para testes de integração, testes de sistema, testes de segurança e testes de aceitação.

O ISTQB aborda justamente a necessidade de planejar, monitorar, controlar e concluir as atividades de teste, considerando o contexto e os objetivos do projeto.

## 1.5. Projetos de teste e atividades contínuas de QA

Uma distinção fundamental para o profissional que pretende atuar na gestão de qualidade é compreender que nem todo trabalho de teste está organizado como um projeto independente.

Em algumas organizações, os testes são conduzidos como parte de projetos de desenvolvimento de software. Em outras, existem equipes permanentes de QA que atendem diferentes produtos, sistemas e demandas.

Também existem organizações que mantêm estruturas de qualidade responsáveis por estabelecer políticas, processos, padrões e indicadores corporativos. Essas diferentes configurações exigem formas de gerenciamento adequadas ao contexto.

flow_chart

### 1.5.1. Quando o teste é um projeto?

Considere uma empresa que pretende implantar uma nova plataforma de automação de testes. Essa iniciativa possui um objetivo específico, prazo, orçamento, equipe responsável e entregáveis definidos.

Será necessário avaliar ferramentas, adquirir licenças, preparar ambientes, desenvolver scripts, integrar a solução aos processos de desenvolvimento e capacitar profissionais.

Nesse caso, temos uma iniciativa com características claras de projeto.

Outros exemplos incluem:
* Implantação de uma nova estratégia corporativa de testes.
* Realização de testes de homologação para um grande sistema.
* Projeto de certificação de qualidade de uma aplicação.
* Migração de uma plataforma de testes para infraestrutura em nuvem.
* Estruturação de um laboratório de testes de software.

### 1.5.2. Quando o teste é uma atividade contínua?

Agora imagine uma empresa que possui uma plataforma de comércio eletrônico em funcionamento.

A cada atualização, novas funcionalidades são incorporadas, defeitos são corrigidos e testes de regressão são executados.

A equipe de QA acompanha diariamente as entregas, valida alterações e monitora indicadores de qualidade.

Nesse contexto, as atividades de teste fazem parte de uma operação contínua de manutenção e evolução do produto.

Não existe necessariamente um projeto independente para cada execução de teste.

### 1.5.3. Comparação entre os contextos

<table><thead><tr><th>Aspecto</th><th>Projeto de teste</th><th>Atividade contínua de QA</th></tr></thead><tbody><tr><td>Natureza</td><td>Temporária</td><td>Recorrente</td></tr><tr><td>Objetivo</td><td>Entregar um resultado específico</td><td>Manter e melhorar a qualidade continuamente</td></tr><tr><td>Planejamento</td><td>Estruturado para uma iniciativa</td><td>Contínuo e adaptativo</td></tr><tr><td>Recursos</td><td>Dimensionados para o projeto</td><td>Organizados para atender demandas recorrentes</td></tr><tr><td>Encerramento</td><td>Possui critérios de conclusão</td><td>Não possui encerramento definitivo enquanto a operação existir</td></tr><tr><td>Exemplo</td><td>Homologação de um novo ERP</td><td>Testes de regressão a cada atualização</td></tr></tbody></table>

Essa diferença não significa que atividades contínuas não precisem de gerenciamento. Pelo contrário: elas também exigem planejamento, organização, priorização, indicadores e acompanhamento. A distinção está na natureza do trabalho e na forma como seus objetivos são estruturados.

#### Para refletir

*Uma empresa executa testes automatizados diariamente em seu sistema de vendas. Entretanto, decide substituir a ferramenta utilizada por uma nova plataforma integrada ao pipeline de desenvolvimento.*

Temos duas situações diferentes:
- A execução diária dos testes representa uma atividade operacional contínua.
- A substituição e implantação da nova plataforma representa um projeto.

Um mesmo ambiente organizacional pode, portanto, combinar projetos e operações de teste.

## 1.6. O ciclo de vida de um projeto de teste

Todo projeto precisa de uma estrutura que permita organizar o trabalho desde sua concepção até a entrega dos resultados.

Essa estrutura é conhecida como ciclo de vida do projeto. No contexto de testes de software, o ciclo de vida ajuda a organizar as atividades gerenciais e técnicas, estabelecer pontos de controle e acompanhar a evolução da iniciativa. Uma maneira didática de compreender esse ciclo é divid-lo em quatro grandes fases:

### 1.6.1. Iniciação

A iniciação representa o momento em que a necessidade do projeto é reconhecida e sua finalidade começa a ser estruturada.

Nessa fase, procura-se compreender:
- Por que o projeto de teste é necessário?
- Qual produto ou sistema será avaliado?
- Quais problemas ou necessidades justificam a iniciativa?
- Quais resultados são esperados?
- Quem são os principais envolvidos?
- Quais são as principais restrições e premissas?

Imagine que uma organização esteja desenvolvendo um novo sistema de gestão hospitalar. A iniciativa de teste surge porque o sistema manipulará informações sensíveis, registros de pacientes, agendamentos e processos assistenciais.

Na iniciação, a organização identifica a necessidade de realizar uma avaliação estruturada do produto antes de disponibilizá-lo aos usuários. Nesse momento, o foco não está em definir todos os casos de teste, mas em compreender a necessidade, justificar a iniciativa e estabelecer suas diretrizes iniciais.

### 1.6.2. Planejamento

O planejamento transforma a intenção do projeto em uma organização estruturada do trabalho. É nessa fase que são definidos os objetivos, o escopo, as atividades, os recursos, os prazos, os riscos e os critérios de acompanhamento.

Entre as principais decisões estão:
* Quais funcionalidades serão testadas?
* Quais níveis e tipos de teste serão realizados?
* Quais profissionais participarão?
* Quais ferramentas e ambientes serão necessários?
* Qual será a duração estimada das atividades?
* Como serão tratados os riscos?
* Quais critérios determinarão a conclusão dos testes?

O planejamento também deve considerar dependências externas, como disponibilidade de ambientes, integração com outros sistemas e participação de usuários responsáveis pela homologação.

É importante compreender que planejamento não significa produzir um documento e nunca mais modificá-lo. Em projetos de software, mudanças são frequentes. Portanto, o planejamento precisa ser revisado quando surgirem novas informações, riscos ou necessidades.

### 1.6.3. Execução, monitoramento e controle

Na execução, as atividades planejadas começam a ser realizadas. Os profissionais preparam ambientes, configuram ferramentas, elaboram e executam testes, registram evidências e comunicam problemas identificados. Entretanto, executar não é suficiente.

É necessário acompanhar continuamente o progresso e verificar se os resultados estão de acordo com o planejamento.

O monitoramento e controle permitem identificar:
* Atividades atrasadas.
* Defeitos críticos.
* Problemas de infraestrutura.
* Insuficiência de recursos.
* Mudanças no escopo.
* Riscos que se materializaram.
* Necessidade de replanejamento.

Considere que o planejamento previa concluir os testes de integração em cinco dias, mas a equipe não conseguiu executar as atividades porque um sistema externo permaneceu indisponível.

O gerente precisa avaliar o impacto, comunicar os envolvidos, identificar alternativas e definir ações para reduzir os efeitos sobre o cronograma. É nessa fase que a gestão se torna especialmente dinâmica.

### 1.6.4. Encerramento

O encerramento representa a conclusão formal do projeto ou de uma etapa de teste. Não significa apenas interromper a execução dos testes. É necessário verificar se os objetivos foram alcançados, se os entregáveis foram produzidos e se as informações relevantes foram registradas.

Entre as atividades de encerramento, podemos destacar:
* Avaliação dos resultados alcançados.
* consolidação dos relatórios de teste.
* Registro das pendências e riscos residuais.
* Comunicação dos resultados aos stakeholders.
* Organização e arquivamento dos artefatos.
* Registro das lições aprendidas.
* Identificação de oportunidades de melhoria.

Um ponto importante: encerrar as atividades de teste não significa necessariamente declarar que o software está livre de defeitos. A decisão de liberar ou não um produto precisa considerar os critérios definidos, os resultados obtidos, os riscos conhecidos e as responsabilidades de aprovação. O encerramento do projeto de teste fornece informações para que os responsáveis tomem decisões conscientes.

flow_chart: Ciclo de Planejar, Executar e Controlar

O Monitoramento e Controle permite **retornar ao Planejamento**, mantendo o ciclo de planejar, executar e controlar **até que o projeto esteja finalizado**.

É importante observar que essas fases são uma representação didática. Elas não devem ser interpretadas como etapas rígidas e necessariamente sequenciais. Em ambientes ágeis e iterativos, por exemplo, o planejamento, a execução e o monitoramento podem acontecer repetidamente ao longo de diferentes ciclos de desenvolvimento.

O ISTQB destaca que as atividades de teste podem ocorrer de forma iterativa ou paralela, dependendo do modelo de ciclo de vida adotado. Além disso, a ISO/IEC/IEEE 29119-2:2021 apresenta processos de teste que podem ser utilizados em diferentes modelos de desenvolvimento e em diferentes níveis de gerenciamento.

## 1.7. Modelos de organização das equipes de teste

A maneira como uma organização estrutura suas equipes influencia diretamente a forma como os projetos de teste são gerenciados.

Não existe um único modelo que seja adequado para todas as empresas. A escolha depende de fatores como tamanho da organização, quantidade de produtos, complexidade dos sistemas, maturidade dos processos e disponibilidade de profissionais especializados.

Podemos identificar três modelos bastante comuns.

### 1.7.1. Equipe de teste centralizada

Nesse modelo, os profissionais de teste estão concentrados em uma área ou departamento específico. A equipe atende diferentes projetos e unidades de negócio, estabelecendo padrões, processos e práticas comuns.

Características:
- Padronização dos processos de teste.
- Centralização de ferramentas e práticas.
- Compartilhamento de especialistas.
- Maior facilidade para estabelecer indicadores corporativos.
- Possibilidade de gargalos quando muitos projetos dependem da mesma equipe.

Exemplo: uma empresa possui uma área corporativa de QA que atende projetos de desenvolvimento de diferentes departamentos.

### 1.7.2. Equipe de teste integrada ao projeto

Nesse modelo, os profissionais de teste trabalham diretamente com a equipe responsável pelo desenvolvimento de determinado produto ou sistema. A proximidade favorece a comunicação e permite que as atividades de qualidade sejam consideradas desde as etapas iniciais.

Características:
- Maior proximidade entre desenvolvimento e testes.
- Comunicação mais rápida.
- Participação antecipada nas discussões sobre requisitos.
- Maior alinhamento com as prioridades do produto.
- Necessidade de manter padrões e práticas consistentes entre diferentes equipes.

Exemplo: uma equipe responsável por desenvolver um aplicativo bancário possui profissionais de desenvolvimento, QA e produto trabalhando de maneira integrada.

### 1.7.3. Modelo híbrido

O modelo híbrido combina características das estruturas centralizadas e integradas. A organização mantém uma estrutura de governança ou excelência em qualidade, responsável por estabelecer diretrizes, padrões e indicadores, enquanto os profissionais atuam próximos das equipes de desenvolvimento.

Características:
- Padronização organizacional.
- Proximidade entre QA e desenvolvimento.
- Compartilhamento de conhecimentos.
- Especialistas podem atender diferentes equipes.
- Necessidade de coordenação entre a governança central e as equipes de produto.

Exemplo: uma empresa possui um núcleo corporativo de qualidade que define padrões e políticas, mas mantém profissionais de QA alocados nas equipes responsáveis por seus produtos.

flow_chart: Diagram showing three models: Equipe de Teste Centralizada, Equipe de Teste Integrada ao Projeto, and Modelo Híbrido

### 1.7.4. Comparação dos modelos

<table><thead><tr><th>Critério</th><th>Centralizado</th><th>Integrado</th><th>Híbrido</th></tr></thead><tbody><tr><td>Padronização</td><td>Alta</td><td>Depende das equipes</td><td>Alta</td></tr><tr><td>Proximidade com desenvolvimento</td><td>Menor</td><td>Alta</td><td>Alta</td></tr><tr><td>Compartilhamento de especialistas</td><td>Alto</td><td>Mais limitado</td><td>Alto</td></tr><tr><td>Autonomia das equipes</td><td>Menor</td><td>Maior</td><td>Intermediária</td></tr><tr><td>Governança corporativa</td><td>Facilitada</td><td>Exige coordenação</td><td>Facilitada</td></tr><tr><td>Principal desafio</td><td>Gargalos e distanciamento</td><td>Fragmentação de práticas</td><td>Equilíbrio entre autonomia e padronização</td></tr></tbody></table>

Não existe um modelo universalmente superior. Uma organização com poucos produtos e uma equipe pequena pode funcionar muito bem com uma estrutura integrada. Já uma empresa com dezenas de sistemas, equipes distribuídas e diferentes tecnologias pode se beneficiar de uma estrutura híbrida.

O importante é que o modelo escolhido permita organizar as responsabilidades, garantir comunicação eficiente e manter a qualidade dos processos.

## 1.8. Papéis e responsabilidades no gerenciamento de projetos de teste

O sucesso de um projeto de teste depende da participação coordenada de diferentes profissionais. Embora as nomenclaturas possam variar entre organizações, é importante compreender as principais responsabilidades envolvidas.

Também é necessário destacar que os papéis não são necessariamente cargos exclusivos. Em equipes pequenas, uma mesma pessoa pode acumular diferentes responsabilidades.

### 1.8.1. Gerente de projetos (Project Manager)

O gerente de projetos é responsável por coordenar o empreendimento de forma integrada. Sua atuação envolve planejamento, organização, acompanhamento e controle dos diferentes aspectos do projeto.

No contexto de teste de software, pode ser responsável por:
- Coordenar o planejamento geral do projeto.
- Acompanhar cronograma, orçamento e recursos.
- Gerenciar dependências entre equipes.
- Facilitar a comunicação com stakeholders.
- Acompanhar riscos e impedimentos.
- Apoiar decisões relacionadas ao escopo e às prioridades.
- Garantir alinhamento entre os objetivos do projeto e os resultados esperados.

O gerente de projetos não precisa ser o especialista técnico responsável por todas as atividades de teste. Seu papel principal é garantir que o trabalho seja conduzido de forma coordenada.

### 1.8.2. Gerente de testes (Test Manager)

O gerente de testes possui foco específico na gestão das atividades de teste. Sua responsabilidade está relacionada à definição da abordagem de teste, organização da equipe, planejamento das atividades, acompanhamento dos resultados e avaliação da qualidade do processo.

Entre suas atribuições estão:
* Definir ou coordenar a estratégia de teste.
* Planejar as atividades de teste.
* Estimar esforço e recursos necessários.
* Acompanhar o progresso dos testes.
* Avaliar riscos relacionados ao produto.
* Monitorar métricas e indicadores.
* Coordenar a gestão de defeitos.
* Comunicar resultados e limitações.
* Apoiar decisões sobre a conclusão das atividades de teste.

O ISTQB reconhece a gestão de testes como uma competência própria, envolvendo planejamento, monitoramento, controle, conclusão, gestão da equipe e relacionamento com stakeholders.

### 1.8.3. Líder de QA (QA Lead)

O QA Lead atua na coordenação das atividades de qualidade no nível operacional ou de uma equipe. Dependendo da organização, pode assumir responsabilidades semelhantes às de um gerente de testes, especialmente em equipes menores.

Entre suas atividades, destacam-se:
* Distribuição e acompanhamento das atividades.
* Orientação técnica dos profissionais.
* Organização das rotinas de qualidade.
* Apoio à definição de critérios e padrões.
* Identificação de impedimentos.
* Acompanhamento da execução.
* Comunicação com desenvolvimento e produto.

Enquanto o gerente de testes pode ter uma atuação mais abrangente e estratégica, o QA Lead frequentemente possui maior proximidade com a execução cotidiana. Essa distinção, entretanto, não é universal e depende da estrutura organizacional.

### 1.8.4. Engenheiro ou analista de testes

O profissional de teste é responsável por atividades técnicas relacionadas à avaliação do software.

Sua atuação pode incluir:
* Análise de requisitos.
* Identificação de condições de teste.
* Elaboração de cenários e casos de teste.
* Preparação de dados.
* Execução de testes.
* Registro de evidências.
* Identificação e documentação de defeitos.
* Retestes e testes de regressão.

Dependendo de sua especialização, pode atuar com testes funcionais, unitários, integração, API, performance, segurança, automação ou outras modalidades.

### 1.8.5. Desenvolvedor de software

O desenvolvedor também possui participação importante no processo de qualidade.

Entre suas responsabilidades estão:
* Implementar funcionalidades.
* Realizar testes unitários.
* Corrigir defeitos.
* Apoiar a análise de problemas identificados.
* Colaborar na preparação de ambientes e integrações.
* Contribuir para a prevenção de falhas.

A relação entre desenvolvimento e testes precisa ser colaborativa. O objetivo não é criar uma disputa entre quem desenvolve e quem testa, mas estabelecer condições para produzir software confiável.

### 1.8.6. Product Owner e stakeholders

Em ambientes ágeis, o Product Owner possui papel importante na definição e priorização das necessidades do produto.

Sua contribuição para o gerenciamento dos testes pode envolver:
* Esclarecimento de requisitos.
* Definição de prioridades.
* Participação na validação de critérios de aceitação.
* Apoio à avaliação dos resultados.
* Alinhamento das entregas com as necessidades do negócio.

Além dele, existem outros stakeholders relevantes, como gestores de negócio, usuários, clientes, responsáveis pela infraestrutura, equipes de segurança e fornecedores.

Esses participantes podem influenciar diretamente o planejamento e a execução dos testes.

### 1.8.7. Matriz de responsabilidades

A tabela a seguir apresenta uma visão simplificada das responsabilidades mais comuns.

<table><thead><tr><th>Atividade</th><th>Gerente de projetos</th><th>Gerente de testes</th><th>QA Lead</th><th>Testador</th></tr></thead><tbody><tr><td>Planejamento geral</td><td>Responsável</td><td>Participa</td><td>Apoia</td><td>Contribui</td></tr><tr><td>Estratégia de teste</td><td>Apoia</td><td>Responsável</td><td>Participa</td><td>Contribui</td></tr><tr><td>Estimativa das atividades de teste</td><td>Acompanha</td><td>Responsável</td><td>Participa</td><td>Contribui</td></tr><tr><td>Distribuição das atividades</td><td>Acompanha</td><td>Coordena</td><td>Executa</td><td>Participa</td></tr><tr><td>Execução dos testes</td><td>Acompanha</td><td>Monitora</td><td>Coordena</td><td>Executa</td></tr><tr><td>Gestão de riscos</td><td>Coordena riscos gerais</td><td>Coordena riscos de teste</td><td>Identifica e acompanha</td><td>Identifica e comunica</td></tr><tr><td>Relatórios gerenciais</td><td>Consolida</td><td>Consolida resultados de</td><td>Fornece informações</td><td>Registra evidências</td></tr><tr><td>Encerramento</td><td>Coordena</td><td>Avalia resultados de teste</td><td>Apoia</td><td>Contribui</td></tr></tbody></table>

Essa matriz é ilustrativa, não uma definição obrigatória de cargos. Em algumas organizações, o gerente de projetos também acumula a função de gerente de testes. Em outras, existe uma estrutura de QA independente. O importante é que as responsabilidades estejam claramente estabelecidas.

## 1.9. Integração entre desenvolvimento, testes e qualidade

Uma das mudanças mais importantes na gestão de projetos de software é a compreensão de que testes não devem ser considerados apenas uma etapa posterior ao desenvolvimento.

Durante muito tempo, muitas organizações adotaram modelos nos quais a equipe de desenvolvimento concluía o produto e, somente depois, encaminhava o sistema para a equipe de testes.

Essa organização pode criar dificuldades quando os problemas são identificados tardiamente. Quanto mais distante a atividade de teste estiver das decisões de desenvolvimento, maior poderá ser o esforço necessário para compreender, corrigir e validar problemas.

Por isso, uma gestão moderna procura integrar qualidade e testes ao longo do ciclo de vida do software.

### 1.9.1. Testes desde as etapas iniciais

Considere novamente o desenvolvimento de um sistema financeiro. Na etapa de levantamento dos requisitos, a equipe pode identificar regras de negócio que precisam ser verificadas posteriormente.

Durante a definição da arquitetura, podem ser discutidos requisitos relacionados à segurança, desempenho e integração.

Na implementação, os desenvolvedores podem realizar testes unitários e utilizar ferramentas de análise estática. Durante a integração, podem ser executados testes entre diferentes componentes.

Na validação do sistema, os profissionais de QA podem avaliar os fluxos de negócio e os requisitos não funcionais. Antes da implantação, os responsáveis podem consolidar os resultados e verificar se os critérios de liberação foram atendidos.

Observe que as atividades de qualidade estão presentes em diferentes momentos, e não apenas ao final do desenvolvimento.

### 1.9.2. Integração com diferentes modelos de desenvolvimento

A forma de organizar as atividades de teste depende do modelo de desenvolvimento utilizado. Em modelos sequenciais, determinadas atividades podem ser organizadas em fases mais definidas, com pontos formais de transição e aprovação.

Em modelos iterativos e incrementais, os testes podem acompanhar ciclos sucessivos de desenvolvimento e validação.

Em ambientes ágeis, as atividades de teste precisam estar integradas ao fluxo de trabalho das equipes, acompanhando as entregas e prioridades do produto.

Em ambientes DevOps, a automação e a integração contínua permitem incorporar verificações de qualidade aos pipelines de desenvolvimento e entrega.

É importante destacar que DevOps não elimina a necessidade de gerenciamento. Ao contrário, exige maior atenção à integração entre pessoas, processos, ferramentas, infraestrutura e responsabilidades.

### 1.9.3. O papel do gerenciamento nessa integração

Integrar desenvolvimento e testes exige mais do que boa vontade dos profissionais. É necessário estabelecer mecanismos de coordenação.

Entre eles, podemos destacar:
* Planejamento conjunto das atividades.
* Definição compartilhada de critérios de aceitação.
* Disponibilidade antecipada de ambientes.
* Comunicação sobre mudanças nos requisitos.
* Integração das ferramentas de desenvolvimento e teste.
* Acompanhamento dos defeitos.
* Monitoramento dos indicadores de qualidade.
* Definição de critérios para liberação de versões.

A ISO/IEC/IEEE 29119 apresenta uma referência importante para essa integração, pois contempla processos de teste aplicáveis a diferentes modelos de ciclo de vida, abrangendo aspectos organizacionais, gerenciais e de execução.

## 1.10. Desafios contemporâneos do gerenciamento de projetos de teste

O ambiente de desenvolvimento de software está em constante transformação. Novas tecnologias, arquiteturas distribuídas, automação e inteligência artificial modificam a maneira como os produtos são construídos e avaliados.

Consequentemente, o gerenciamento de projetos de teste também precisa evoluir. Alguns desafios merecem atenção especial.

### 1.10.1. Complexidade tecnológica

Aplicações modernas podem envolver microserviços, APIs, serviços em nuvem, dispositivos móveis, bancos de dados distribuídos e sistemas de terceiros. Essa diversidade aumenta as dependências e exige planejamento cuidadoso das atividades de teste.

O gerente precisa considerar não apenas a funcionalidade individual, mas também as interações entre componentes.

### 1.10.2. Pressão por entregas rápidas

As organizações buscam disponibilizar novas funcionalidades com maior frequência. Essa pressão pode reduzir o tempo disponível para testes, especialmente quando a qualidade não está incorporada ao processo de desenvolvimento.

O desafio gerencial consiste em equilibrar velocidade e confiabilidade. Reduzir o tempo de teste sem considerar os riscos pode gerar custos muito maiores posteriormente.

### 1.10.3. Automação e testes contínuos

A automação permite executar verificações repetitivas com maior frequência e velocidade. Entretanto, sua implantação exige investimentos, competências técnicas, manutenção de scripts, infraestrutura e integração com ferramentas existentes.

Portanto, automatizar testes também pode representar um projeto que precisa ser planejado e gerenciado.

O desafio não é simplesmente automatizar o maior número possível de testes, mas selecionar adequadamente aquilo que oferece valor para a organização.

### 1.10.4. Distribuição das equipes

Equipes podem trabalhar remotamente, em diferentes cidades ou países, utilizando ferramentas e plataformas distintas.

Essa configuração exige processos de comunicação bem definidos, transparência sobre as atividades e mecanismos de acompanhamento que não dependam exclusivamente de reuniões presenciais.

### 1.10.5. Inteligência artificial aplicada aos testes

A inteligência artificial vem ampliando as possibilidades de apoio às atividades de qualidade de software.

Algumas aplicações incluem:
* Geração de casos de teste.
* Análise de requisitos.
* Identificação de padrões em defeitos.
* Apoio à manutenção de testes automatizados.
* Priorização de testes de regressão.
* Análise de resultados e identificação de anomalias.

Entretanto, a utilização dessas tecnologias também exige avaliação de confiabilidade, segurança, privacidade, custos e supervisão humana.

Do ponto de vista gerencial, a incorporação de IA precisa ser tratada como uma decisão que envolve benefícios esperados, riscos, competências e impactos sobre os processos existentes.

### 1.10.6. Governança e rastreabilidade

Em setores como financeiro, saúde e administração pública, pode existir uma necessidade elevada de demonstrar como os requisitos foram validados, quais testes foram executados, quais problemas foram identificados e quem aprovou determinada versão.

A gestão precisa assegurar que as evidências estejam organizadas e disponíveis para consulta. Isso reforça a importância de processos de configuração, controle de mudanças, documentação e rastreabilidade.

## 1.11. Síntese do capítulo

O gerenciamento de projetos de teste é uma atividade fundamental para garantir que as iniciativas de avaliação da qualidade de software sejam conduzidas de maneira organizada, planejada e alinhada aos objetivos da organização.

Ao longo deste capítulo, compreendemos que:
* Projetos são empreendimentos temporários que buscam produzir resultados específicos.
* Projetos de software possuem características que aumentam a complexidade do gerenciamento.
* Projetos de teste precisam de objetivos, escopo, recursos, prazos, responsabilidades e critérios de conclusão.
* O plano de teste é um artefato de planejamento e não substitui o gerenciamento do projeto.
* Atividades contínuas de QA possuem características diferentes das iniciativas organizadas como projetos.
* O ciclo de vida do projeto permite organizar o trabalho desde a iniciação até o encerramento.
* As equipes de teste podem ser organizadas em estruturas centralizadas, integradas ou híbridas.
* O gerenciamento depende da colaboração entre diferentes profissionais e stakeholders.
* A qualidade precisa ser considerada durante todo o ciclo de vida do software.
* Novas tecnologias e modelos de desenvolvimento ampliam os desafios da gestão de testes.

A principal mensagem deste capítulo é que a qualidade de software não depende apenas da capacidade técnica de identificar defeitos, mas também da capacidade organizacional de planejar, coordenar e acompanhar as atividades que permitem avaliar o produto.

Um projeto de teste bem gerenciado não garante que todos os defeitos serão encontrados. Entretanto, aumenta a capacidade da organização de identificar riscos, utilizar adequadamente seus recursos e tomar decisões fundamentadas sobre a qualidade do software.

## 1.11. Estudo de caso: Projeto Alfa — Gerenciamento de testes em um novo ERP

Ao longo deste e-book, utilizaremos um cenário fictício para demonstrar como os conceitos de gerenciamento podem ser aplicados à realidade de uma organização. O objetivo é permitir que o aluno acompanhe a evolução de uma iniciativa de teste, compreendendo as decisões necessárias em cada etapa.

#### Projeto Alfa

Implantação de uma estratégia de testes para um novo ERP

screenshot: Click Reis ERP Dashboard interface

#### Contexto organizacional

Uma empresa de tecnologia está desenvolvendo um novo sistema ERP destinado a empresas de médio porte.

A solução contemplará módulos de:

* Financeiro.
* Compras.
* Vendas.
* Estoque.
* Gestão de clientes.
* Relatórios gerenciais.

O sistema será disponibilizado para diferentes clientes e precisará suportar integrações com instituições financeiras, serviços externos e sistemas de gestão.

Desafio

A organização precisa estruturar um projeto de teste que permita avaliar o funcionamento do sistema antes de sua implantação em produção.

### 1.11.1. Identificação dos desafios

Durante a reunião inicial, os responsáveis pelo projeto identificaram algumas dificuldades:
1. O cronograma de desenvolvimento já está definido, mas não existe um planejamento específico para os testes.
2. A equipe de QA possui poucos profissionais disponíveis.
3. Os ambientes de homologação ainda não estão preparados.
4. Existem dependências de sistemas externos.
5. O prazo para disponibilização do ERP é limitado.
6. A organização ainda não definiu indicadores para acompanhar os resultados dos testes.

Essas situações demonstram que o desafio não está apenas em executar testes, mas em organizar as condições necessárias para que eles aconteçam.

### 1.11.2. Organização inicial do projeto

A primeira decisão da gestão é estruturar a iniciativa.

Para isso, será necessário:

<table><thead><tr><th>Dimensão</th><th>Decisão gerencial</th></tr></thead><tbody><tr><td>Objetivo</td><td>Avaliar a qualidade do ERP antes da implantação.</td></tr><tr><td>Escopo</td><td>Definir módulos, funcionalidades e características a serem testados.</td></tr><tr><td>Equipe</td><td>Identificar profissionais e competências necessárias.</td></tr><tr><td>Infraestrutura</td><td>Preparar ambientes, dados e ferramentas.</td></tr><tr><td>Cronograma</td><td>Estabelecer períodos e dependências das atividades.</td></tr><tr><td>Riscos</td><td>Identificar ameaças à execução e à qualidade do produto.</td></tr><tr><td>Comunicação</td><td>Definir como os resultados serão apresentados aos envolvidos.</td></tr><tr><td>Critérios de conclusão</td><td>Estabelecer condições para finalizar os testes e subsidiar a decisão de liberação.</td></tr></tbody></table>

Observe que essas decisões não envolvem ainda a elaboração detalhada dos casos de teste. Elas representam a organização gerencial necessária para conduzir o trabalho.

### 1.11.3. Definição das responsabilidades

A empresa decide organizar uma estrutura com:
* Um gerente de projetos responsável pela coordenação geral.
* Um gerente de testes responsável pelo planejamento e acompanhamento das atividades de teste.
* Um QA Lead responsável pela coordenação operacional.
* Profissionais especializados em testes funcionais, API e performance.
* Desenvolvedores responsáveis pelo apoio técnico e correção dos defeitos.
* Representantes do negócio responsáveis pela homologação.

Essa estrutura permite distribuir responsabilidades e estabelecer canais de comunicação.

### 1.11.4. Primeiras decisões gerenciais

Durante o planejamento, a equipe identifica que os testes de integração dependem de serviços externos que ainda não estão disponíveis.

Em vez de simplesmente aguardar, o gerente de testes registra a dependência, avalia seu impacto e discute alternativas com as áreas responsáveis.

Também é identificado que o módulo financeiro apresenta maior criticidade para o negócio. Diante disso, a equipe decide priorizar as atividades relacionadas a pagamentos, transferências e conciliação financeira.

Essas decisões demonstram dois aspectos importantes do gerenciamento:
* A capacidade de identificar e administrar dependências.
* A utilização de critérios de risco e impacto para orientar prioridades.

### 1.11.5. O que aprendemos com o Projeto Alfa?

O caso demonstra que o gerenciamento de um projeto de teste envolve diferentes dimensões e não pode ser reduzido à execução técnica das atividades.

É necessário compreender o contexto, organizar pessoas, estabelecer prioridades, administrar recursos, identificar riscos e acompanhar resultados.

Nos próximos capítulos, aprofundaremos essas dimensões, utilizando o Projeto Alfa para demonstrar a construção de um planejamento, a elaboração de estimativas, a definição de indicadores e o gerenciamento de riscos.
