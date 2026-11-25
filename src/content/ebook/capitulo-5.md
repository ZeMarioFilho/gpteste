---
slug: capitulo-5
number: 5
title: "Capítulo 5 - Gerenciamento de Configuração, Mudanças e Releases"
sample: false
---

# 5. Gerenciamento de Configuração, Mudanças e Releases

_Controlando versões, ambientes e alterações para garantir a integridade e a rastreabilidade dos projetos de teste de software._

## 5.1. Introdução: como garantir que estamos testando a versão correta?

Imagine que a equipe de QA do Projeto Alfa esteja executando os testes do módulo financeiro de um ERP.

Durante a execução, os profissionais identificam uma falha no processamento de pagamentos. O defeito é registrado, encaminhado à equipe de desenvolvimento e, alguns dias depois, uma nova versão do sistema é disponibilizada com a correção.

A equipe de testes recebe a informação de que o problema foi corrigido e inicia os retestes. Entretanto, durante a execução, um profissional percebe que está utilizando uma versão diferente daquela que recebeu a correção.

Outro integrante da equipe está trabalhando em um ambiente que possui configurações distintas. Além disso, não existe um registro confiável de quais alterações foram incorporadas à versão disponibilizada.

Nesse cenário, algumas perguntas tornam-se fundamentais:

- Qual versão do sistema está sendo testada?
- Quais alterações foram incorporadas à nova versão?
- A correção do defeito foi realmente disponibilizada?
- O ambiente utilizado está configurado adequadamente?
- Os testes executados correspondem à versão registrada?
- É possível identificar quais requisitos, alterações e defeitos estão relacionados àquela entrega?

Essas perguntas demonstram que executar testes não é suficiente. É necessário assegurar que os elementos utilizados durante o trabalho estejam identificados, controlados e rastreáveis.

Em projetos de software, diferentes componentes são modificados continuamente. Código-fonte, documentos, scripts de automação, arquivos de configuração, estruturas de banco de dados, dados de teste e ambientes podem sofrer alterações ao longo do desenvolvimento.

Sem mecanismos adequados de controle, a equipe corre o risco de testar versões inconsistentes, repetir atividades, perder evidências, executar testes em ambientes inadequados ou disponibilizar produtos que não correspondem ao que foi efetivamente validado.

É nesse contexto que o gerenciamento de configuração assume papel fundamental. Além disso, as mudanças precisam ser avaliadas e controladas para que seus impactos sobre o projeto e o produto sejam compreendidos antes de sua implementação.

Por fim, o gerenciamento de releases organiza a preparação, a identificação e a disponibilização das versões do software, considerando os requisitos de qualidade e as condições necessárias para sua liberação.

Neste capítulo, estudaremos os fundamentos do gerenciamento de configuração, o controle de versões, a identificação de ambientes, o gerenciamento de mudanças, a rastreabilidade e o gerenciamento de releases.

Ao longo do conteúdo, continuaremos utilizando o Projeto Alfa para demonstrar como essas práticas podem ser aplicadas em uma iniciativa de teste de software.

**Reflexão inicial**

Uma equipe conclui os testes de uma versão do ERP e comunica que o produto está aprovado.

No dia seguinte, uma nova versão é disponibilizada com alterações no módulo financeiro, na integração bancária e na estrutura do banco de dados.

A organização decide utilizar essa nova versão em produção sem realizar uma avaliação adicional. A aprovação da versão anterior pode ser considerada válida para a nova versão?

- Quais informações precisam ser verificadas antes da liberação?
- Como identificar quais testes precisam ser repetidos?
- Quem deve avaliar os impactos das alterações?
- Como demonstrar que a versão liberada corresponde à versão efetivamente testada?

Essas questões serão discutidas ao longo deste capítulo.

## 5.2. Fundamentos do gerenciamento de configuração

O gerenciamento de configuração é uma disciplina responsável por identificar, organizar, controlar e acompanhar os elementos que compõem um produto ou sistema ao longo de seu ciclo de vida.

No desenvolvimento de software, esses elementos podem incluir código-fonte, documentos, requisitos, componentes, bibliotecas, scripts, arquivos de configuração, estruturas de dados, ferramentas e outros artefatos necessários à construção e à manutenção do produto.

No contexto dos projetos de teste, essa disciplina é especialmente importante porque os resultados das atividades dependem diretamente das versões dos componentes utilizados. Imagine que dois profissionais executem o mesmo caso de teste, mas utilizem versões diferentes do sistema. Os resultados podem ser distintos, não necessariamente porque um dos profissionais executou o procedimento incorretamente, mas porque os produtos avaliados não são equivalentes.

O gerenciamento de configuração procura reduzir esse tipo de inconsistência, estabelecendo mecanismos para identificar os elementos, registrar suas versões, controlar alterações e preservar a integridade das configurações utilizadas.

### 5.2.1. O que é um item de configuração?

Um item de configuração, também conhecido como Configuration Item (CI), é um elemento que foi selecionado para ser controlado dentro do processo de gerenciamento de configuração.

Nem todo arquivo ou componente precisa receber o mesmo nível de controle. A organização deve identificar quais elementos são relevantes para o produto e para a execução do projeto.

Em um projeto de teste, podem ser considerados itens de configuração:

- Código-fonte da aplicação.
- Documentos de requisitos.
- Casos e procedimentos de teste.
- Scripts de automação.
- Arquivos de configuração.
- Bibliotecas e componentes externos.
- Estruturas e scripts de banco de dados.
- Dados e massas de teste.
- Imagens de containers.
- Definições de infraestrutura.
- Documentação técnica.
- Evidências e relatórios de teste.

A seleção depende da complexidade do projeto, dos riscos envolvidos e das necessidades de

### 5.2.2. Identificação dos itens de configuração

Cada item de configuração precisa ser identificado de maneira que possa ser localizado e distinguido de outros elementos.

Essa identificação pode utilizar:

- Nome do item.
- Identificador único.
- Tipo ou categoria.
- Versão.
- Responsável.
- Data de criação ou atualização.
- Situação atual.
- Localização no repositório.
- Relacionamento com outros itens.

Exemplo:

<table><thead><tr><th>Identificador</th><th>Item de configuração</th><th>Versão</th><th>Responsável</th></tr></thead><tbody><tr><td>IC-001</td><td>Código do módulo financeiro</td><td>140</td><td>Desenvolvimento</td></tr><tr><td>IC-002</td><td>Casos de teste financeiros</td><td>12</td><td>QA</td></tr><tr><td>IC-003</td><td>Scripts de automação</td><td>21</td><td>Automação</td></tr><tr><td>IC-004</td><td>Estrutura do banco de dados</td><td>13</td><td>Banco de dados</td></tr><tr><td>IC-005</td><td>Configuração do ambiente de homologação</td><td>10</td><td>Infraestrutura</td></tr></tbody></table>

A identificação permite compreender quais elementos estão sendo utilizados e facilita o acompanhamento de suas alterações.

### 5.2.3. Baselines: estabelecendo uma referência controlada

Uma baseline, ou linha de base, representa um conjunto de itens de configuração formalmente identificado e estabelecido como referência para determinado momento do projeto.

Depois que uma baseline é definida, suas alterações precisam seguir os mecanismos de controle estabelecidos pela organização.

