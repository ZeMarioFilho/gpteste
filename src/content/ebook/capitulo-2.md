---
slug: capitulo-2
number: 2
title: "Capítulo 2 - Planejamento e Estruturação de Projetos de Teste"
sample: false
---

# 2. Planejamento e Estruturação de Projetos de Teste

_Transformando objetivos de qualidade em escopo, atividades e entregáveis._

## 2.1. Introdução: do problema ao planejamento do projeto de teste

No capítulo anterior, compreendemos que gerenciar projetos de teste envolve muito mais do que organizar profissionais para executar casos de teste. É necessário estabelecer objetivos, definir responsabilidades, administrar recursos, acompanhar resultados e tomar decisões que contribuam para a qualidade do software.

Também conhecemos o Projeto Alfa, uma iniciativa fictícia de uma empresa de tecnologia que está desenvolvendo um novo sistema ERP destinado a empresas de médio porte.

O sistema contemplará módulos financeiro, compras, vendas, estoque, gestão de clientes e relatórios gerenciais. Além disso, precisará estabelecer integrações com instituições financeiras, serviços externos e outros sistemas de gestão.

Durante a organização inicial do projeto, foram identificados alguns desafios:

- O cronograma de desenvolvimento já está definido, mas não existe um planejamento específico para os testes.
- A equipe de QA possui poucos profissionais disponíveis.
- Os ambientes de homologação ainda não estão preparados.
- Existem dependências de sistemas externos.
- O prazo para disponibilização do ERP é limitado.
- A organização ainda não definiu indicadores para acompanhar os resultados dos testes.

Essas condições demonstram que a empresa precisa estruturar adequadamente o projeto de teste antes de iniciar sua execução.

Imagine que o gerente de testes receba uma orientação simples: “Precisamos testar o ERP antes de disponibilizá-lo aos clientes”.

Embora a necessidade seja clara, essa orientação ainda não representa um planejamento. Ela não informa quais funcionalidades serão avaliadas, quais tipos de teste serão realizados, quais resultados deverão ser produzidos ou quais atividades precisarão ser executadas. Sem essas definições, diferentes profissionais podem interpretar o trabalho de maneiras distintas.

Uma equipe pode concentrar seus esforços nos testes funcionais, enquanto outra considera indispensável avaliar também segurança, desempenho e integração. Da mesma forma, determinadas atividades podem ser esquecidas, duplicadas ou iniciadas sem que suas dependências estejam resolvidas. É nesse contexto que o planejamento assume um papel fundamental.

Planejar um projeto de teste significa transformar uma necessidade em um conjunto organizado de objetivos, limites, atividades, responsabilidades e resultados esperados. É estabelecer uma referência para orientar o trabalho e permitir que seu andamento seja acompanhado.

O planejamento não elimina as incertezas nem impede mudanças. Entretanto, permite que a organização compreenda melhor o que precisa ser realizado, identifique antecipadamente as condições necessárias e tome decisões mais fundamentadas.

Neste capítulo, vamos estudar como estruturar um projeto de teste a partir da definição de objetivos, escopo, requisitos, premissas, restrições, dependências e entregáveis. Em seguida, conheceremos a Estrutura Analítica do Projeto (EAP), instrumento utilizado para decompor o trabalho em partes menores e mais gerenciáveis.

Ao longo do capítulo, continuaremos utilizando o Projeto Alfa para demonstrar como essas decisões podem ser aplicadas à realidade de uma iniciativa de teste de software.
Reflexão inicial

Uma organização solicita que uma equipe realize os testes de um novo sistema, mas não define quais funcionalidades deverão ser avaliadas, quais resultados espera receber ou quais atividades estarão sob responsabilidade da equipe.

É possível executar um projeto de teste nessas condições? Quais problemas poderão surgir durante sua realização?

## 2.2. A importância do planejamento em projetos de teste

O planejamento é uma das atividades fundamentais do gerenciamento de projetos. Ele permite organizar o trabalho necessário para alcançar os objetivos estabelecidos, considerando o contexto da organização, as características do produto e as condições disponíveis.

No contexto de teste de software, planejar significa compreender o que precisa ser avaliado, estabelecer os limites da iniciativa, identificar os resultados esperados e organizar as atividades necessárias para produzir evidências sobre a qualidade do produto.

O planejamento também contribui para alinhar as expectativas dos diferentes envolvidos. Gestores, desenvolvedores, profissionais de QA, representantes do negócio e usuários precisam compreender o que será realizado e quais resultados poderão ser apresentados.

Quando esse alinhamento não acontece, surgem situações como:

- Expectativas diferentes sobre a abrangência dos testes.
- Funcionalidades importantes não incluídas na avaliação.
- Atividades executadas sem relação clara com os objetivos.
- Dificuldades para identificar responsabilidades.
- Entregáveis não definidos ou produzidos de maneira inconsistente.
- Divergências sobre o que significa concluir os testes.
- Necessidade de retrabalho em razão de decisões tomadas tardiamente.

Um projeto de teste bem estruturado reduz essas dificuldades porque estabelece uma referência comum para os participantes.

### 2.2.1. Planejar antes de executar

Uma situação bastante comum em projetos de software é iniciar a execução dos testes assim que uma funcionalidade fica disponível.

Embora essa iniciativa possa parecer produtiva, começar a testar sem compreender o contexto e os objetivos pode provocar desperdício de esforço.

Imagine que o Projeto Alfa disponibilize inicialmente o módulo de vendas. A equipe começa a executar testes funcionais, mas não sabe se também deverá avaliar a integração com o estoque, a comunicação com o módulo financeiro ou o comportamento da aplicação em situações de grande volume de utilização.

Nesse cenário, os profissionais podem executar diversos testes sem que exista uma visão completa do trabalho necessário.

O planejamento procura responder a perguntas fundamentais:

- Por que testar? Qual necessidade justifica a iniciativa?
- O que testar? Quais produtos, módulos, funcionalidades e características serão avaliados?
- Como testar? Quais abordagens, níveis e tipos de teste serão utilizados?
- Quais resultados produzir? Quais entregáveis deverão ser apresentados?
- Quem participa? Quais profissionais e stakeholders estarão envolvidos?
- Quais condições são necessárias? Quais ambientes, ferramentas, dados e acessos deverão estar disponíveis?

As respostas ajudam a transformar uma solicitação genérica em uma iniciativa estruturada.

### 2.2.2. Planejamento como processo contínuo

É importante compreender que o planejamento não acontece apenas no início do projeto. Em projetos de software, requisitos podem mudar, novas funcionalidades podem ser incorporadas, integrações podem apresentar dificuldades e riscos podem se materializar. Essas situações podem exigir revisões no escopo e na organização do trabalho.

Por isso, o planejamento deve ser tratado como um processo contínuo, que pode ser atualizado à medida que novas informações são obtidas.

O ISTQB, em seu syllabus Certified Tester Advanced Level – Test Management, destaca que o planejamento de testes envolve a definição de objetivos, abordagem, escopo, recursos, cronograma, entregáveis e participantes. O documento também caracteriza o planejamento como uma atividade que pode ser iniciada antecipadamente e revisada durante a evolução do projeto.

Isso significa que o plano inicial representa uma referência, e não uma previsão imutável de tudo o que acontecerá.

#### Exemplo prático: alteração no Projeto Alfa

Durante o planejamento, a empresa define que o projeto contemplará testes funcionais, de integração e de performance.

Posteriormente, uma avaliação de segurança identifica a necessidade de incluir testes específicos para verificar vulnerabilidades relacionadas ao tratamento de informações financeiras.

Essa nova necessidade pode exigir uma revisão do escopo, a participação de um especialista, a preparação de um ambiente específico e a atualização dos entregáveis.

A mudança precisa ser analisada e incorporada de maneira controlada, considerando seus impactos sobre o projeto.

### 2.2.3. Relação entre planejamento e gerenciamento de testes

O planejamento do projeto de teste está relacionado a diferentes atividades gerenciais.

<table><thead><tr><th>Dimensão</th><th>Contribuição para o planejamento</th></tr></thead><tbody><tr><td>Objetivos</td><td>Estabelecem os resultados que o projeto pretende alcançar.</td></tr><tr><td>Escopo</td><td>Delimita o trabalho que será realizado.</td></tr><tr><td>Requisitos</td><td>Orientam o que precisa ser verificado e quais condições devem ser atendidas.</td></tr><tr><td>Entregáveis</td><td>Identificam os resultados e produtos de trabalho esperados.</td></tr><tr><td>Atividades</td><td>Organizam o trabalho necessário para produzir os entregáveis.</td></tr><tr><td>Responsabilidades</td><td>Definem quem participa e quem responde pelas atividades.</td></tr><tr><td>Riscos</td><td>Permitem identificar incertezas que podem comprometer os resultados.</td></tr><tr><td>Recursos</td><td>Identificam as condições necessárias para realizar o trabalho.</td></tr></tbody></table>