Isso não significa que o conteúdo nunca poderá mudar. Significa que as alterações devem ser identificadas, avaliadas, autorizadas e registradas.

Em projetos de teste, podem existir diferentes baselines.

Baseline de requisitos: Representa a versão dos requisitos que será utilizada como referência para planejar e executar os testes. Baseline de teste: Pode reunir os casos de teste, procedimentos, critérios e demais elementos aprovados para determinada etapa. Baseline de ambiente: Identifica a configuração de referência de um ambiente utilizado na execução dos testes. Baseline de produto: Representa uma configuração identificada do software, incluindo os componentes e versões que compõem determinada entrega. Exemplo: No Projeto Alfa, a equipe aprova uma baseline para os testes de homologação do módulo financeiro. Essa referência identifica:

- Versão da aplicação.
- Versão do banco de dados.
- Componentes utilizados.
- Casos de teste aprovados.
- Configurações do ambiente.
- Integrações necessárias.

Com isso, os resultados produzidos passam a estar associados a uma configuração conhecida.

### 5.2.4. Por que estabelecer baselines?

As baselines ajudam a:

- Evitar alterações não controladas.
- Preservar referências aprovadas.
- Identificar o conteúdo de uma entrega.
- Facilitar auditorias e rastreabilidade.
- Reproduzir condições de execução.
- Comparar versões.
- Identificar impactos de mudanças.
- Recuperar configurações anteriores quando necessário.

Sem uma referência controlada, torna-se difícil demonstrar exatamente qual configuração foi utilizada para produzir determinado resultado.

### 5.2.5. Biblioteca de configuração e repositórios

Os itens de configuração precisam ser armazenados em locais apropriados, com mecanismos de identificação, controle de acesso e histórico de alterações.

Esses locais podem incluir repositórios de código-fonte, sistemas de gestão documental, plataformas de automação, ferramentas de gestão de testes e repositórios de artefatos.

Exemplos de tecnologias utilizadas pelas organizações:

- Git.
- GitHub.
- GitLab.
- Bitbucket.
- Azure Repos.
- Repositórios de pacotes e artefatos.
- Sistemas de gestão documental.

A escolha da ferramenta depende da arquitetura tecnológica, das necessidades da equipe e das políticas da organização.

É importante compreender que uma ferramenta de versionamento não representa, isoladamente, todo o gerenciamento de configuração. O processo também envolve identificação dos itens, definição de responsabilidades, controle de alterações, auditoria e rastreabilidade.

## 5.3. Controle de versões em projetos de teste

O controle de versões permite acompanhar as diferentes alterações realizadas em arquivos, documentos, códigos e outros elementos do projeto.

No desenvolvimento de software, esse controle é especialmente importante porque diferentes profissionais podem trabalhar simultaneamente em partes distintas de uma aplicação. Sem mecanismos adequados, alterações podem ser sobrescritas, perdidas ou incorporadas de maneira inconsistente.

No contexto de testes, o controle de versões também precisa abranger os artefatos utilizados pela equipe de QA.

### 5.3.1. O que é controle de versões?

O controle de versões consiste em registrar e organizar as diferentes versões de um item, permitindo identificar alterações realizadas ao longo do tempo. Um sistema de controle de versões pode oferecer funcionalidades como:

- Histórico de alterações.
- Identificação dos responsáveis.
- Comparação entre versões.
- Recuperação de versões anteriores.
- Trabalho colaborativo.
- Criação de ramificações.
- Integração de alterações.
- Registro de conflitos.

Esses mecanismos contribuem para a integridade dos artefatos e para a organização do trabalho.

### 5.3.2. Versionamento de código e artefatos de teste

É comum associar o controle de versões apenas ao código-fonte. Entretanto, diversos artefatos relacionados aos testes também precisam ser versionados. Exemplos:

<table><thead><tr><th>Artefato</th><th>Importância do versionamento</th></tr></thead><tbody><tr><td>Código-fonte</td><td>Identificar as alterações realizadas no produto.</td></tr><tr><td>Casos de teste</td><td>Acompanhar mudanças nos cenários de avaliação.</td></tr><tr><td>Scripts de automação</td><td>Controlar a evolução dos testes automatizados.</td></tr><tr><td>Dados de teste</td><td>Preservar referências utilizadas nas execuções.</td></tr><tr><td>Arquivos de configuração</td><td>Identificar parâmetros e configurações dos ambientes.</td></tr><tr><td>Scripts de banco de dados</td><td>Controlar alterações na estrutura e nos dados.</td></tr><tr><td>Documentação</td><td>Acompanhar revisões e aprovações.</td></tr><tr><td>Relatórios</td><td>Relacionar resultados às versões avaliadas.</td></tr></tbody></table>

Imagine que um requisito do módulo financeiro seja alterado. Essa mudança pode exigir atualização do caso de teste, modificação do script de automação e revisão dos critérios de aceitação.

Quando esses elementos estão versionados e relacionados, a equipe consegue identificar quais artefatos precisam ser atualizados.

### 5.3.3. Numeração de versões

Uma organização precisa estabelecer critérios para identificar as versões de seus produtos e componentes. Uma convenção bastante conhecida é o Versionamento Semântico (Semantic Versioning), representado pelo formato: MAJOR.MINOR.PATCH

Exemplo: `2.4.1`

- MAJOR: alterações significativas que podem introduzir incompatibilidades.
- MINOR: inclusão de funcionalidades mantendo a compatibilidade prevista.
- PATCH: correções compatíveis com a versão anterior.

Imagine que o ERP esteja na versão 2.4.1.

Uma correção compatível pode resultar na versão 2.4.2.

A inclusão de uma funcionalidade compatível pode resultar na versão 2.5.0.

Uma alteração incompatível pode justificar a versão 3.0.0.

É importante observar que essa convenção não é obrigatória para todos os produtos. A organização deve definir uma política de versionamento adequada à sua realidade.

### 5.3.4. Branches e trabalho paralelo

Em sistemas de controle de versões distribuídos, como o Git, é possível criar ramificações, conhecidas como branches.

Uma branch permite desenvolver ou corrigir uma parte do sistema sem modificar imediatamente a linha principal de desenvolvimento.

Exemplo simplificado:

- Main: linha principal do código.
- Feature: desenvolvimento de uma nova funcionalidade.
- Release: preparação de uma versão.
- Hotfix: correção urgente de um problema identificado em uma versão já disponibilizada.

Esse modelo pode ajudar a organizar o trabalho de diferentes profissionais e equipes. Entretanto, o gerenciamento de branches precisa seguir convenções definidas pela organização. Se cada equipe utilizar estratégias diferentes sem alinhamento, podem surgir dificuldades de integração, conflitos e inconsistências entre versões.

### 5.3.5. Tags e identificação de versões

Uma tag permite marcar determinado ponto do histórico do repositório, facilitando a identificação de uma versão específica.

Por exemplo, uma equipe pode utilizar a tag v2.4.1 para identificar a versão disponibilizada para homologação.

Isso facilita relacionar:

- Código-fonte.
- Build produzido.
- Casos de teste executados.
- Defeitos registrados.
- Resultados obtidos.
- Decisão de liberação.

A identificação precisa ser preservada nos registros do projeto.