Esses elementos estão relacionados e precisam ser considerados de maneira integrada. Uma alteração no escopo, por exemplo, pode exigir novas atividades, modificar os entregáveis, envolver outros profissionais e aumentar a exposição a determinados riscos. Portanto, planejar não significa simplesmente preencher documentos. Significa compreender e organizar as relações entre os elementos que determinam a realização do projeto.

## 2.3. Definição dos objetivos do projeto de teste

O primeiro passo para estruturar um projeto de teste é compreender o que se pretende alcançar. Os objetivos representam os resultados que justificam a realização da iniciativa e orientam as decisões relacionadas ao escopo, à abordagem e às atividades.

Um objetivo bem definido ajuda a equipe a compreender a finalidade do trabalho e permite avaliar, posteriormente, se os resultados alcançados correspondem às expectativas estabelecidas.

### 2.3.1. Objetivos do projeto e objetivos dos testes

Embora estejam relacionados, é importante diferenciar os objetivos gerais do projeto dos objetivos específicos das atividades de teste. O objetivo do projeto de teste representa o resultado mais amplo que a iniciativa pretende alcançar. Os objetivos dos testes descrevem aquilo que se deseja avaliar ou demonstrar por meio das atividades de verificação e validação. Considere uma empresa que esteja desenvolvendo um sistema de gestão financeira.

O objetivo do projeto de teste poderia ser: _Avaliar a qualidade do módulo financeiro antes de sua disponibilização aos usuários, produzindo evidências sobre o funcionamento das operações financeiras, a integridade dos dados e a conformidade com as regras de negócio estabelecidas._

A partir desse objetivo geral, podem ser definidos objetivos específicos:

- Verificar se as operações de pagamento são processadas corretamente.
- Avaliar a consistência dos saldos e registros financeiros.
- Verificar a integração com instituições financeiras.
- Identificar falhas que possam comprometer as operações.
- Avaliar o comportamento do sistema diante de diferentes condições de utilização.
- Produzir evidências que apoiem a decisão de disponibilização do módulo.

Observe que os objetivos específicos tornam mais clara a finalidade das atividades de teste.

### 2.3.2. Características de bons objetivos

Os objetivos precisam ser compreensíveis, coerentes com as necessidades do negócio e suficientemente claros para orientar o planejamento.

Uma forma de apoiar sua definição é utilizar o conceito SMART, frequentemente empregado no estabelecimento de objetivos organizacionais e de projetos.

O modelo considera cinco características:

<table><thead><tr><th>Característica</th><th>Significado</th><th>Aplicação em projetos de teste</th></tr></thead><tbody><tr><td>S — Specific (Específico)</td><td>Deve indicar claramente o que se pretende alcançar.</td><td>Avaliar as operações de pagamento do módulo financeiro.</td></tr><tr><td>M — Measurable (Mensurável)</td><td>Deve permitir verificar o resultado alcançado.</td><td>Definir critérios e evidências para avaliar a cobertura das funcionalidades críticas.</td></tr><tr><td>A — Achievable (Alcançável)</td><td>Deve ser compatível com as condições disponíveis.</td><td>Considerar a equipe, os ambientes e as ferramentas existentes.</td></tr><tr><td>R — Relevant (Relevante)</td><td>Deve estar relacionado às necessidades do negócio.</td><td>Priorizar funcionalidades cujo mau funcionamento possa causar prejuízos</td></tr><tr><td>T — Time-bound (Temporal)</td><td>Deve considerar um horizonte temporal definido.</td><td>Estabelecer o período ou marco até o qual a avaliação deverá estar concluída.</td></tr></tbody></table>

O modelo SMART não substitui as práticas específicas de gerenciamento de testes, mas pode ajudar a tornar os objetivos mais claros e verificáveis.

### 2.3.3. Objetivos genéricos e objetivos bem definidos

Compare os exemplos:

<table><thead><tr><th>Objetivo genérico</th><th>Objetivo melhor estruturado</th></tr></thead><tbody><tr><td>Testar o sistema.</td><td>Avaliar as funcionalidades críticas do módulo financeiro antes da homologação.</td></tr><tr><td>Garantir a qualidade.</td><td>Produzir evidências sobre o atendimento aos critérios de aceitação das funcionalidades prioritárias.</td></tr><tr><td>Verificar o desempenho.</td><td>Avaliar o comportamento do sistema em condições de utilização compatíveis com os cenários definidos para o negócio.</td></tr><tr><td>Encontrar defeitos.</td><td>Identificar e registrar falhas que possam comprometer as operações financeiras e a integridade dos dados.</td></tr></tbody></table>

A expressão “garantir a qualidade” merece atenção. Nenhum projeto de teste consegue assegurar que todos os defeitos serão encontrados ou que o software estará completamente livre de problemas.

O que a equipe pode fazer é estabelecer uma abordagem adequada, executar as atividades planejadas, avaliar os resultados e fornecer informações que apoiem decisões sobre os riscos e a qualidade do produto.

### 2.3.4. Alinhamento dos objetivos com o negócio

Os objetivos do projeto de teste não devem ser definidos exclusivamente a partir de critérios técnicos. É necessário compreender como o software será utilizado e quais consequências podem surgir caso determinadas funcionalidades apresentem problemas.

Em um ERP, por exemplo, uma falha na apresentação de um relatório pode ter impacto diferente de uma falha no cálculo de pagamentos ou na atualização do estoque.

Por isso, a definição dos objetivos precisa considerar:

- Necessidades dos usuários.
- Regras e processos de negócio.
- Criticidade das funcionalidades.
- Impactos financeiros e operacionais.
- Obrigações legais e contratuais aplicáveis.
- Expectativas relacionadas à segurança e à disponibilidade.

#### Aplicação ao Projeto Alfa

O objetivo geral do projeto de teste será: _Avaliar a qualidade do novo ERP antes de sua disponibilização aos clientes, verificando o funcionamento dos módulos de negócio, a integração entre seus componentes e o atendimento aos requisitos funcionais e não funcionais prioritários, produzindo evidências que apoiem a decisão de liberação do sistema._

Esse objetivo será utilizado como referência para definir o escopo e organizar o trabalho nas próximas seções.

## 2.4. Definição do escopo: o que será e o que não será testado

Depois de estabelecer os objetivos, é necessário definir o escopo do projeto. O escopo representa os limites do trabalho e estabelece quais atividades e resultados fazem parte da iniciativa.

No contexto de teste de software, essa definição precisa deixar claro quais produtos, módulos, funcionalidades, integrações e características serão avaliados, além de identificar aquilo que não será contemplado.

Essa delimitação é essencial porque nenhum projeto dispõe de recursos ilimitados. Mesmo quando existe interesse em avaliar todo o produto, podem existir restrições de prazo, equipe, infraestrutura, ferramentas e disponibilidade de ambientes.

### 2.4.1. Escopo do produto e escopo do projeto

É importante diferenciar dois conceitos. O escopo do produto descreve as características e funcionalidades que compõem o produto ou sistema.

O escopo do projeto descreve o trabalho necessário para produzir os resultados pretendidos. Em um projeto de desenvolvimento, o escopo do produto pode representar os módulos e funcionalidades que serão implementados.

Em um projeto de teste, o escopo do produto está relacionado aos elementos que serão avaliados, enquanto o escopo do projeto compreende as atividades necessárias para realizar essa avaliação.

Por exemplo, considere o módulo financeiro de um ERP.

Seu escopo de produto pode incluir funcionalidades de pagamentos, recebimentos, transferências e conciliação.

Já o escopo do projeto de teste pode contemplar:

- Análise dos requisitos financeiros.
- Definição das condições e dos cenários de teste.
- Preparação dos dados necessários.
- Execução dos testes funcionais.
- Avaliação das integrações financeiras.
- Registro e acompanhamento dos defeitos.
- Retestes e testes de regressão relacionados às correções.
- Consolidação dos resultados.

Essa distinção evita confundir as funcionalidades que serão avaliadas com o trabalho necessário para avaliá-las.

### 2.4.2. Definição do escopo de teste

A definição do escopo deve considerar diferentes dimensões.

#### 1. Produtos e componentes

Identifica quais sistemas, aplicações, módulos, serviços ou componentes serão avaliados.

#### 2. Funcionalidades

Estabelece quais operações e comportamentos serão verificados.

#### 3. Tipos e níveis de teste

Identifica quais abordagens serão utilizadas, como testes funcionais, integração, sistema, aceitação, performance e segurança.

#### 4. Plataformas e ambientes

Define quais navegadores, dispositivos, sistemas operacionais, ambientes e configurações serão considerados.

#### 5. Integrações

Identifica quais serviços externos e sistemas relacionados serão contemplados.

#### 6. Características de qualidade

Estabelece quais aspectos serão avaliados, como desempenho, segurança, confiabilidade, usabilidade e compatibilidade, conforme as necessidades do projeto.

A seleção dessas dimensões precisa estar relacionada aos objetivos e ao contexto do produto.

### 2.4.3. O que está dentro e fora do escopo?

Uma boa definição de escopo precisa indicar não apenas o que será realizado, mas também o que não fará parte do projeto.

Essa distinção reduz ambiguidades e ajuda a administrar expectativas.

Dentro do Escopo O que está dentro e fora do escopo? Fora do Escopo

Considere o seguinte exemplo para o Projeto Alfa:

#### Projeto Alfa — Delimitação inicial do escopo

#### Dentro do escopo Atividades contempladas

- Testes funcionais dos módulos financeiro, compras, vendas, estoque, clientes e relatórios.
- Testes de integração entre os módulos do ERP.
- Testes das APIs e integrações externas previstas.
- Testes de performance dos fluxos considerados críticos.
- Avaliações de segurança definidas para o projeto.
- Testes de regressão relacionados às alterações e correções.
- Homologação das funcionalidades pelos representantes do negócio.

#### Fora do escopo Atividades não contempladas

- Desenvolvimento de novas funcionalidades do ERP.
- Correção direta do código pela equipe de testes.
- Testes de infraestrutura física dos clientes.
- Avaliação de sistemas externos que não estejam relacionados às integrações previstas.
- Certificação independente do produto por uma entidade externa.

As exclusões apresentadas são decisões de planejamento para o exemplo. Em um projeto real, precisam ser validadas com os responsáveis pelo produto e pelo negócio.

### 2.4.4. Critérios para definir o escopo

A definição do escopo não deve depender apenas da quantidade de funcionalidades existentes.

É necessário considerar fatores como:

- Importância da funcionalidade para o negócio.
- Impacto potencial de uma falha.
- Complexidade técnica.
- Quantidade de integrações.
- Histórico de defeitos.
- Frequência de utilização.
- Exigências legais ou contratuais.
- Disponibilidade de recursos e ambientes.

Uma funcionalidade utilizada frequentemente e responsável por operações financeiras críticas pode exigir uma avaliação mais abrangente do que uma funcionalidade administrativa de baixo impacto.

Essa análise ajuda a estabelecer prioridades e evita que o planejamento seja orientado apenas pela quantidade de funcionalidades.

### 2.4.5. Rastreabilidade entre requisitos e escopo de teste

Outro aspecto importante é garantir que os requisitos estejam relacionados às atividades de teste.

A rastreabilidade permite identificar quais requisitos serão verificados, quais testes estão associados a eles e quais resultados foram obtidos.

A rastreabilidade também ajuda a identificar requisitos sem cobertura de teste e atividades que não possuem uma justificativa clara no planejamento.

Atenção: rastreabilidade não significa apenas relacionar requisitos a casos de teste. Ela pode envolver também riscos, defeitos, entregáveis, versões e resultados, permitindo acompanhar a relação entre as necessidades do negócio e as evidências produzidas.

Uma matriz de rastreabilidade pode apresentar relações como:

<table><thead><tr><th>Requisito</th><th>Funcionalidade</th><th>Atividade de teste</th><th>Evidência esperada</th></tr></thead><tbody><tr><td>RF-001</td><td>Cadastro de clientes</td><td>Teste funcional</td><td>Registro de execução</td></tr><tr><td>RF-002</td><td>Processamento de pagamentos</td><td>Teste funcional</td><td>Resultado das operações</td></tr><tr><td>RF-003</td><td>Atualização de estoque</td><td>Teste de integração</td><td>Evidência da comunicação entre módulos</td></tr><tr><td>RNF-001</td><td>Tempo de resposta</td><td>Teste de performance</td><td>Relatório de desempenho</td></tr><tr><td>RNF-002</td><td>Controle de acesso</td><td>Teste de segurança</td><td>Registro dos resultados da avaliação</td></tr></tbody></table>

## 2.5. Requisitos, premissas, restrições e dependências

A definição do escopo precisa considerar as condições que influenciam a realização do projeto. Algumas dessas condições representam necessidades que precisam ser atendidas. Outras são suposições utilizadas no planejamento, limitações existentes ou relações de dependência entre atividades e participantes.

Compreender essas diferenças é importante para evitar interpretações equivocadas e identificar situações que podem comprometer os resultados.

### 2.5.1. Requisitos do projeto de teste

Os requisitos do projeto de teste representam necessidades e condições que precisam ser atendidas para que a iniciativa alcance seus objetivos. Podem estar relacionados ao produto, aos processos, aos ambientes, à documentação, à segurança e aos resultados esperados.

Exemplos:

- O ambiente de homologação deverá estar disponível antes da execução dos testes de sistema.
- Os testes de integração deverão considerar as interfaces previstas entre os módulos.
- Os resultados das execuções deverão ser registrados em uma ferramenta de gestão de testes.
- As falhas críticas deverão ser comunicadas aos responsáveis pelo produto.
- Os dados utilizados deverão respeitar as políticas de segurança e privacidade da organização.
- Os representantes do negócio deverão participar da homologação.

É importante distinguir os requisitos do produto dos requisitos necessários para realizar o projeto de teste. O primeiro grupo descreve aquilo que o software deve fazer ou atender. O segundo contempla as condições necessárias para organizar e conduzir a avaliação.

### 2.5.2. Premissas

Premissas são condições consideradas verdadeiras para fins de planejamento, embora ainda possam depender de confirmação. Elas ajudam a construir o planejamento quando não existem todas as informações necessárias.

Exemplos:

- A equipe de desenvolvimento disponibilizará as versões do ERP conforme o planejamento acordado.
- Os ambientes de homologação estarão disponíveis durante as atividades previstas.
- Os representantes do negócio participarão das sessões de validação.
- As APIs dos sistemas externos estarão acessíveis para os testes de integração.
- Os requisitos funcionais serão disponibilizados em formato documentado.

As premissas precisam ser registradas e acompanhadas. Caso uma premissa deixe de ser verdadeira, o projeto poderá sofrer impactos.

Por exemplo, se o planejamento considerar que os serviços externos estarão disponíveis, mas o fornecedor não conseguir disponibilizá-los, será necessário avaliar alternativas para não comprometer a execução dos testes.

### 2.5.3. Restrições

Restrições representam limitações que condicionam a realização do projeto. Podem estar relacionadas a prazo, orçamento, equipe, infraestrutura, tecnologia, contratos ou políticas organizacionais.

Exemplos:

- A equipe de QA possui quantidade limitada de profissionais.
- O projeto precisa concluir os testes antes da data prevista para implantação.
- A organização dispõe de um número restrito de ambientes.
- Determinadas ferramentas não podem ser adquiridas durante o projeto.
- Os testes deverão utilizar tecnologias e plataformas já homologadas pela empresa.
- O acesso aos dados de produção é proibido.

As restrições precisam ser consideradas durante o planejamento porque influenciam as decisões sobre o escopo e a abordagem. Uma restrição de equipe, por exemplo, pode exigir priorização das funcionalidades críticas ou participação de profissionais de outras áreas.

### 2.5.4. Dependências

Dependências representam relações nas quais uma atividade ou resultado depende da realização de outra atividade, da disponibilidade de um recurso ou da participação de um agente externo.

Em projetos de teste, essas relações são especialmente importantes porque diversas atividades dependem de condições que não estão sob controle direto da equipe de QA.

Exemplos:

- A execução dos testes de sistema depende da disponibilização de uma versão integrada do ERP.
- Os testes de integração dependem da disponibilidade das APIs externas.
- A homologação depende da participação dos representantes do negócio.
- Os testes de performance dependem da preparação da infraestrutura.
- A execução de determinados testes de segurança depende da autorização e da disponibilização do ambiente adequado.

Uma dependência não representa necessariamente um problema. Entretanto, quando não é identificada e acompanhada, pode provocar atrasos, interrupções e retrabalho.

### 2.5.5. Comparação entre os conceitos