### 5.3.6. Versionamento e rastreabilidade

O controle de versões permite reconstruir o histórico dos artefatos e compreender como o produto evoluiu.

Considere a seguinte situação: Um defeito foi identificado na versão 2.4.1 do módulo financeiro. A equipe de desenvolvimento realizou uma correção e disponibilizou a versão 2.4.2.

Para garantir a rastreabilidade, a equipe precisa identificar:

- Qual defeito originou a alteração.
- Qual componente foi modificado.
- Quem realizou a alteração.
- Qual versão recebeu a correção.
- Qual build foi gerado.
- Quais testes foram executados.
- Qual foi o resultado do reteste.

Essa relação permite demonstrar que a correção foi incorporada e avaliada adequadamente.

## 5.4. Gerenciamento de ambientes de teste

A execução dos testes depende de ambientes que ofereçam condições adequadas para avaliar o software.

Esses ambientes podem envolver infraestrutura, servidores, bancos de dados, serviços externos, configurações, permissões, ferramentas e dados utilizados durante a execução. A ausência de controle pode provocar resultados inconsistentes e dificultar a identificação de falhas.

### 5.4.1. O que é um ambiente de teste?

Um ambiente de teste é uma configuração tecnológica utilizada para executar atividades de avaliação de software.

Pode incluir:

- Aplicação instalada.
- Banco de dados.
- Serviços e APIs.
- Servidores.
- Containers.
- Configurações de rede.
- Ferramentas de monitoramento.
- Dados de teste.
- Usuários e permissões.
- Integrações com outros sistemas.

A configuração precisa ser adequada ao tipo de teste que será realizado. Um ambiente destinado a testes funcionais pode apresentar características diferentes de um ambiente utilizado para testes de performance ou segurança.

### 5.4.2. Principais tipos de ambientes

As organizações podem utilizar diferentes ambientes ao longo do ciclo de desenvolvimento e teste.

<table><thead><tr><th>Ambiente</th><th>Finalidade principal</th></tr></thead><tbody><tr><td>Desenvolvimento</td><td>Construção e verificação inicial das funcionalidades.</td></tr><tr><td>Integração</td><td>Avaliação da comunicação entre componentes.</td></tr><tr><td>Teste ou QA</td><td>Execução de diferentes atividades de teste.</td></tr><tr><td>Homologação</td><td>Validação do produto conforme critérios definidos e participação dos responsáveis pelo negócio, quando aplicável.</td></tr><tr><td>Pré-produção</td><td>Simulação de condições próximas às de produção.</td></tr><tr><td>Produção</td><td>Disponibilização do sistema para utilização real.</td></tr></tbody></table>

A nomenclatura pode variar de uma organização para outra. Também é importante observar que nem todos os projetos possuem todos esses ambientes. A estrutura depende da arquitetura, da infraestrutura e do processo de desenvolvimento.

### 5.4.3. Diferença entre ambiente de teste e ambiente de produção

O ambiente de teste é utilizado para avaliar o comportamento do software em condições controladas. O ambiente de produção é utilizado para atender às necessidades reais dos usuários.

Embora os dois ambientes possam compartilhar características tecnológicas, eles não são necessariamente idênticos.

Diferenças de configuração, volume de dados, infraestrutura, integrações e permissões podem provocar comportamentos distintos. Por isso, é importante conhecer as diferenças e avaliar quais delas podem afetar os resultados dos testes.

### 5.4.4. Paridade entre ambientes

A paridade de ambientes representa o grau de semelhança entre as configurações utilizadas em diferentes etapas do ciclo de vida.

Quanto maior a diferença entre o ambiente de teste e o ambiente de produção, maior pode ser a possibilidade de determinados comportamentos não serem reproduzidos durante a avaliação.

Exemplo: O módulo financeiro do ERP apresenta funcionamento adequado em homologação, mas, após a implantação, começa a apresentar lentidão.

Uma investigação identifica que o ambiente de produção possui uma configuração de banco de dados diferente daquela utilizada nos testes.

A situação demonstra que a ausência de paridade pode comprometer a representatividade dos resultados. Isso não significa que todos os ambientes precisam ser absolutamente idênticos. Em alguns casos, custos e restrições técnicas tornam essa condição inviável. Entretanto, as diferenças relevantes devem ser identificadas, documentadas e consideradas na avaliação dos riscos.

### 5.4.5. Dados de teste e segurança

Os dados utilizados nos testes também precisam ser controlados. Em muitos projetos, a equipe precisa utilizar informações que representam situações reais de negócio. Entretanto, o uso inadequado de dados pessoais ou sensíveis pode produzir riscos de privacidade e segurança.

Boas práticas incluem:

- Utilizar dados sintéticos sempre que possível.
- Aplicar anonimização ou mascaramento quando apropriado.
- Controlar acessos.
- Evitar exposição desnecessária de informações pessoais.
- Registrar a origem e a finalidade dos dados.
- Respeitar as políticas de segurança e proteção de dados.
- Garantir que os dados sejam adequados aos cenários de teste.

A equipe precisa considerar os requisitos da Lei Geral de Proteção de Dados Pessoais (LGPD), quando aplicáveis.

### 5.4.6. Gestão de configuração dos ambientes

Os ambientes também devem possuir referências de configuração. É importante registrar:

- Versão da aplicação.
- Versão do banco de dados.
- Componentes instalados.
- Parâmetros de configuração.
- Serviços integrados.
- Recursos de infraestrutura.
- Dados utilizados.
- Responsáveis pela manutenção.
- Data da última atualização.

Essa documentação permite compreender as condições em que os testes foram executados e facilita a reprodução de resultados.

## 5.5. Builds e integração dos componentes

O processo de construção de software envolve transformar código-fonte e demais componentes em um artefato que possa ser executado, testado ou distribuído. Esse processo é conhecido como build.

O gerenciamento dos builds é importante porque a equipe precisa identificar qual conjunto de componentes foi utilizado para produzir determinada versão do sistema.

### 5.5.1. O que é um build?

Um build é o resultado de um processo de construção que reúne e prepara componentes do software para utilização em determinada etapa.

Dependendo da tecnologia, pode gerar:

- Arquivos executáveis.
- Pacotes de instalação.
- Imagens de containers.
- Bibliotecas.
- Pacotes de aplicação.
- Artefatos de distribuição.

Um mesmo projeto pode produzir diversos builds ao longo do desenvolvimento. Cada build precisa ser identificado e relacionado ao conjunto de componentes que o originou.

### 5.5.2. Identificação dos builds

Um build pode ser identificado por informações como:

- Número ou código de identificação.
- Versão do produto.
- Data de geração.
- Commit ou referência do código-fonte.
- Componentes incluídos.
- Resultado do processo de construção.
- Ambiente de destino.

Exemplo:

<table><thead><tr><th>Informação</th><th>Valor ilustrativo</th></tr></thead><tbody><tr><td>Produto</td><td>ERP Projeto Alfa</td></tr><tr><td>Versão</td><td>2.4.2</td></tr><tr><td>Build</td><td>202.611.015</td></tr><tr><td>Origem</td><td>Commit identificado no repositório</td></tr><tr><td>Ambiente de destino</td><td>Homologação</td></tr><tr><td>Situação</td><td>Disponível para testes</td></tr></tbody></table>

A identificação permite que a equipe saiba exatamente qual artefato está sendo avaliado.

### 5.5.3. Integração contínua (CI)

A Integração Contínua, ou Continuous Integration (CI), é uma prática de desenvolvimento na qual alterações são integradas frequentemente ao código principal, passando por processos automatizados de validação e construção. Esses processos podem incluir:

- Verificação de código.
- Compilação.
- Testes unitários.
- Análise estática.
- Verificação de dependências.
- Geração de artefatos.
- Publicação de resultados.

A integração contínua reduz o intervalo entre alterações e verificações, permitindo identificar problemas mais cedo.

### 5.5.4. Importância da CI para os testes

A integração contínua pode ampliar a frequência de execução dos testes automatizados. Por exemplo, sempre que uma alteração é incorporada ao repositório, o pipeline pode executar testes unitários e outras verificações automatizadas.

Caso ocorram falhas, a equipe recebe informações que ajudam a investigar o problema antes que ele avance para etapas posteriores. No Projeto Alfa, essa prática poderia ajudar a identificar rapidamente falhas introduzidas nas alterações do módulo financeiro.

Entretanto, a automação não elimina a necessidade de planejamento, análise de resultados e testes especializados. Testes de performance, segurança, integração complexa e homologação podem exigir condições específicas que não estejam presentes em todos os pipelines.

### 5.5.5. Relação entre build e resultado dos testes

O resultado de um teste precisa estar associado ao build utilizado. Imagine que um caso de teste seja aprovado na versão 2.4.1, mas reprovado na versão 2.4.2.

Sem identificar o build, a equipe pode ter dificuldades para compreender a origem da diferença. Por isso, os registros de execução devem permitir identificar:

- Qual build foi utilizado.
- Em qual ambiente o teste foi executado.
- Qual caso de teste foi aplicado.
- Qual resultado foi obtido.
- Qual defeito foi registrado, quando aplicável.

Essa relação fortalece a confiabilidade das evidências.

## 5.6. Gerenciamento de mudanças

Durante o ciclo de vida de um software, alterações são inevitáveis. Requisitos podem mudar, defeitos podem ser corrigidos, funcionalidades podem ser incorporadas e componentes tecnológicos podem precisar de atualização.

Entretanto, nem toda alteração deve ser implementada imediatamente. Uma mudança pode produzir impactos sobre o escopo, o cronograma, os custos, os recursos, os ambientes, a arquitetura e os resultados dos testes. O gerenciamento de mudanças procura assegurar que essas alterações sejam registradas, avaliadas, autorizadas, implementadas e acompanhadas de maneira controlada.

### 5.6.1. O que é uma mudança?

Uma mudança representa uma alteração proposta ou realizada em determinado elemento, processo, requisito, configuração ou componente do produto.

Em projetos de teste, podem existir mudanças relacionadas a:

- Requisitos funcionais.
- Requisitos não funcionais.
- Casos de teste.
- Escopo da avaliação.
- Cronograma.
- Recursos.
- Arquitetura do sistema.
- Código-fonte.
- Banco de dados.
- Configuração de ambientes.
- Ferramentas.
- Critérios de aceitação.

Uma mudança pode surgir de uma necessidade do negócio, de uma falha identificada, de uma decisão técnica ou de uma exigência externa.

### 5.6.2. Mudança não é necessariamente um problema

É importante compreender que mudanças não representam automaticamente falhas de planejamento.

Em projetos de software, novas informações podem surgir durante a execução. O produto pode evoluir, requisitos podem ser esclarecidos e oportunidades de melhoria podem ser identificadas.

O problema não está necessariamente na mudança, mas na ausência de avaliação e controle. Uma alteração implementada sem análise pode comprometer atividades que já foram concluídas ou produzir efeitos não previstos em outros componentes. Por isso, o gerenciamento de mudanças precisa equilibrar controle e capacidade de adaptação.

### 5.6.3. Solicitação de mudança

Uma mudança precisa ser registrada de maneira que sua finalidade e seus possíveis impactos possam ser compreendidos.

Uma solicitação de mudança pode conter:

<table><thead><tr><th>Campo</th><th>Finalidade</th></tr></thead><tbody><tr><td>Identificador</td><td>Identificar a solicitação.</td></tr><tr><td>Solicitante</td><td>Registrar quem propôs a alteração.</td></tr><tr><td>Data</td><td>Identificar quando foi registrada.</td></tr><tr><td>Descrição</td><td>Explicar o que precisa ser alterado.</td></tr><tr><td>Justificativa</td><td>Apresentar a razão da mudança.</td></tr><tr><td>Prioridade</td><td>Indicar sua urgência.</td></tr><tr><td>Impactos</td><td>Apontar consequências sobre o projeto e o produto.</td></tr><tr><td>Responsável pela análise</td><td>Identificar quem avaliará a solicitação.</td></tr><tr><td>Decisão</td><td>Registrar aprovação, rejeição ou necessidade de revisão.</td></tr><tr><td>Situação</td><td>Acompanhar o andamento.</td></tr></tbody></table>

O registro permite que a organização acompanhe a mudança desde sua solicitação até sua conclusão.

### 5.6.4. Análise de impacto

A análise de impacto procura compreender quais elementos serão afetados pela mudança proposta.

No contexto dos testes, essa avaliação precisa considerar tanto o produto quanto o projeto.

Uma alteração no cálculo de pagamentos, por exemplo, pode afetar:

- Requisitos financeiros.
- Código do módulo financeiro.
- Banco de dados.
- Integração bancária.
- Casos de teste.
- Scripts de automação.
- Testes de regressão.
- Cronograma.
- Recursos necessários.

A análise deve procurar identificar os relacionamentos entre os componentes e as atividades afetadas. Algumas perguntas importantes são:

- Qual necessidade justifica a mudança?
- Quais requisitos serão afetados?
- Quais componentes precisarão ser modificados?
- Quais testes deverão ser atualizados?
- Existe necessidade de executar testes de regressão?
- Será necessário preparar outro ambiente?
- A alteração afeta o cronograma?
- Existem novos riscos?
- Quais responsáveis precisam participar?
- Como será verificada a efetividade da mudança?

A análise de impacto ajuda a evitar que uma alteração aparentemente simples provoque consequências não consideradas.

### 5.6.5. Aprovação e autorização

Depois da análise, a solicitação precisa ser submetida ao mecanismo de decisão definido pela organização.

Dependendo do contexto, a aprovação pode envolver:

- Gerente do projeto.
- Responsável pelo produto.
- Líder de desenvolvimento.
- Gerente de testes.
- Responsável pela arquitetura.
- Segurança da informação.
- Representantes do negócio.
- Comitê de controle de mudanças.

Em organizações que utilizam um Comitê de Controle de Mudanças (Change Control Board — CCB), determinadas alterações podem ser submetidas à avaliação coletiva. O comitê analisa os impactos e decide se a mudança será aprovada, rejeitada, adiada ou devolvida para complementação.

Nem toda organização precisa de um comitê formal. O modelo de governança deve ser proporcional à complexidade e aos riscos envolvidos.

### 5.6.6. Implementação e validação

Uma mudança aprovada ainda precisa ser implementada e validada.