<table><thead><tr><th>Elemento</th><th>Significado</th><th>Exemplo no Projeto Alfa</th></tr></thead><tbody><tr><td>Requisito</td><td>Necessidade que precisa ser atendida.</td><td>Registrar evidências dos testes executados.</td></tr><tr><td>Premissa</td><td>Condição considerada verdadeira no planejamento.</td><td>A equipe de desenvolvimento disponibilizará a versão integrada.</td></tr><tr><td>Restrição</td><td>Limitação que condiciona o projeto.</td><td>Quantidade reduzida de profissionais de QA.</td></tr><tr><td>Dependência</td><td>Relação de dependência entre atividades, recursos ou</td><td>Testes de integração dependem das APIs externas.</td></tr></tbody></table>

Esses elementos não devem ser confundidos.

Uma premissa pode se tornar uma fonte de risco quando não se confirma. Uma restrição pode exigir alteração no escopo. Uma dependência pode comprometer o cronograma se não for administrada adequadamente.

### 2.5.6. Registro e acompanhamento

Uma maneira simples de organizar essas informações é utilizar um registro de premissas, restrições e dependências.

<table>
  <thead>
    <tr>
      <th>Identificação</th>
      <th>Tipo</th>
      <th>Descrição</th>
      <th>Responsável pelo
acompanhamento</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>P-01</td>
      <td>Premissa</td>
      <td>A equipe de desenvolvimento
disponibilizará a versão integrada.</td>
      <td>Gerente de projetos</td>
    </tr>
    <tr>
      <td>R-01</td>
      <td>Restrição</td>
      <td>A equipe de QA possui poucos
profissionais disponíveis.</td>
      <td>Gerente de testes</td>
    </tr>
    <tr>
      <td>D-01</td>
      <td>Dependência</td>
      <td>Testes de integração dependem
das APIs externas.</td>
      <td>Líder técnico de integração</td>
    </tr>
    <tr>
      <td>D-02</td>
      <td>Dependência</td>
      <td>Homologação depende dos
representantes do negócio.</td>
      <td>Product Owner</td>
    </tr>
  </tbody>
</table>

Esse registro deve ser atualizado conforme o projeto evolui.

#### Aplicação ao Projeto Alfa

Antes de aprovar o planejamento, a equipe precisa confirmar quais condições estão efetivamente disponíveis, quais ainda representam premissas e quais dependências exigem acompanhamento. Essa análise permite evitar que o projeto seja estruturado sobre expectativas que não foram validadas.

## 2.6. Entregáveis e critérios de aceitação

Depois de definir os objetivos e o escopo, é necessário identificar quais resultados deverão ser produzidos pelo projeto.

Esses resultados são conhecidos como entregáveis. Um entregável é um produto, serviço, resultado ou componente verificável que precisa ser produzido para atender aos objetivos do projeto.

No contexto de teste de software, os entregáveis podem incluir documentos, registros, configurações, evidências, relatórios e resultados de atividades técnicas.

### 2.6.1. Principais entregáveis de um projeto de teste

A natureza dos entregáveis depende do contexto e da abordagem adotada.

Entre os exemplos mais comuns, podemos destacar:

#### 1. Plano de teste

Documento que descreve os objetivos, escopo, abordagem, recursos, responsabilidades, critérios e demais informações necessárias para orientar as atividades de teste.

#### 2. Matriz de rastreabilidade

Relaciona requisitos, condições de teste, casos de teste e resultados, permitindo acompanhar a cobertura da avaliação.

#### 3. Casos ou procedimentos de teste

Descrevem as condições, os dados, as etapas e os resultados esperados para a execução dos testes.

#### 4. Ambiente de teste preparado

Representa a disponibilização e configuração das condições necessárias para executar as atividades planejadas.

#### 5. Registros de execução

Apresentam os resultados obtidos durante a realização dos testes, incluindo aprovações, falhas, evidências e observações.

#### 6. Relatórios de defeitos

Documentam os problemas identificados, suas condições de ocorrência, evidências e informações necessárias para análise e correção.

#### 7. Relatório de encerramento dos testes

Consolida os resultados, as limitações, os defeitos pendentes, os riscos residuais e as informações relevantes para a tomada de decisão.

### 2.6.2. Entregáveis e atividades não são a mesma coisa

É importante diferenciar o trabalho realizado do resultado produzido.

Considere os seguintes exemplos:

<table><thead><tr><th>Atividade</th><th>Entregável</th></tr></thead><tbody><tr><td>Analisar requisitos</td><td>Registro de requisitos e condições de teste identificadas.</td></tr><tr><td>Planejar os testes</td><td>Plano de teste aprovado.</td></tr><tr><td>Preparar o ambiente</td><td>Ambiente de teste configurado e disponível.</td></tr><tr><td>Executar testes</td><td>Registros e evidências de execução.</td></tr><tr><td>Registrar defeitos</td><td>Relatórios de defeitos documentados.</td></tr><tr><td>Consolidar resultados</td><td>Relatório de encerramento dos testes.</td></tr></tbody></table>

A atividade representa o trabalho necessário. O entregável representa o resultado verificável desse trabalho.

Essa distinção será importante para construir a EAP, pois o planejamento precisa organizar o trabalho de maneira que os resultados esperados sejam efetivamente produzidos.

### 2.6.3. Critérios de aceitação dos entregáveis

Não basta identificar quais entregáveis serão produzidos. Também é necessário estabelecer como será verificado se eles estão adequados.

Os critérios de aceitação descrevem as condições que precisam ser atendidas para que um entregável seja considerado aceitável.

Por exemplo:

<table><thead><tr><th>Entregável</th><th>Critério de aceitação</th></tr></thead><tbody><tr><td>Plano de teste</td><td>Deve apresentar objetivos, escopo, abordagem, responsabilidades e critérios de conclusão.</td></tr><tr><td>Matriz de rastreabilidade</td><td>Deve relacionar os requisitos contemplados às respectivas atividades de teste.</td></tr><tr><td>Ambiente de teste</td><td>Deve estar configurado e disponível para as atividades previstas.</td></tr><tr><td>Registros de execução</td><td>Devem apresentar identificação do teste, resultado, evidência e versão avaliada.</td></tr><tr><td>Relatório de defeitos</td><td>Deve conter informações suficientes para identificar, compreender e acompanhar o problema.</td></tr><tr><td>Relatório final</td><td>Deve consolidar resultados, limitações, defeitos pendentes e riscos residuais.</td></tr></tbody></table>

Os critérios devem ser claros e verificáveis. Expressões como “documento completo”, “ambiente adequado” ou “testes satisfatórios” são insuficientes quando não estão acompanhadas de condições objetivas.

### 2.6.4. Critérios de aceitação e critérios de conclusão dos testes

Embora relacionados, esses conceitos não são iguais. Os critérios de aceitação dos entregáveis estabelecem as condições para considerar um produto de trabalho adequado.

Os critérios de conclusão dos testes estabelecem as condições para considerar que as atividades de teste foram suficientemente concluídas.

Exemplos de critérios de conclusão:

- Os testes previstos para o escopo foram executados ou possuem justificativa formal para não execução.
- Os defeitos críticos identificados foram tratados conforme as decisões estabelecidas.
- Os resultados das atividades foram registrados.
- As limitações e os riscos residuais foram documentados.
- Os stakeholders responsáveis receberam os resultados.
- Os responsáveis pela decisão de liberação foram informados sobre as evidências e limitações.

A conclusão das atividades de teste não significa necessariamente que o produto esteja livre de defeitos.

Uma organização pode decidir liberar um software mesmo com defeitos conhecidos, desde que os riscos sejam avaliados e a decisão seja tomada pelos responsáveis apropriados. O papel da equipe de teste é fornecer informações confiáveis para apoiar essa decisão.

#### Aplicação ao Projeto Alfa

A equipe precisa definir quais entregáveis serão necessários para demonstrar que o trabalho foi realizado adequadamente.

Não basta informar que os testes foram executados. É preciso apresentar evidências, resultados, defeitos identificados, limitações e informações que permitam compreender o nível de qualidade observado.

## 2.7. Estrutura Analítica do Projeto (EAP/WBS)

Depois de definir os objetivos, o escopo e os entregáveis, precisamos organizar o trabalho necessário para produzir os resultados esperados.

Uma das principais ferramentas utilizadas para essa finalidade é a Estrutura Analítica do Projeto, conhecida pela sigla EAP ou, em inglês, Work Breakdown Structure (WBS).

A EAP representa uma decomposição hierárquica do escopo total do projeto em partes menores e mais gerenciáveis.

Seu objetivo é organizar visualmente o trabalho que precisa ser realizado, permitindo compreender como os componentes do projeto se relacionam e quais resultados precisam ser produzidos.