O processo pode envolver: 1.Planejamento da implementação. 2.Identificação dos componentes afetados. 3.Preparação do ambiente. 4.Execução da alteração. 5.Construção da nova versão. 6.Testes da alteração. 7.Testes de regressão. 8.Registro das evidências. 9.Atualização da documentação. 10.Encerramento da solicitação. A conclusão técnica da alteração não significa necessariamente que ela foi validada.

É necessário verificar se o resultado corresponde ao comportamento esperado e se não foram introduzidos problemas relevantes em outras partes do sistema.

### 5.6.7. Fluxo simplificado de gerenciamento de mudanças

Um fluxo de referência pode ser representado da seguinte maneira:

**Solicitação → Registro → Análise de impacto → Aprovação → Planejamento → Implementação** → Testes → Validação → Encerramento.

Em cada etapa, podem existir decisões e retornos. Por exemplo, uma solicitação pode ser rejeitada durante a análise ou devolvida ao solicitante para apresentar informações adicionais.

Da mesma forma, uma alteração implementada pode reprovar nos testes e precisar de correção antes do encerramento.

O fluxo deve ser documentado e adaptado aos processos da organização.

## 5.7. Relação entre mudanças e testes de regressão

Uma das principais consequências de uma alteração no software é a possibilidade de afetar funcionalidades que anteriormente apresentavam comportamento adequado. É nesse contexto que os testes de regressão assumem importância.

### 5.7.1. O que são testes de regressão?

Testes de regressão são realizados para verificar se alterações realizadas no software provocaram efeitos indesejados em funcionalidades que já haviam sido avaliadas. Esses testes procuram identificar se o comportamento anteriormente validado continua adequado depois de uma modificação.

Exemplo: A equipe de desenvolvimento altera o cálculo de descontos no módulo financeiro do Projeto Alfa.

Embora a mudança esteja relacionada ao cálculo de pagamentos, ela pode afetar outras funcionalidades, como:

- Emissão de notas.
- Conciliação financeira.
- Relatórios.
- Integração bancária.
- Atualização de contas a receber.

Por isso, a equipe precisa avaliar quais testes devem ser repetidos.

### 5.7.2. Reteste e teste de regressão são diferentes

Esses conceitos são frequentemente confundidos.

Reteste consiste em executar novamente um teste que anteriormente identificou uma falha, com o objetivo de verificar se a correção foi efetiva.

Teste de regressão procura identificar se a alteração provocou efeitos indesejados em outras funcionalidades ou comportamentos já avaliados.

Exemplo: Um defeito foi identificado no processamento de pagamentos. Depois da correção:

- O reteste verifica se o pagamento passou a ser processado corretamente.
- O teste de regressão verifica se outras operações financeiras continuam funcionando adequadamente.

As duas atividades podem ocorrer no mesmo ciclo de validação, mas possuem objetivos diferentes.

### 5.7.3. Seleção dos testes de regressão

Nem sempre é viável executar todos os testes após cada alteração.

A equipe pode selecionar os testes considerando:

- Componentes modificados.
- Dependências entre funcionalidades.
- Criticidade do negócio.
- Histórico de defeitos.
- Complexidade da alteração.
- Riscos associados.
- Cobertura existente.
- Recursos e prazo disponíveis.

Uma alteração em uma funcionalidade financeira crítica pode exigir uma regressão mais abrangente do que uma alteração isolada em um componente de baixo impacto.

A decisão precisa considerar os riscos do produto e as consequências potenciais da mudança.

### 5.7.4. Rastreabilidade entre mudanças e testes

A rastreabilidade permite relacionar uma solicitação de mudança aos requisitos, componentes, casos de teste, defeitos e resultados associados.

Exemplo:

<table><thead><tr><th>Elemento</th><th>Identificação</th></tr></thead><tbody><tr><td>Solicitação de mudança</td><td>SM-025</td></tr><tr><td>Requisito afetado</td><td>RF-014</td></tr><tr><td>Componente</td><td>Módulo financeiro</td></tr><tr><td>Defeito relacionado</td><td>DEF-032</td></tr><tr><td>Caso de reteste</td><td>CT-045</td></tr><tr><td>Testes de regressão</td><td>CT-046, CT-051 e CT-057</td></tr><tr><td>Versão validada</td><td>2.4.2</td></tr></tbody></table>

Essa relação permite demonstrar o que foi alterado, quais verificações foram realizadas e quais resultados foram obtidos.

## 5.8. Gerenciamento de releases

Uma release representa uma versão ou conjunto de componentes preparado para disponibilização em determinado contexto.

O gerenciamento de releases procura organizar a preparação, identificação, validação, autorização e disponibilização dessas versões.

Em projetos de teste, esse processo é importante porque a liberação de uma nova versão precisa considerar os resultados das avaliações realizadas, os riscos conhecidos e as condições necessárias para sua utilização.

### 5.8.1. O que é uma release?

Uma release é uma entrega identificada de um produto ou conjunto de componentes, disponibilizada para utilização, homologação, distribuição ou implantação.

Ela pode incluir:

- Código-fonte compilado.
- Pacotes de aplicação.
- Configurações.
- Scripts de banco de dados.
- Bibliotecas.
- Documentação.
- Instruções de instalação.
- Notas de versão.
- Informações sobre alterações.
- Evidências de validação.

Uma release precisa possuir identificação que permita distingui-la de outras entregas.

### 5.8.2. Diferença entre versão, build e release

Esses conceitos estão relacionados, mas não são equivalentes.

<table><thead><tr><th>Conceito</th><th>Significado</th><th>Exemplo</th></tr></thead><tbody><tr><td>Versão</td><td>Identificação de uma evolução do produto.</td><td>ERP 2.4.2</td></tr><tr><td>Build</td><td>Resultado de um processo de construção do software.</td><td>Build 2026.11.015</td></tr><tr><td>Release</td><td>Entrega preparada e identificada para disponibilização.</td><td>Release 2.4.2 para homologação.</td></tr></tbody></table>

Uma versão pode possuir diferentes builds durante o desenvolvimento. Um build pode ser utilizado em atividades internas de teste, sem necessariamente representar uma release aprovada. A release representa uma entrega organizada para determinado propósito, conforme os critérios estabelecidos pela organização.

### 5.8.3. Planejamento de releases

O planejamento de releases procura organizar quais funcionalidades, correções e componentes serão disponibilizados em determinada entrega.

Essa atividade precisa considerar:

- Escopo da entrega.
- Funcionalidades incluídas.
- Correções incorporadas.
- Dependências técnicas.
- Critérios de aceitação.
- Resultados dos testes.
- Riscos conhecidos.
- Recursos necessários.
- Data prevista.
- Plano de implantação.
- Estratégia de comunicação.
- Plano de reversão, quando aplicável.

No Projeto Alfa, por exemplo, a release 2.4.2 pode reunir correções relacionadas ao módulo financeiro e ajustes em integrações. Antes da liberação, a equipe precisa verificar se os componentes foram construídos corretamente, se as alterações foram testadas e se os critérios definidos foram atendidos.

### 5.8.4. Critérios de entrada e saída

Os critérios de entrada estabelecem as condições necessárias para iniciar determinada atividade ou etapa. Os critérios de saída estabelecem as condições que precisam ser atendidas para considerar uma atividade concluída.

Exemplos de critérios de entrada para uma etapa de homologação:

- Build identificado e disponibilizado.
- Ambiente preparado.
- Casos de teste aprovados.
- Dados necessários disponíveis.
- Requisitos e critérios de aceitação conhecidos.
- Acessos autorizados.

Exemplos de critérios de saída:

- Testes planejados executados conforme o escopo aprovado.
- Resultados registrados.
- Defeitos críticos tratados ou formalmente avaliados.
- Testes de regressão realizados conforme a estratégia definida.
- Evidências consolidadas.
- Riscos residuais comunicados.
- Decisão de homologação registrada.

Os critérios precisam ser definidos conforme o produto, o projeto e a política de qualidade da organização.

### 5.8.5. Go/No-Go: decisão de liberação

A decisão de disponibilizar uma versão pode ser representada pelos termos Go e No-Go.

Go: indica que existem condições suficientes para prosseguir com a liberação, considerando os critérios estabelecidos e os riscos aceitos. No-Go: indica que existem condições que impedem ou desaconselham a liberação naquele momento.

A decisão não deve considerar exclusivamente o percentual de testes aprovados.

É necessário avaliar:

- Defeitos críticos e de alta severidade.
- Cobertura das funcionalidades prioritárias.
- Resultados dos testes não funcionais.
- Estabilidade da versão.
- Riscos residuais.
- Requisitos legais e de segurança aplicáveis.
- Condições de implantação.
- Capacidade de suporte.
- Aprovações necessárias.

Uma versão pode apresentar elevado percentual de aprovação e ainda possuir um defeito crítico que inviabilize sua disponibilização.

Da mesma forma, um defeito de baixa severidade pode ser aceito mediante avaliação formal, desde que os responsáveis compreendam os impactos e assumam a decisão.

O profissional de testes fornece evidências e recomendações. A decisão final de liberação deve respeitar a governança e as responsabilidades definidas pela organização.

### 5.8.6. Notas de versão (Release Notes)

As notas de versão apresentam as principais informações sobre uma entrega.

Podem conter:

- Identificação da release.
- Data de disponibilização.
- Funcionalidades incluídas.
- Correções realizadas.
- Melhorias implementadas.
- Problemas conhecidos.
- Requisitos de instalação.
- Dependências.
- Instruções de atualização.
- Informações relevantes para os usuários.

Essas informações ajudam equipes técnicas e usuários a compreender o conteúdo da entrega.

### 5.8.7. Implantação e plano de reversão

A implantação representa a disponibilização da release no ambiente de destino.

Antes de sua realização, é importante avaliar os riscos e definir procedimentos para situações inesperadas.

Um plano de reversão, ou rollback, descreve como retornar a uma configuração anterior ou recuperar o serviço caso a implantação apresente problemas.

Esse planejamento pode envolver:

- Backup.
- Preservação da versão anterior.
- Procedimentos de restauração.
- Responsáveis pela execução.
- Critérios para acionar a reversão.
- Comunicação aos envolvidos.
- Verificações posteriores.

Nem toda implantação permite uma reversão simples. Alterações em bancos de dados, migrações e integrações podem exigir estratégias específicas.

Por isso, o plano deve ser construído considerando as características técnicas do produto.

## 5.9. Integração entre configuração, mudanças, testes e releases

O gerenciamento de configuração, o gerenciamento de mudanças e o gerenciamento de releases possuem responsabilidades distintas, mas precisam funcionar de maneira integrada.

O controle de configuração identifica os elementos e suas versões.

O gerenciamento de mudanças avalia e controla alterações.

O gerenciamento de releases organiza as entregas e sua disponibilização.

Os testes verificam se as alterações e os componentes atendem aos critérios estabelecidos.

Quando essas atividades não estão integradas, podem surgir inconsistências que comprometem a confiabilidade dos resultados.

### 5.9.1. Como as disciplinas se relacionam?

Considere uma alteração no módulo financeiro do ERP.

- A solicitação de mudança é registrada.
- Os requisitos e componentes afetados são identificados.
- A alteração é analisada e autorizada.
- Os itens de configuração são atualizados.
- A nova versão é construída.
- O build é disponibilizado no ambiente de teste.
- A equipe executa os testes previstos.
- Os defeitos encontrados são registrados.
- A versão é reavaliada após as correções.
- Os resultados são consolidados.
- A release é submetida à decisão de liberação.

Essa sequência demonstra que a qualidade da entrega depende da integração entre diferentes atividades.

### 5.9.2. Matriz de rastreabilidade

A matriz de rastreabilidade permite relacionar requisitos, mudanças, componentes, testes, defeitos e releases.

Exemplo:

<table><thead><tr><th>Requisito</th><th>Mudança</th><th>Componente</th><th>Testes</th><th>Defeitos</th><th>Release</th></tr></thead><tbody><tr><td>RF-014</td><td>SM-025</td><td>Módulo financeiro</td><td>CT-045, CT-046</td><td>DEF-032</td><td>2.4.2</td></tr><tr><td>RF-021</td><td>SM-026</td><td>Integração bancária</td><td>CT-052, CT-053</td><td>DEF-035</td><td>2.4.2</td></tr><tr><td>RF-030</td><td>SM-027</td><td>Relatórios</td><td>CT-061</td><td>DEF-041</td><td>243</td></tr></tbody></table>

A matriz permite responder perguntas como:

- Quais requisitos foram afetados por uma mudança?
- Quais testes precisam ser executados?
- Quais defeitos estão relacionados à alteração?
- Em qual release a correção foi incorporada?
- Quais requisitos foram efetivamente validados?

A rastreabilidade é especialmente importante em sistemas críticos, ambientes regulados e projetos que exigem evidências formais de validação.

### 5.9.3. Benefícios da integração

A integração entre essas disciplinas contribui para:

- Reduzir inconsistências entre versões.
- Evitar testes realizados em builds incorretos.
- Melhorar a rastreabilidade.
- Facilitar auditorias.
- Identificar impactos das mudanças.
- Organizar testes de regressão.
- Aumentar a confiabilidade das releases.
- Apoiar decisões de liberação.

Preservar evidências de qualidade.

## 5.10. Integração com DevOps e pipelines de entrega

A evolução das práticas de desenvolvimento e operação ampliou a importância da integração entre configuração, testes e releases.

Em ambientes que adotam DevOps, as equipes procuram reduzir o intervalo entre desenvolvimento, validação e disponibilização do software, promovendo colaboração e automação.

Nesse contexto, pipelines automatizados podem executar diferentes etapas de verificação e preparação das entregas.

### 5.10.1. O que é um pipeline?

Um pipeline representa uma sequência organizada de etapas automatizadas utilizadas para construir, verificar, empacotar e disponibilizar componentes de software.

Um pipeline pode incluir: 1.Obtenção do código-fonte. 2.Verificação de dependências. 3.Compilação. 4.Testes automatizados. 5.Análise estática. 6.Verificações de segurança. 7.Geração do artefato. 8.Publicação em repositório. 9.Implantação em ambiente. 10.Testes posteriores à implantação.

A sequência depende da tecnologia e das políticas adotadas pela organização.

### 5.10.2. CI/CD

A sigla CI/CD representa práticas de integração e entrega ou implantação contínuas.