Em projetos de teste, a EAP ajuda a estruturar atividades como análise de requisitos, planejamento, preparação de ambientes, elaboração de testes, execução, acompanhamento de defeitos e consolidação dos resultados.

### 2.7.1. O que é uma EAP?

A EAP organiza o escopo do projeto em níveis hierárquicos. No nível mais alto, temos o projeto como um todo. Em níveis inferiores, o trabalho é dividido em componentes progressivamente menores, até chegar aos pacotes de trabalho.

Essa decomposição permite visualizar o projeto de maneira estruturada. Considere uma iniciativa de teste para um ERP.

Em vez de apresentar uma lista extensa de atividades sem organização, podemos agrupar o trabalho em grandes componentes:

1. Gerenciamento do projeto.
2. Planejamento dos testes.
3. Preparação da infraestrutura.
4. Preparação e execução dos testes.
5. Gestão de defeitos.
6. Encerramento e consolidação dos resultados.

Cada componente pode ser detalhado em partes menores.

flow_chart: Projeto Alfa — Testes do ERP

A quantidade de níveis não é fixa. O importante é decompor o trabalho de maneira suficiente para permitir sua compreensão e gerenciamento.

### 2.7.3. Princípio dos 100%

Um princípio importante da construção da EAP é o chamado princípio dos 100%. Esse princípio estabelece que a decomposição deve contemplar todo o trabalho necessário para produzir o escopo definido, incluindo o gerenciamento do projeto, e não apenas as atividades técnicas.

Em outras palavras, a EAP deve representar o trabalho total do projeto. Se o escopo prevê testes de performance, por exemplo, a EAP precisa contemplar os componentes necessários para realizar essa avaliação, como preparação do ambiente, configuração das ferramentas, execução e consolidação dos resultados.

Também não deve incluir atividades que não façam parte do escopo aprovado.

O princípio dos 100% ajuda a evitar duas situações:

- Omissão: atividades necessárias deixam de ser representadas.
- Excesso: atividades sem relação com o escopo são incorporadas indevidamente.

### 2.7.4. EAP orientada a entregáveis

A EAP pode ser organizada de diferentes maneiras, mas uma abordagem bastante utilizada é estruturá-la a partir dos resultados que precisam ser produzidos.

Nesse modelo, os componentes representam entregáveis ou grupos de entregáveis, permitindo visualizar o que o projeto precisa produzir.

Por exemplo:

<table><thead><tr><th>Componente da EAP</th><th>Resultado esperado</th></tr></thead><tbody><tr><td>Gerenciamento do projeto</td><td>Projeto coordenado e acompanhado.</td></tr><tr><td>Planejamento dos testes</td><td>Planejamento documentado e aprovado.</td></tr><tr><td>Infraestrutura de testes</td><td>Ambientes e ferramentas preparados.</td></tr><tr><td>Testes funcionais</td><td>Evidências dos testes funcionais.</td></tr><tr><td>Testes de integração</td><td>Evidências das integrações avaliadas.</td></tr><tr><td>Testes não funcionais</td><td>Resultados das avaliações de performance e segurança.</td></tr><tr><td>Encerramento</td><td>Relatório consolidado dos resultados.</td></tr></tbody></table>

Essa organização facilita a identificação dos resultados que precisam ser entregues e ajuda a estabelecer uma relação entre escopo, trabalho e produtos de trabalho.

### 2.7.5. Dicionário da EAP

A representação visual da EAP nem sempre é suficiente para explicar detalhadamente cada componente.

Por isso, pode ser utilizado o Dicionário da EAP.

Esse documento complementa a estrutura e apresenta informações sobre os pacotes de trabalho, como:

- Código de identificação.
- Nome do pacote de trabalho.
- Descrição do trabalho.
- Entregáveis associados.
- Responsável.
- Critérios de aceitação.
- Premissas e restrições relevantes.

Exemplo:

<table><thead><tr><th>Campo</th><th>Descrição</th></tr></thead><tbody><tr><td>Código</td><td>421</td></tr><tr><td>Pacote de trabalho</td><td>Testes de integração entre vendas e estoque</td></tr><tr><td>Descrição</td><td>Preparar e executar testes para avaliar a comunicação entre os módulos.</td></tr><tr><td>Entregável</td><td>Registros e evidências dos testes de integração.</td></tr><tr><td>Responsável</td><td>Especialista em testes de integração.</td></tr><tr><td>Critério de aceitação</td><td>Cenários previstos executados ou justificados, com resultados registrados.</td></tr></tbody></table>

O dicionário reduz ambiguidades e permite que os profissionais compreendam exatamente o que se espera de cada componente.

### 2.7.6. Benefícios da EAP em projetos de teste

A utilização da EAP oferece benefícios importantes:

**Visibilidade do trabalho:** permite compreender a totalidade do projeto e seus principais componentes.
**Organização:** agrupa atividades relacionadas e facilita a comunicação entre os participantes.
**Identificação de lacunas:** ajuda a perceber se alguma parte do escopo não foi contemplada.
**Atribuição de responsabilidades:** facilita a identificação dos responsáveis pelos diferentes componentes.
**Base para estimativas:** permite utilizar pacotes de trabalho como referência para estimar esforço, duração e custos.
**Apoio ao cronograma:** fornece uma estrutura para organizar atividades e identificar relações de dependência.
**Acompanhamento:** permite monitorar o andamento dos componentes e verificar a produção dos entregáveis.

É importante destacar que a EAP não é o cronograma. Ela organiza o escopo e o trabalho necessário. A definição das durações, datas e relações temporais será aprofundada no próximo capítulo.

## 2.8. Decomposição das atividades e pacotes de trabalho

A decomposição é o processo de dividir o trabalho do projeto em componentes menores, de maneira que possam ser compreendidos e gerenciados.

Embora a EAP represente a estrutura hierárquica do escopo, é necessário compreender como essa decomposição acontece na prática.

Um componente muito amplo pode ser difícil de atribuir a um responsável ou acompanhar de maneira objetiva. Por outro lado, uma decomposição excessiva pode gerar uma quantidade desnecessária de elementos e aumentar o esforço de controle.

O desafio é encontrar um nível adequado de detalhamento.

### 2.8.1. Do componente ao pacote de trabalho

Considere o componente: 4. Execução dos testes - Esse componente ainda representa um conjunto amplo de atividades.
Podemos decompor o trabalho em:

- 4.1. Testes funcionais.
- 4.2. Testes de integração.
- 4.3. Testes de performance.
- 4.4. Testes de segurança.
- 4.5. Testes de regressão.

Cada componente pode ser detalhado novamente. Por exemplo:
4.1. Testes funcionais

- 4.1.1. Preparar cenários de teste.
- 4.1.2. Preparar dados de teste.
- 4.1.3. Executar cenários.
- 4.1.4. Registrar resultados.
- 4.1.5. Consolidar evidências.

A decomposição continua até que o trabalho possa ser compreendido, atribuído e acompanhado de maneira adequada.

### 2.8.2. Características de um bom pacote de trabalho

Um pacote de trabalho precisa apresentar características que facilitem sua gestão.

Entre elas:

- Possuir descrição clara.
- Representar uma parte identificável do escopo.
- Ter um resultado verificável.
- Permitir a identificação de um responsável.
- Possuir critérios de conclusão ou aceitação.
- Ser suficientemente detalhado para apoiar o planejamento.

Por exemplo, “realizar todos os testes do ERP” não é um bom pacote de trabalho, pois representa uma atividade muito ampla e não permite identificar claramente o que precisa ser produzido. Já “executar os testes funcionais do processo de pagamento” apresenta um escopo mais delimitado e permite identificar o resultado esperado.

### 2.8.3. Nível de detalhamento adequado

A decomposição precisa considerar a complexidade e as características do projeto.

Um projeto pequeno pode utilizar uma EAP com poucos níveis. Um projeto corporativo, com diversos módulos, integrações e equipes, pode exigir uma estrutura mais detalhada.

O detalhamento também deve permitir que os responsáveis compreendam o trabalho sem transformar a estrutura em uma lista excessivamente fragmentada.

Uma orientação prática é avaliar se cada pacote de trabalho permite responder:

- O que precisa ser realizado?
- Qual resultado deverá ser produzido?
- Quem será responsável?
- Como será verificada sua conclusão?

Se essas perguntas não puderem ser respondidas, talvez seja necessário detalhar melhor o componente.

### 2.8.4. Erros comuns na construção da EAP

Alguns erros podem comprometer a utilidade da estrutura:

<table><thead><tr><th>Erro</th><th>Consequência</th></tr></thead><tbody><tr><td>Criar uma EAP apenas com fases genéricas.</td><td>Dificulta compreender o trabalho efetivamente necessário.</td></tr><tr><td>Misturar entregáveis e atividades sem critério.</td><td>Reduz a clareza da estrutura.</td></tr><tr><td>Omitir atividades de gerenciamento.</td><td>Produz uma visão incompleta do escopo.</td></tr><tr><td>Incluir atividades fora do escopo.</td><td>Amplia indevidamente o trabalho planejado.</td></tr><tr><td>Decompor excessivamente.</td><td>Aumenta o esforço de controle e manutenção.</td></tr><tr><td>Não identificar responsáveis.</td><td>Dificulta a coordenação e o acompanhamento.</td></tr><tr><td>Não definir critérios de conclusão.</td><td>Gera interpretações diferentes sobre o término do trabalho.</td></tr></tbody></table>

A EAP deve ser uma ferramenta de gestão, não apenas uma representação visual para preencher um documento.

## 2.9. Sequenciamento e dependências entre atividades

Depois de decompor o trabalho, precisamos compreender como as atividades se relacionam.

Nem todas as atividades podem acontecer independentemente. Algumas precisam aguardar a conclusão de outras, enquanto determinadas tarefas podem ser executadas simultaneamente.

O sequenciamento organiza essas relações e permite identificar a lógica de execução do projeto.

Embora a elaboração detalhada do cronograma seja tema do próximo capítulo, compreender as dependências é necessário para estruturar corretamente o trabalho.

### 2.9.1. Relações de dependência

Uma dependência representa uma relação lógica entre duas ou mais atividades.

Em projetos de teste, podemos identificar situações como:

- A preparação dos dados depende da definição dos cenários.
- A execução dos testes depende da disponibilidade do ambiente.
- Os testes de integração dependem da disponibilização dos serviços relacionados.
- A homologação depende da existência de uma versão adequada do sistema.
- O relatório final depende da consolidação dos resultados.

Essas relações precisam ser identificadas durante o planejamento.

### 2.9.2. Tipos de relacionamento entre atividades

De maneira geral, podemos representar as relações entre atividades utilizando quatro tipos de dependência.

<table><thead><tr><th>Tipo</th><th>Significado</th><th>Exemplo em projetos de teste</th></tr></thead><tbody><tr><td>Término para início (TI)</td><td>Uma atividade precisa terminar para outra começar.</td><td>A execução dos testes depende da preparação do ambiente.</td></tr><tr><td>Início para início (II)</td><td>Duas atividades podem começar em conjunto, respeitando uma relação entre seus inícios.</td><td>A análise dos requisitos pode começar junto com a preparação inicial dos dados.</td></tr><tr><td>Término para término (TT)</td><td>Duas atividades precisam terminar em condições relacionadas.</td><td>A consolidação dos resultados pode depender da conclusão de diferentes frentes de teste.</td></tr><tr><td>Início para término (IT)</td><td>O término de uma atividade depende do início de outra.</td><td>Relação pouco comum, utilizada em situações específicas de transição operacional.</td></tr></tbody></table>

O relacionamento mais frequente em projetos é o término para início.

### 2.9.3. Dependências internas e externas

As dependências também podem ser classificadas conforme sua origem. Dependências internas são aquelas relacionadas a atividades e recursos sob responsabilidade do próprio projeto.

Exemplo: a execução dos testes funcionais depende da conclusão da preparação dos dados.
_[Dependências externas são aquelas relacionadas a fatores que não estão totalmente sob controle da equipe do projeto.]_

Exemplo: os testes de integração dependem da disponibilização de uma API por um fornecedor externo.
_[Essa distinção é importante porque dependências externas podem exigir maior atenção gerencial, comunicação e acompanhamento.]_

### 2.9.4. Representação das dependências

Uma forma simples de compreender o sequenciamento é representar as atividades em um fluxo.

Considere o seguinte fluxo simplificado:

1. Analisar requisitos.
2. Definir cenários de teste.
3. Preparar dados e ambiente.
4. Executar testes.
5. Registrar e acompanhar defeitos.
6. Realizar retestes.
7. Consolidar resultados.

Algumas atividades podem acontecer em paralelo. Por exemplo, a preparação do ambiente pode ocorrer enquanto os cenários estão sendo detalhados, desde que as informações necessárias já estejam disponíveis.

### 2.9.5. Dependências e impacto no gerenciamento

A identificação das dependências permite antecipar situações que podem comprometer a execução. No Projeto Alfa, os testes de integração dependem de serviços externos que ainda não foram disponibilizados. Se essa condição não for considerada, a equipe poderá chegar ao momento da execução sem conseguir realizar as atividades planejadas. O gerente de projetos precisa acompanhar a dependência, identificar os responsáveis, avaliar os impactos e discutir alternativas.

Entre as possíveis ações estão:

- Antecipar a solicitação de acesso aos serviços.
- Utilizar ambientes simulados, quando tecnicamente viável.
- Preparar testes que não dependam da integração externa.
- Reorganizar a sequência das atividades.
- Comunicar os riscos aos stakeholders.

A identificação antecipada das dependências não elimina os problemas, mas aumenta a capacidade de resposta do projeto.

## 2.10. Planejamento de projetos de teste em ambientes ágeis

O planejamento de projetos de teste não está restrito a modelos tradicionais ou sequenciais de desenvolvimento. Em ambientes ágeis, as equipes também precisam definir objetivos, compreender o escopo, organizar atividades, identificar entregáveis e acompanhar resultados.

A principal diferença está na maneira como essas atividades são organizadas e atualizadas. Em vez de concentrar todas as decisões em um planejamento detalhado realizado exclusivamente no início, equipes ágeis frequentemente trabalham com planejamento progressivo, revisões frequentes e entregas incrementais.

### 2.10.1. Planejamento progressivo

O planejamento progressivo consiste em detalhar o trabalho à medida que novas informações se tornam disponíveis.

Em um projeto de teste conduzido em ciclos curtos, pode existir um planejamento geral que apresenta os objetivos e limites da iniciativa, enquanto cada iteração detalha as atividades necessárias para validar as funcionalidades selecionadas.

Por exemplo, no Projeto Alfa, a equipe pode organizar o trabalho em ciclos:

- Primeiro ciclo: cadastro de clientes e funcionalidades básicas.
- Segundo ciclo: processos de vendas e integração com estoque.
- Terceiro ciclo: operações financeiras e integração bancária.
- Quarto ciclo: relatórios, performance e validações complementares.

A definição dos ciclos precisa considerar as prioridades do produto, as dependências e os riscos identificados.

### 2.10.2. Relação entre backlog e escopo de teste

Em ambientes ágeis, o backlog do produto representa uma lista priorizada de necessidades e funcionalidades que orientam a evolução do produto.

O backlog pode servir como fonte importante para identificar o que precisa ser testado. Histórias de usuário, requisitos, critérios de aceitação e itens técnicos podem orientar a identificação das condições de teste.

Entretanto, é importante compreender que o backlog do produto e o escopo do projeto de teste não são necessariamente a mesma coisa.

O escopo do projeto de teste precisa considerar também atividades que podem não estar representadas diretamente como funcionalidades do produto, como:

- Preparação de ambientes.
- Configuração de ferramentas.
- Testes de integração.
- Avaliações de segurança.
- Testes de performance.
- Gestão de defeitos.
- Consolidação de evidências.

Portanto, o planejamento dos testes precisa considerar o conjunto de atividades necessárias para avaliar adequadamente o produto.

### 2.10.3. Critérios de aceitação e definição de pronto

Em equipes ágeis, critérios de aceitação ajudam a estabelecer as condições que uma funcionalidade precisa atender para ser considerada adequada.

Esses critérios devem ser definidos de maneira clara e compartilhada entre os envolvidos.

Por exemplo, uma história de usuário relacionada ao pagamento de uma compra pode apresentar os seguintes critérios:

- O sistema deve permitir registrar um pagamento válido.
- O saldo da obrigação deve ser atualizado corretamente.
- O sistema deve impedir o registro de valores inválidos.
- A operação deve gerar o registro correspondente.
- O usuário deve receber uma confirmação do resultado.

Além dos critérios específicos de cada funcionalidade, algumas equipes utilizam uma definição de pronto, conhecida como Definition of Done (DoD). A Definition of Done estabelece condições compartilhadas que precisam ser atendidas para considerar um incremento concluído.

Essas condições podem envolver revisão de código, testes automatizados, critérios de qualidade, documentação e integração.