Continuous Integration (CI) está relacionada à integração frequente das alterações e à execução automatizada de verificações.

Continuous Delivery procura manter o software em condições de ser disponibilizado, com etapas de liberação que podem depender de aprovação.

Continuous Deployment representa a disponibilização automatizada das alterações em produção quando os critérios definidos são atendidos.

Essas práticas possuem diferentes níveis de automação e controle.

Nem toda organização precisa adotar implantação contínua. Sistemas críticos podem exigir aprovações formais, janelas de implantação e avaliações adicionais de risco.

### 5.10.3. Papel dos testes no pipeline

Os testes podem ser distribuídos ao longo do pipeline, conforme suas características e custos de execução.

Exemplo:

<table><thead><tr><th>Etapa</th><th>Verificação</th></tr></thead><tbody><tr><td>Integração do código</td><td>Testes unitários e análise estática.</td></tr><tr><td>Construção do artefato</td><td>Verificação do build e dependências.</td></tr><tr><td>Ambiente de teste</td><td>Testes funcionais e de integração.</td></tr><tr><td>Pré-produção</td><td>Testes de regressão, performance e segurança, conforme necessário.</td></tr><tr><td>Pós-implantação</td><td>Testes de fumaça e verificações de funcionamento.</td></tr></tbody></table>

A estratégia precisa equilibrar velocidade, abrangência e confiabilidade.

Testes mais rápidos podem ser executados com maior frequência. Avaliações que exigem infraestrutura especializada podem ser realizadas em etapas específicas.

### 5.10.4. Automação e controle não são a mesma coisa

A automação pode executar tarefas de maneira rápida e repetível, mas não substitui a necessidade de governança.

Um pipeline pode disponibilizar automaticamente uma versão que contém uma configuração incorreta, caso os controles estejam inadequados.

Por isso, é necessário assegurar:

- Identificação dos artefatos.
- Controle de acesso.
- Registro das execuções.
- Critérios de aprovação.
- Rastreabilidade das alterações.
- Gestão de segredos e credenciais.
- Proteção dos ambientes.
- Possibilidade de auditoria.

A automação deve fortalecer o processo de controle, não eliminar a responsabilidade sobre as decisões.

## 5.11. Auditoria e conformidade do gerenciamento de configuração

Em determinados projetos, não basta que a equipe saiba que está utilizando a versão correta. É necessário demonstrar formalmente que os itens de configuração e as alterações foram controlados.

A auditoria de configuração procura verificar se os elementos identificados correspondem ao que foi aprovado e se os registros estão adequados.

### 5.11.1. Auditoria de configuração

Uma auditoria pode verificar:

- Se os itens de configuração estão identificados.
- Se as versões correspondem às referências aprovadas.
- Se as alterações foram autorizadas.
- Se os registros estão atualizados.
- Se os builds correspondem aos componentes previstos.
- Se os resultados dos testes estão associados às versões corretas.
- Se as releases possuem evidências de aprovação.

Essas verificações ajudam a identificar inconsistências e fortalecer a confiabilidade do processo.

### 5.11.2. Auditoria funcional e física

Em abordagens tradicionais de gerenciamento de configuração, podem ser consideradas duas perspectivas complementares.

- Auditoria funcional de configuração: Procura verificar se o item ou produto atende aos requisitos funcionais e às características aprovadas.
- Auditoria física de configuração: Procura verificar se os elementos físicos ou componentes da configuração correspondem à documentação, à identificação e às referências estabelecidas.

No contexto de software, essas verificações podem envolver a correspondência entre requisitos, funcionalidades, componentes, versões e artefatos disponibilizados.

### 5.11.3. Evidências e registros

A documentação de configuração e mudanças deve permitir reconstruir o histórico das decisões e alterações. Alguns exemplos de evidências:

- Registros de solicitações de mudança.
- Aprovações.
- Histórico de versões.
- Identificação de builds.
- Resultados de testes.
- Relatórios de homologação.
- Notas de versão.
- Registros de implantação.
- Relatórios de auditoria.
- Registros de reversão.

A necessidade de formalização depende do contexto e dos requisitos de governança do projeto.

Entretanto, mesmo em iniciativas menores, manter registros mínimos pode reduzir retrabalho e facilitar a investigação de problemas.

## 5.12. Estudo de caso: Projeto Alfa — Controle de configuração, mudanças e releases

Nos capítulos anteriores, acompanhamos o planejamento, o dimensionamento, a análise de riscos e o monitoramento do Projeto Alfa.

Agora, imagine que a empresa esteja se preparando para disponibilizar uma nova versão do ERP.

Durante os testes, foram identificados defeitos no módulo financeiro e na integração bancária. A equipe de desenvolvimento realizou correções e solicitou uma nova rodada de validação. Entretanto, a organização percebeu que precisava melhorar o controle sobre as versões e as alterações.

A equipe decidiu estruturar um processo de gerenciamento de configuração, mudanças e releases.

### 5.12.1. Identificação dos itens de configuração

Inicialmente, a equipe identifica os principais elementos que precisam ser controlados.

<table><thead><tr><th>ID</th><th>Item de configuração</th><th>Versão de referência</th></tr></thead><tbody><tr><td>IC-001</td><td>Código do ERP</td><td>2.4.1</td></tr><tr><td>IC-002</td><td>Banco de dados</td><td>1.3</td></tr><tr><td>IC-003</td><td>Casos de teste financeiros</td><td>1.2</td></tr><tr><td>IC-004</td><td>Scripts de automação</td><td>2.1</td></tr><tr><td>IC-005</td><td>Configuração de homologação</td><td>1.0</td></tr><tr><td>IC-006</td><td>Documentação de requisitos</td><td>1.5</td></tr><tr><td>IC-007</td><td>Integração bancária</td><td>1.1</td></tr></tbody></table>

Essa identificação permite compreender quais elementos compõem a configuração utilizada nos testes.

### 5.12.2. Registro de uma solicitação de mudança

Durante a execução, a equipe identifica um problema no cálculo de descontos do módulo financeiro. A área de negócio solicita uma alteração para adequar o comportamento do sistema. A solicitação recebe o identificador SM-025.

<table><thead><tr><th>Campo</th><th>Informação</th></tr></thead><tbody><tr><td>Identificador</td><td>SM-025</td></tr><tr><td>Solicitante</td><td>Representante do negócio</td></tr><tr><td>Componente</td><td>Módulo financeiro</td></tr><tr><td>Descrição</td><td>Ajustar o cálculo de descontos nas operações financeiras.</td></tr><tr><td>Justificativa</td><td>Corrigir divergências identificadas durante os testes.</td></tr><tr><td>Prioridade</td><td>Alta</td></tr><tr><td>Situação</td><td>Em análise</td></tr></tbody></table>

### 5.12.3. Análise de impacto

A equipe avalia os elementos afetados pela mudança. São identificados os seguintes impactos:

- Alteração no código do módulo financeiro.
- Revisão de requisito funcional.
- Atualização de casos de teste.
- Revisão de scripts automatizados.
- Necessidade de testes de regressão.
- Possível impacto na integração bancária.
- Atualização da documentação.

A equipe também avalia o esforço necessário e os efeitos sobre o cronograma.

### 5.12.4. Aprovação da mudança