Os critérios de aceitação e a Definition of Done são complementares, mas não devem ser confundidos.

### 2.10.4. EAP em ambientes ágeis

A utilização de métodos ágeis não elimina a necessidade de compreender e organizar o escopo. Uma EAP pode ser utilizada para representar os grandes resultados de uma iniciativa, enquanto o detalhamento das atividades acontece nos backlogs, quadros de trabalho e ciclos de desenvolvimento.

Por exemplo:

- A EAP apresenta os grandes componentes do projeto de teste.
- O backlog organiza os itens de trabalho priorizados.
- As histórias de usuário e os critérios de aceitação orientam a validação das funcionalidades.
- As tarefas detalham o trabalho necessário em cada ciclo.

Esses instrumentos possuem finalidades diferentes, mas podem trabalhar de maneira integrada.

### 2.10.5. Planejamento híbrido

Em muitas organizações, o planejamento combina práticas tradicionais e ágeis.

Pode existir um escopo geral aprovado, com entregáveis e marcos definidos, enquanto as atividades de teste são detalhadas e ajustadas em ciclos menores.

Essa abordagem pode ser útil em projetos que possuem exigências formais de governança, contratos, auditoria ou integração com diferentes fornecedores.

O importante é escolher uma abordagem compatível com o contexto, sem transformar o planejamento em um processo burocrático ou excessivamente rígido.

O ISTQB CTAL-TM v3.0 reconhece que as atividades de gerenciamento de testes precisam ser adaptadas aos diferentes modelos de ciclo de vida e contextos de desenvolvimento.

## 2.11. Estudo de caso: Projeto Alfa — Estruturando o planejamento dos testes do ERP

Ao longo deste capítulo, apresentamos os principais elementos necessários para estruturar um projeto de teste.

Agora vamos reunir esses conceitos e aplicá-los ao Projeto Alfa, nosso estudo de caso.

O objetivo é demonstrar como uma necessidade inicialmente genérica pode ser transformada em um projeto organizado, com objetivos definidos, escopo delimitado, entregáveis identificados e trabalho decomposto em componentes gerenciáveis.

### 2.11.1. Contexto do projeto

Uma empresa de tecnologia está desenvolvendo um novo sistema ERP destinado a empresas de médio porte.

A solução contemplará os seguintes módulos:

- Financeiro.
- Compras.
- Vendas.
- Estoque.
- Gestão de clientes.
- Relatórios gerenciais.

O sistema será disponibilizado para diferentes clientes e precisará suportar integrações com instituições financeiras, serviços externos e outros sistemas de gestão.

A organização decidiu estruturar um projeto de teste para avaliar o produto antes de sua disponibilização.

Durante a reunião inicial, foram identificadas as seguintes condições:

<table><thead><tr><th>Situação identificada</th><th>Implicação para o planejamento</th></tr></thead><tbody><tr><td>O cronograma de desenvolvimento já está definido.</td><td>O planejamento dos testes precisa considerar as entregas do desenvolvimento.</td></tr><tr><td>A equipe de QA possui poucos profissionais.</td><td>Será necessário definir prioridades e organizar adequadamente o trabalho.</td></tr><tr><td>Os ambientes de homologação ainda não estão preparados.</td><td>A preparação da infraestrutura deverá fazer parte do escopo.</td></tr><tr><td>Existem dependências de sistemas externos.</td><td>As integrações precisam ser consideradas no planejamento.</td></tr><tr><td>O prazo para disponibilização é limitado.</td><td>O escopo deverá ser compatível com as condições do projeto.</td></tr><tr><td>Não existem indicadores definidos.</td><td>Será necessário estabelecer como os resultados serão registrados e apresentados.</td></tr></tbody></table>

Essas informações representam o ponto de partida para a estruturação do projeto.

### 2.11.2. Definição dos objetivos

O primeiro passo é estabelecer o objetivo geral da iniciativa.

#### Objetivo geral

Avaliar a qualidade do novo ERP antes de sua disponibilização aos clientes, verificando o funcionamento dos módulos de negócio, a integração entre seus componentes e o atendimento aos requisitos funcionais e não funcionais prioritários, produzindo evidências que apoiem a decisão de liberação do sistema.

A partir desse objetivo, são definidos os seguintes objetivos específicos:

1. Verificar o funcionamento das principais funcionalidades dos seis módulos.
2. Avaliar a consistência das informações compartilhadas entre os módulos.
3. Verificar as integrações com os serviços externos previstos.
4. Avaliar o comportamento do sistema em cenários relevantes de utilização.
5. Identificar vulnerabilidades e problemas relacionados à segurança, conforme o escopo aprovado.
6. Registrar defeitos e acompanhar seus respectivos tratamentos.
7. Consolidar os resultados e apresentar informações para apoiar a decisão de disponibilização.

Esses objetivos orientarão a definição do escopo e dos entregáveis.

### 2.11.3. Delimitação do escopo

A equipe define que o projeto contemplará as seguintes frentes:

<table><thead><tr><th>Frente de trabalho</th><th>Abrangência</th></tr></thead><tbody><tr><td>Testes funcionais</td><td>Avaliação das funcionalidades dos seis módulos.</td></tr><tr><td>Testes de integração</td><td>Verificação da comunicação entre os módulos do ERP e os serviços externos previstos.</td></tr><tr><td>Testes de API</td><td>Avaliação das interfaces de comunicação incluídas no escopo.</td></tr></tbody></table>

<table><thead><tr><th>Frente de trabalho</th><th>Abrangência</th></tr></thead><tbody><tr><td>Testes de performance</td><td>Avaliação do comportamento do sistema em condições de utilização definidas.</td></tr><tr><td>Testes de segurança</td><td>Verificação dos aspectos de segurança priorizados para o projeto.</td></tr><tr><td>Testes de regressão</td><td>Verificação de funcionalidades impactadas por alterações e correções.</td></tr><tr><td>Homologação</td><td>Validação das funcionalidades pelos representantes do negócio.</td></tr></tbody></table>

Também são registradas as principais exclusões:

- Desenvolvimento de novas funcionalidades.
- Correção direta do código pela equipe de QA.
- Avaliação de infraestrutura física dos clientes.
- Certificação externa independente.
- Testes de sistemas sem relação com as integrações previstas.

Essa delimitação permite alinhar as expectativas e estabelecer os limites da iniciativa.

### 2.11.4. Identificação de requisitos, premissas, restrições e dependências

A equipe registra as condições necessárias para a realização do projeto.

<table><thead><tr><th>Tipo</th><th>Identificação</th><th>Descrição</th></tr></thead><tbody><tr><td>Requisito</td><td>REQ-01</td><td>Os resultados das execuções deverão ser registrados.</td></tr><tr><td>Requisito</td><td>REQ-02</td><td>Os defeitos deverão possuir identificação e acompanhamento.</td></tr><tr><td>Requisito</td><td>REQ-03</td><td>As funcionalidades críticas deverão possuir evidências de validação.</td></tr><tr><td>Premissa</td><td>PRE-01</td><td>A equipe de desenvolvimento disponibilizará versões integradas do ERP.</td></tr><tr><td>Premissa</td><td>PRE-02</td><td>Os representantes do negócio participarão da homologação.</td></tr><tr><td>Restrição</td><td>RES-01</td><td>A quantidade de profissionais de QA é limitada.</td></tr><tr><td>Restrição</td><td>RES-02</td><td>O projeto deverá respeitar a janela de disponibilização definida pela organização.</td></tr><tr><td>Dependência</td><td>DEP-01</td><td>Os testes de integração dependem da disponibilidade das APIs externas.</td></tr><tr><td>Dependência</td><td>DEP-02</td><td>Os testes de sistema dependem da preparação do ambiente de homologação.</td></tr></tbody></table>

Esse registro deverá ser acompanhado durante o projeto, especialmente em relação às premissas e dependências que ainda não foram confirmadas.

### 2.11.5. Identificação dos entregáveis

A partir dos objetivos e do escopo, a equipe identifica os principais produtos de trabalho que deverão ser produzidos.

<table><thead><tr><th>Código</th><th>Entregável</th><th>Descrição</th></tr></thead><tbody><tr><td>E-01</td><td>Plano de teste</td><td>Documento que consolida a abordagem, o escopo e as diretrizes dos testes.</td></tr><tr><td>E-02</td><td>Matriz de rastreabilidade</td><td>Relação entre requisitos, condições de teste e resultados.</td></tr><tr><td>E-03</td><td>Ambiente preparado</td><td>Ambiente configurado para execução das atividades previstas.</td></tr><tr><td>E-04</td><td>Artefatos de teste</td><td>Cenários, casos, procedimentos e dados necessários à execução.</td></tr><tr><td>E-05</td><td>Registros de execução</td><td>Evidências e resultados das atividades realizadas.</td></tr><tr><td>E-06</td><td>Relatórios de defeitos</td><td>Registro dos problemas identificados e seu acompanhamento.</td></tr><tr><td>E-07</td><td>Relatórios específicos</td><td>Resultados das avaliações de integração, performance e segurança.</td></tr><tr><td>E-08</td><td>Relatório final</td><td>Consolidação dos resultados, limitações e riscos residuais.</td></tr></tbody></table>

Os critérios de aceitação deverão ser definidos para cada entregável, permitindo verificar sua adequação.

### 2.11.6. Construção da EAP do Projeto Alfa

Com os objetivos, o escopo e os entregáveis identificados, a equipe começa a decompor o trabalho. A seguir, apresentamos uma EAP simplificada para o projeto.

#### EAP — Projeto Alfa: Testes do ERP

1.0 — Projeto Alfa: Testes do ERP

1.1 — Gerenciamento do projeto

- 1.1.1 — Organização e acompanhamento
- 1.1.2 — Comunicação e controle
- 1.1.3 — Gestão de mudanças

1.2 — Planejamento dos testes

- 1.2.1 — Definição dos objetivos e escopo
- 1.2.2 — Elaboração do plano de teste
- 1.2.3 — Definição dos critérios de aceitação
- 1.2.4 — Matriz de rastreabilidade

1.3 — Preparação da infraestrutura

- 1.3.1 — Preparação do ambiente
- 1.3.2 — Configuração das ferramentas
- 1.3.3 — Preparação dos dados
- 1.3.4 — Validação dos acessos e integrações

**1.4 — Execução dos testes**

- 1.4.1 — Testes funcionais
- 1.4.2 — Testes de integração e API
- 1.4.3 — Testes de performance
- 1.4.4 — Testes de segurança
- 1.4.5 — Testes de regressão
- 1.4.6 — Homologação

**1.5 — Gestão de defeitos**

- 1.5.1 — Registro e classificação
- 1.5.2 — Acompanhamento das correções
- 1.5.3 — Retestes
- 1.5.4 — Consolidação dos resultados

**1.6 — Encerramento**

- 1.6.1 — Consolidação das evidências
- 1.6.2 — Relatório final
- 1.6.3 — Registro de lições aprendidas
- 1.6.4 — Comunicação do encerramento

A EAP apresenta os principais componentes do trabalho, permitindo que a equipe compreenda o que precisa ser realizado.

Observe que o gerenciamento do projeto também está representado. Isso é importante porque a coordenação, a comunicação e o controle fazem parte do trabalho necessário para alcançar os resultados.

### 2.11.7. Exemplo de detalhamento de um pacote de trabalho

Vamos observar o componente 1.4.2 — Testes de integração e API.

Esse componente pode ser detalhado no Dicionário da EAP:

<table><thead><tr><th>Campo</th><th>Descrição</th></tr></thead><tbody><tr><td>Código</td><td>142</td></tr><tr><td>Nome</td><td>Testes de integração e API</td></tr><tr><td>Objetivo</td><td>Avaliar a comunicação entre os módulos do ERP e os serviços externos contemplados no escopo.</td></tr><tr><td>Atividades</td><td>Preparar cenários, configurar dados, executar testes, registrar resultados e consolidar evidências.</td></tr><tr><td>Entregáveis</td><td>Registros e evidências dos testes de integração e API.</td></tr><tr><td>Responsável</td><td>Profissional especializado em testes de integração.</td></tr><tr><td>Dependências</td><td>Ambiente disponível, serviços externos acessíveis e versões integradas do sistema.</td></tr><tr><td>Critério de aceitação</td><td>Cenários previstos executados ou justificados, com resultados e evidências registrados.</td></tr></tbody></table>

Esse detalhamento permite que o responsável compreenda o trabalho esperado e saiba quais condições precisam estar disponíveis.

### 2.11.8. Identificação das dependências

Depois de construir a EAP, a equipe identifica algumas relações importantes entre os componentes.

<table><thead><tr><th>Atividade</th><th>Depende de</th></tr></thead><tbody><tr><td>Elaboração dos cenários</td><td>Disponibilidade e análise dos requisitos.</td></tr><tr><td>Preparação dos dados</td><td>Definição dos cenários e regras de negócio.</td></tr><tr><td>Execução dos testes funcionais</td><td>Disponibilidade da versão e do ambiente.</td></tr><tr><td>Testes de integração</td><td>Disponibilidade das interfaces e serviços externos.</td></tr><tr><td>Testes de performance</td><td>Ambiente preparado e cenários definidos.</td></tr><tr><td>Homologação</td><td>Versão disponibilizada e resultados preliminares consolidados.</td></tr><tr><td>Relatório final</td><td>Resultados e evidências das frentes de teste.</td></tr></tbody></table>

A identificação dessas dependências permitirá construir o cronograma no próximo capítulo.

### 2.11.9. Resultado do planejamento

Ao final dessa etapa, a organização passa a possuir uma visão estruturada do projeto.

O que antes era apenas uma solicitação genérica — testar o novo ERP — transforma-se em uma iniciativa com:

- Objetivos definidos.
- Escopo delimitado.
- Requisitos identificados.
- Premissas e restrições registradas.
- Dependências conhecidas.
- Entregáveis estabelecidos.
- Critérios de aceitação identificados.
- Trabalho decomposto em uma EAP.

Ainda será necessário estimar o esforço, identificar os recursos necessários e elaborar o cronograma. Esses elementos serão aprofundados no próximo capítulo.

### 2.11.10. O que aprendemos com o Projeto Alfa?

O estudo de caso demonstra que um projeto de teste precisa ser estruturado antes de sua execução.

A definição dos objetivos estabelece a finalidade da iniciativa. O escopo delimita o trabalho. Os requisitos, premissas, restrições e dependências ajudam a compreender as condições existentes. Os entregáveis demonstram quais resultados deverão ser produzidos. A EAP organiza o trabalho em componentes menores e mais gerenciáveis.


Esses elementos formam a base para as próximas decisões de gerenciamento.

Um projeto bem estruturado não elimina os desafios, mas permite que a equipe compreenda melhor o trabalho, identifique lacunas e tenha uma referência para organizar as atividades.

## 2.12. Síntese do capítulo

O planejamento e a estruturação são etapas fundamentais para transformar uma necessidade de avaliação da qualidade em um projeto de teste organizado.

Ao longo deste capítulo, compreendemos que planejar não significa apenas elaborar documentos ou listar atividades. Significa estabelecer uma visão clara do trabalho necessário, dos resultados esperados e das condições que precisam ser consideradas para alcançar os objetivos.

Estudamos que:

- O planejamento permite organizar o trabalho e alinhar as expectativas dos envolvidos.
- Os objetivos estabelecem os resultados que o projeto de teste pretende alcançar.
- O escopo delimita quais produtos, funcionalidades, características e atividades serão contemplados.
- O escopo do produto e o escopo do projeto representam conceitos diferentes.
- A rastreabilidade permite relacionar requisitos, atividades de teste e evidências.
- Requisitos, premissas, restrições e dependências influenciam a estruturação do projeto e precisam ser identificados.
- Os entregáveis representam os resultados que deverão ser produzidos.
- Os critérios de aceitação estabelecem as condições para considerar um entregável adequado.
- Os critérios de conclusão dos testes ajudam a determinar quando as atividades podem ser encerradas.
- A EAP decompõe hierarquicamente o escopo total do projeto em componentes menores e mais gerenciáveis.
- O Dicionário da EAP complementa a estrutura com informações sobre os pacotes de trabalho.
- A decomposição precisa alcançar um nível de detalhamento que permita compreender, atribuir e acompanhar o trabalho.
- As dependências entre atividades precisam ser identificadas para apoiar a organização do projeto.
- Em ambientes ágeis, o planejamento pode ser progressivo e adaptado aos ciclos de desenvolvimento.

A principal mensagem deste capítulo é que não é possível gerenciar adequadamente um projeto de teste sem compreender e estruturar o trabalho que precisa ser realizado.

A definição de objetivos, escopo e entregáveis estabelece uma referência para as decisões posteriores. A EAP permite organizar o trabalho e preparar o caminho para a definição das estimativas, dos recursos e do cronograma.

No próximo capítulo, avançaremos nessa direção, estudando como dimensionar o esforço necessário, estimar a duração das atividades, identificar recursos e organizar o cronograma do projeto de teste.


#