A solicitação é submetida aos responsáveis definidos pelo processo da organização. Após análise, a mudança é aprovada, considerando sua relevância para as operações financeiras. A decisão é registrada e os responsáveis pela implementação são identificados.

### 5.12.5. Atualização da configuração

A equipe de desenvolvimento realiza a alteração e disponibiliza uma nova versão. A configuração passa a identificar:

- Código do ERP: versão 2.4.2.
- Banco de dados: versão 1.3.
- Casos de teste financeiros: versão 1.3.
- Scripts de automação: versão 2.2.
- Ambiente de homologação: configuração 1.0.

O build correspondente é gerado e identificado. A equipe registra qual versão e qual build serão utilizados na nova rodada de testes.

### 5.12.6. Execução dos testes

A equipe de QA realiza: 1.Reteste do defeito original. 2.Testes funcionais do cálculo de descontos. 3.Testes de integração bancária. 4.Testes de regressão nas funcionalidades relacionadas. 5.Registro das evidências. 6.Atualização da situação dos defeitos. Os resultados são associados à versão 2.4.2 e ao build identificado.

### 5.12.7. Avaliação da release

Depois da execução, a equipe consolida os resultados. A avaliação considera:

- Correção do defeito original.
- Resultado dos testes de regressão.
- Defeitos pendentes.
- Cobertura das funcionalidades afetadas.
- Riscos residuais.
- Integridade dos componentes.
- Condições de implantação.

Caso os critérios de liberação sejam atendidos, a release poderá ser submetida à aprovação. Caso existam problemas impeditivos, a versão deverá retornar para correção e nova validação.

### 5.12.8. Exemplo de registro da release

<table><thead><tr><th>Informação</th><th>Valor</th></tr></thead><tbody><tr><td>Produto</td><td>ERP Projeto Alfa</td></tr><tr><td>Release</td><td>2.4.2</td></tr><tr><td>Build</td><td>2026.11.015</td></tr><tr><td>Objetivo</td><td>Correções do módulo financeiro e ajustes de integração.</td></tr><tr><td>Ambiente de validação</td><td>Homologação</td></tr><tr><td>Mudanças relacionadas</td><td>SM-025</td></tr><tr><td>Testes executados</td><td>Funcionais, integração e regressão.</td></tr><tr><td>Situação dos testes</td><td>Concluídos, conforme evidências registradas.</td></tr><tr><td>Decisão</td><td>Submetida à avaliação de liberação.</td></tr></tbody></table>

O registro demonstra que a release está relacionada a uma configuração identificada, a uma mudança aprovada e a um conjunto de testes executados.

### 5.12.9. O que aconteceria se uma nova alteração fosse incorporada?

Imagine que, depois da homologação, a equipe de desenvolvimento realize uma alteração adicional no módulo financeiro.

Mesmo que a mudança pareça pequena, a equipe precisa avaliar seus impactos. A aprovação anterior não deve ser automaticamente considerada válida para uma configuração que foi modificada.

Será necessário verificar:

- Qual componente foi alterado.
- Qual versão recebeu a mudança.
- Se o build foi atualizado.
- Quais testes foram afetados.
- Se existe necessidade de regressão.
- Se a decisão de liberação precisa ser reavaliada.

Essa análise evita que uma versão aprovada seja modificada sem a devida validação.

### 5.12.10. O que aprendemos com o Projeto Alfa?

O estudo de caso demonstra que o gerenciamento de configuração, mudanças e releases precisa funcionar de maneira integrada.

A equipe não deve apenas receber uma nova versão e começar a testar.

É necessário identificar sua origem, conhecer os componentes incluídos, verificar as alterações realizadas e definir quais atividades de validação serão necessárias.

Também aprendemos que a rastreabilidade permite relacionar requisitos, mudanças, componentes, testes, defeitos e releases. Essas informações ajudam a demonstrar o que foi modificado, o que foi avaliado e quais condições foram consideradas na decisão de disponibilização.

O principal aprendizado é que não basta saber que uma versão foi testada. É necessário saber exatamente qual versão foi testada, quais alterações ela contém e quais evidências sustentam sua liberação.

## 5.13. Síntese do capítulo

O gerenciamento de configuração, mudanças e releases é fundamental para manter a integridade dos produtos e a confiabilidade das atividades de teste.

Neste capítulo, estudamos como identificar e controlar os itens de configuração, estabelecer baselines, acompanhar versões e organizar os ambientes utilizados durante a execução.

Também compreendemos que o gerenciamento de mudanças procura assegurar que alterações sejam registradas, analisadas, autorizadas, implementadas e validadas de maneira controlada.

Aprendemos que os testes de regressão possuem papel importante após alterações, pois ajudam a identificar efeitos indesejados em funcionalidades anteriormente avaliadas.

Além disso, estudamos o gerenciamento de releases, a identificação de builds, os critérios de entrada e saída, a decisão de liberação e a preparação de implantações.

Por fim, analisamos como essas práticas se integram aos pipelines de CI/CD, às atividades de auditoria e à rastreabilidade.

Ao longo do Projeto Alfa, observamos que o controle de configuração permite identificar a versão correta do sistema, enquanto o gerenciamento de mudanças organiza as alterações e o gerenciamento de releases estrutura a disponibilização das entregas.

Essas práticas contribuem para reduzir inconsistências, facilitar investigações e assegurar que as decisões de liberação sejam sustentadas por informações confiáveis.

**Principais conceitos**

<table><thead><tr><th>Conceito</th><th>Aplicação</th></tr></thead><tbody><tr><td>Item de configuração</td><td>Identificar elementos que precisam ser controlados.</td></tr><tr><td>Baseline</td><td>Estabelecer uma referência formal de configuração.</td></tr><tr><td>Controle de versões</td><td>Acompanhar a evolução dos artefatos.</td></tr><tr><td>Branch</td><td>Organizar alterações e desenvolvimento paralelo.</td></tr><tr><td>Ambiente de teste</td><td>Oferecer condições para executar avaliações.</td></tr><tr><td>Build</td><td>Identificar o resultado do processo de construção.</td></tr><tr><td>Gerenciamento de mudanças</td><td>Avaliar e controlar alterações.</td></tr><tr><td>Análise de impacto</td><td>Identificar elementos e atividades afetados.</td></tr><tr><td>Teste de reteste</td><td>Verificar se uma correção foi efetiva.</td></tr><tr><td>Teste de regressão</td><td>Avaliar possíveis efeitos colaterais de alterações.</td></tr><tr><td>Release</td><td>Organizar uma entrega identificada do produto.</td></tr><tr><td>Go/No-Go</td><td>Apoiar a decisão de liberação.</td></tr><tr><td>CI/CD</td><td>Integrar construção, verificação e disponibilização.</td></tr><tr><td>Rastreabilidade</td><td>Relacionar requisitos, mudanças, testes e entregas.</td></tr></tbody></table>

**Conexão com o próximo capítulo**

No próximo capítulo, avançaremos para execução, monitoramento, governança e melhoria contínua.

Depois de estudar como planejar, dimensionar, acompanhar riscos e controlar configurações e mudanças, precisamos compreender como consolidar essas práticas em um modelo de governança, avaliar a maturidade dos processos e promover melhorias sustentáveis.
