---
slug: capitulo-6
number: 6
title: "Capítulo 6 - Execução, Monitoramento, Governança e Melhoria Contínua"
sample: false
---

# 6. Execução, Monitoramento, Governança e Melhoria Contínua

_Transformando planejamento em resultados, acompanhando a qualidade das entregas e desenvolvendo processos de teste cada vez mais eficientes._

## 6.1. Introdução: planejar é importante, mas executar e controlar é fundamental

Nos capítulos anteriores, acompanhamos a construção do planejamento de um projeto de teste de software. Aprendemos a definir objetivos, delimitar escopo, organizar atividades, elaborar estimativas, dimensionar equipes, construir cronogramas, identificar riscos e estabelecer mecanismos de controle de configuração e mudanças.

Entretanto, existe uma questão fundamental: como garantir que tudo aquilo que foi planejado esteja realmente acontecendo?

Imagine que a equipe do Projeto Alfa tenha aprovado um planejamento para testar os módulos financeiro, compras, vendas, estoque, clientes e relatórios de um novo ERP.

O cronograma foi elaborado, os profissionais foram alocados, os ambientes foram preparados e os casos de teste foram definidos.

A execução começa, mas, depois de algumas semanas, surgem situações inesperadas:

- A preparação do ambiente de integração está atrasada.
- A equipe de desenvolvimento ainda não disponibilizou algumas funcionalidades.
- A quantidade de defeitos encontrados é superior à estimada.
- Os testes automatizados apresentam instabilidade.
- Um profissional essencial foi deslocado para outra iniciativa.
- O cronograma começa a apresentar desvios.
- A área de negócio solicita alterações nas prioridades.
- A data prevista para homologação permanece a mesma.

Nesse momento, o planejamento deixa de ser apenas um documento de referência e passa a ser um instrumento de gestão.

O responsável pelo projeto precisa compreender o que está acontecendo, identificar as causas dos desvios, avaliar os impactos, negociar prioridades, comunicar os envolvidos e tomar decisões.

É justamente nesse contexto que entram a execução, o monitoramento, o controle e a governança dos projetos de teste.

A execução transforma o planejamento em atividades concretas. O monitoramento acompanha o desempenho dessas atividades. O controle permite agir quando os resultados se afastam do esperado. A governança estabelece responsabilidades, critérios de decisão e mecanismos de acompanhamento. A melhoria contínua procura transformar as experiências adquiridas em evolução dos processos.

Essas dimensões precisam funcionar de maneira integrada.

Neste capítulo, estudaremos como organizar a execução de um projeto de teste, acompanhar o trabalho da equipe, tratar desvios, comunicar resultados, integrar testes a ambientes ágeis e DevOps, estabelecer mecanismos de governança e desenvolver uma cultura de melhoria contínua. Ao final, retomaremos o Projeto Alfa para consolidar os conhecimentos desenvolvidos ao longo do e-book.

**Reflexão inicial**

Um projeto de teste apresenta 80% das atividades concluídas, mas ainda possui defeitos críticos em funcionalidades financeiras. O cronograma indica que a homologação deve começar em três dias.

O gerente do projeto precisa decidir como agir.

- O percentual de atividades concluídas é suficiente para considerar o projeto bem-sucedido?
- É possível iniciar a homologação mesmo com defeitos críticos pendentes?
- Quais informações precisam ser analisadas antes de tomar uma decisão?
- Quem deve participar dessa decisão?
- Como comunicar a situação aos responsáveis pelo negócio?

A reflexão demonstra que gerenciar um projeto de teste não significa apenas acompanhar tarefas. Significa interpretar informações, compreender consequências e tomar decisões fundamentadas.

## 6.2. Da preparação à execução do projeto de teste

A execução representa a etapa em que as atividades planejadas começam a ser realizadas para produzir os resultados esperados.

Em um projeto de teste, essa etapa envolve coordenar pessoas, processos, ambientes, ferramentas e informações para verificar se o software atende aos requisitos e aos critérios de qualidade estabelecidos.

Entretanto, iniciar a execução não significa simplesmente distribuir tarefas e solicitar que os profissionais comecem a testar.

É necessário garantir que existam condições adequadas para o trabalho.

### 6.2.1. Preparação para a execução

Antes de iniciar as atividades, a equipe deve verificar se os principais elementos necessários estão disponíveis. Entre eles:

- Escopo e objetivos conhecidos.
- Requisitos e critérios de aceitação compreendidos.
- Casos de teste preparados.
- Profissionais designados.
- Responsabilidades definidas.
- Ambientes disponíveis.
- Dados de teste preparados.
- Ferramentas acessíveis.
- Versão do software identificada.
- Dependências conhecidas.
- Critérios de entrada estabelecidos.

Essa verificação reduz a possibilidade de iniciar atividades sem as condições mínimas necessárias. Imagine que os profissionais do Projeto Alfa estejam preparados para executar os testes de integração bancária, mas o serviço externo ainda não esteja disponível.

Nesse cenário, iniciar a atividade sem uma alternativa pode produzir ociosidade, retrabalho ou registros de execução inconsistentes.

O gerente precisa identificar a dependência e decidir como reorganizar o trabalho.

### 6.2.2. Critérios de entrada e saída

Os critérios de entrada e saída ajudam a determinar quando uma atividade ou etapa pode começar e quando pode ser considerada concluída. Os critérios de entrada definem as condições mínimas para iniciar uma atividade. Exemplos:

- Ambiente preparado.
- Versão disponibilizada.
- Dados de teste disponíveis.
- Casos de teste revisados.
- Acessos autorizados.
- Requisitos conhecidos.

Os critérios de saída definem as condições necessárias para concluir uma atividade ou etapa. Exemplos:

- Casos de teste previstos executados.
- Resultados registrados.
- Defeitos classificados.
- Evidências armazenadas.
- Critérios de aceitação avaliados.
- Pendências comunicadas.
- Riscos residuais registrados.

É importante compreender que a conclusão de uma atividade não significa necessariamente que todos os testes foram aprovados. Uma etapa pode ser encerrada com defeitos conhecidos, desde que essa condição esteja registrada e tenha sido avaliada conforme os critérios de decisão do projeto.

### 6.2.3. Organização da execução

A execução precisa seguir uma organização que permita distribuir e acompanhar o trabalho. O responsável pelo projeto deve considerar:

- Prioridade das atividades.
- Disponibilidade dos profissionais.
- Dependências.
- Criticidade das funcionalidades.
- Recursos tecnológicos.
- Prazos.
- Riscos identificados.
- Resultados esperados.

No Projeto Alfa, por exemplo, pode ser necessário priorizar os testes do módulo financeiro antes dos testes de relatórios, considerando o impacto de eventuais falhas sobre as operações da empresa. Essa decisão não significa que os relatórios sejam irrelevantes. Significa que os recursos disponíveis precisam ser direcionados de acordo com as prioridades e os riscos do produto.

### 6.2.4. Acompanhamento diário da execução

O acompanhamento frequente permite identificar problemas antes que eles se tornem críticos. A equipe pode utilizar reuniões rápidas, quadros de acompanhamento, sistemas de gestão de testes e ferramentas de gerenciamento de atividades. O objetivo não é criar reuniões desnecessárias, mas manter uma visão atualizada sobre:

- O que foi concluído.
- O que está em andamento.
- O que ainda precisa ser iniciado.
- Quais impedimentos existem.
- Quais dependências estão pendentes.
- Quais decisões precisam ser tomadas.

A frequência do acompanhamento deve ser compatível com a duração, a complexidade e o ritmo do projeto. Em uma iniciativa com entregas frequentes, pode ser necessário acompanhar as atividades diariamente. Em projetos menos dinâmicos, outras frequências podem ser suficientes.

## 6.3. Monitoramento e controle do projeto de teste

Monitorar significa acompanhar o desempenho do projeto e comparar os resultados obtidos com aquilo que foi planejado.

Controlar significa avaliar as diferenças identificadas e tomar medidas para manter o projeto alinhado aos seus objetivos.

As duas atividades são complementares. O monitoramento fornece informações. O controle transforma essas informações em decisões e ações.

### 6.3.1. Monitoramento não é apenas verificar tarefas

Um erro comum é considerar que o monitoramento de um projeto consiste apenas em verificar se as atividades estão concluídas. Entretanto, um projeto de teste pode apresentar muitas tarefas finalizadas e ainda assim estar distante dos resultados esperados.

Imagine que a equipe tenha executado 90% dos casos de teste, mas os 10% restantes estejam relacionados às funcionalidades mais críticas do ERP. O percentual de execução pode transmitir uma impressão positiva, mas não representa necessariamente a situação real da qualidade do produto.

Por isso, o acompanhamento precisa considerar diferentes dimensões:

- Progresso das atividades.
- Cumprimento do cronograma.
- Consumo de esforço.
- Disponibilidade dos recursos.
- Resultados dos testes.
- Situação dos defeitos.
- Cobertura dos requisitos.
- Riscos e impedimentos.
- Qualidade das entregas.
- Satisfação dos envolvidos.

O monitoramento deve oferecer uma visão equilibrada do projeto.

### 6.3.2. Comparação entre planejado e realizado

Uma das práticas fundamentais do controle é comparar o desempenho real com a referência estabelecida no planejamento.

Essa comparação permite identificar desvios e avaliar suas consequências. Exemplo simplificado do Projeto Alfa:

<table>
<thead><tr><th>Indicador</th><th>Planejado</th><th>Realizado</th><th>Situação</th></tr></thead>
<tbody>
<tr><td>Casos de teste executados</td><td>200</td><td>160</td><td>Abaixo do planejado</td></tr>
<tr><td>Horas consumidas</td><td>320 h</td><td>350 h</td><td>Acima do planejado</td></tr>
<tr><td>Defeitos críticos pendentes</td><td>0</td><td>3</td><td>Atenção necessária</td></tr>
<tr><td>Módulos validados</td><td>4</td><td>3</td><td>Atraso</td></tr>
<tr><td>Ambiente de integração</td><td>Disponível</td><td>Parcialmente disponível</td><td>Impedimento</td></tr>
</tbody>
</table>

A análise demonstra que o projeto apresenta dificuldades em diferentes dimensões. O problema não está apenas na quantidade de casos executados. O consumo de esforço também está acima da previsão, existem defeitos críticos pendentes e o ambiente não está completamente disponível.

O responsável precisa investigar as causas e avaliar os impactos combinados.

### 6.3.3. Identificação de desvios

Um desvio ocorre quando o desempenho observado se afasta da referência planejada ou dos critérios estabelecidos.

Exemplos:

- Atividade concluída depois da data prevista.
- Esforço superior ao estimado.
- Ambiente indisponível.
- Entregável incompleto.
- Quantidade de defeitos acima do esperado.
- Cobertura insuficiente.
- Recurso indisponível.
- Dependência externa não atendida.

A identificação do desvio é apenas o primeiro passo.

É necessário compreender sua causa, avaliar sua gravidade e determinar quais ações precisam ser realizadas.

### 6.3.4. Causa, consequência e ação

Para tratar um desvio adequadamente, é importante separar três elementos:

**Causa:** o motivo que provocou a situação.

**Consequência:** o efeito produzido sobre o projeto ou produto.

**Ação:** a medida necessária para corrigir, reduzir ou controlar o impacto.

Exemplo:

<table>
<thead><tr><th>Elemento</th><th>Situação</th></tr></thead>
<tbody>
<tr><td>Desvio</td><td>Atraso nos testes de integração.</td></tr>
<tr><td>Causa</td><td>Serviço externo ainda não disponibilizado.</td></tr>
<tr><td>Consequência</td><td>Atividades dependentes não podem ser concluídas.</td></tr>
<tr><td>Ação</td><td>Negociar a disponibilização, utilizar ambiente simulado quando tecnicamente viável e reorganizar atividades independentes.</td></tr>
</tbody>
</table>

Essa separação evita que a equipe tente resolver apenas os sintomas do problema.

### 6.3.5. Ações corretivas, preventivas e de contingência

O gerenciamento de um projeto pode exigir diferentes tipos de ação.

**Ação corretiva**

Procura eliminar ou reduzir a causa de um desvio já identificado. Exemplo: reorganizar a equipe para recuperar o atraso provocado por uma estimativa inadequada.

**Ação preventiva**

Procura reduzir a possibilidade de ocorrência de uma situação indesejada. Exemplo: estabelecer uma verificação antecipada da disponibilidade dos ambientes antes de iniciar os testes.

**Ação de contingência**

Representa uma resposta planejada ou adotada diante da ocorrência de uma situação de risco. Exemplo: utilizar um serviço simulado quando uma integração externa estiver indisponível, desde que essa alternativa seja tecnicamente adequada e não comprometa a validade dos testes planejados.

A escolha da ação depende da natureza do problema e dos impactos envolvidos.

### 6.3.6. Controle integrado de mudanças

Quando uma ação de recuperação altera escopo, cronograma, recursos ou referências aprovadas, pode ser necessário submeter a proposta ao processo de gerenciamento de mudanças.

Por exemplo, aumentar a equipe de testes, ampliar o prazo ou retirar funcionalidades do escopo pode exigir avaliação e autorização.

O gerente não deve modificar referências importantes do projeto informalmente.

O controle integrado permite que as decisões sejam avaliadas considerando seus impactos sobre o conjunto do projeto.

## 6.4. Gestão de defeitos durante a execução

A gestão de defeitos é uma atividade importante para organizar, acompanhar e controlar as falhas identificadas durante os testes.

Um defeito registrado precisa ser compreendido, classificado, encaminhado, corrigido quando aplicável e validado pela equipe responsável.

Sem um processo organizado, a equipe pode perder informações, duplicar registros, priorizar incorretamente as correções ou deixar problemas importantes sem tratamento.

### 6.4.1. O que é um defeito?

Um defeito representa uma imperfeição ou falha em um componente ou produto que pode provocar um comportamento diferente daquele esperado.

Em projetos de teste, um defeito pode ser identificado quando o comportamento observado não corresponde ao requisito, à regra de negócio ou ao critério de aceitação estabelecido.

Exemplo: No Projeto Alfa, o sistema deveria impedir o processamento de um pagamento quando o saldo disponível fosse insuficiente.

Durante os testes, a equipe identifica que o sistema permite concluir a operação mesmo sem saldo suficiente. O comportamento observado diverge da regra de negócio e precisa ser registrado para análise.

### 6.4.2. Ciclo de vida de um defeito

O ciclo de vida representa os estados pelos quais um defeito pode passar desde sua identificação até seu encerramento. Um fluxo simplificado pode ser:

**Novo → Em análise → Atribuído → Em correção → Corrigido → Em reteste → Encerrado.**

Entretanto, o fluxo pode variar conforme a ferramenta e o processo adotado. Outras situações também podem ocorrer:

- Rejeitado.
- Duplicado.
- Não reproduzido.
- Adiado.
- Reaberto.
- Não será corrigido.

Exemplo: Um defeito é registrado pela equipe de QA. O desenvolvedor analisa o problema, confirma sua ocorrência e realiza a correção.

Depois da disponibilização da nova versão, o profissional de testes executa novamente o cenário. Se o comportamento esperado for observado, o defeito poderá ser encerrado. Caso contrário, poderá ser reaberto.

### 6.4.3. Informações necessárias no registro de defeitos

Um registro precisa conter informações suficientes para permitir a compreensão e a reprodução do problema.

Entre os campos mais comuns:

<table>
<thead><tr><th>Campo</th><th>Finalidade</th></tr></thead>
<tbody>
<tr><td>Identificador</td><td>Localizar o defeito.</td></tr>
<tr><td>Título</td><td>Resumir o problema.</td></tr>
<tr><td>Descrição</td><td>Explicar o comportamento observado.</td></tr>
<tr><td>Ambiente</td><td>Identificar onde ocorreu.</td></tr>
<tr><td>Versão/build</td><td>Registrar a configuração utilizada.</td></tr>
<tr><td>Passos para reprodução</td><td>Permitir repetir o cenário.</td></tr>
<tr><td>Resultado esperado</td><td>Informar o comportamento correto.</td></tr>
<tr><td>Resultado observado</td><td>Descrever o comportamento identificado.</td></tr>
<tr><td>Evidências</td><td>Apresentar imagens, logs ou outros registros.</td></tr>
<tr><td>Severidade</td><td>Indicar a gravidade técnica ou funcional.</td></tr>
<tr><td>Prioridade</td><td>Indicar a urgência de tratamento.</td></tr>
<tr><td>Responsável</td><td>Identificar quem analisará ou corrigirá.</td></tr>
<tr><td>Situação</td><td>Acompanhar o ciclo de vida.</td></tr>
</tbody>
</table>

Essas informações ajudam a reduzir dúvidas e agilizar a comunicação entre QA e desenvolvimento.

### 6.4.4. Severidade e prioridade

Severidade e prioridade são conceitos relacionados, mas diferentes.

Severidade representa o grau de impacto do defeito sobre o funcionamento do sistema.

Prioridade representa a urgência ou a ordem em que o defeito deve ser tratado.

Exemplo: Um defeito que impede o processamento de pagamentos pode apresentar alta severidade e alta prioridade.

Já um problema visual em uma funcionalidade pouco utilizada pode apresentar baixa severidade e prioridade reduzida.

Entretanto, essa relação não é automática.

Um defeito de severidade moderada pode receber prioridade elevada quando está relacionado a uma demonstração importante, obrigação contratual ou necessidade operacional imediata. A classificação deve considerar critérios estabelecidos pela organização.

### 6.4.5. Acompanhamento da fila de defeitos

O gerente de testes precisa acompanhar a situação dos defeitos para compreender se a equipe está conseguindo tratar os problemas identificados.

Algumas perguntas importantes:

- Quantos defeitos estão abertos?
- Quantos são críticos?
- Quantos estão aguardando correção?
- Quantos foram corrigidos e aguardam reteste?
- Quantos foram reabertos?
- Quais módulos concentram mais defeitos?
- Existem defeitos antigos sem tratamento?
- A equipe de desenvolvimento está conseguindo absorver as correções?

Essas informações ajudam a identificar tendências e avaliar se a situação do projeto está melhorando ou piorando.

É importante evitar interpretações simplistas. Um aumento na quantidade de defeitos identificados pode representar uma piora do produto, mas também pode indicar maior cobertura ou melhor capacidade de detecção da equipe.

Os números precisam ser interpretados em conjunto com o contexto.

## 6.5. Relatórios, indicadores e comunicação dos resultados

O monitoramento só produz valor quando as informações são organizadas e comunicadas de maneira adequada.

Um projeto pode possuir muitos dados, mas, se eles não forem transformados em informações compreensíveis, os responsáveis terão dificuldade para tomar decisões.

O gerente precisa adaptar a comunicação aos diferentes públicos envolvidos.

### 6.5.1. Relatórios de acompanhamento

Um relatório de acompanhamento deve apresentar uma visão objetiva da situação do projeto.

Pode conter:

- Identificação do projeto.
- Período de referência.
- Situação geral.
- Atividades concluídas.
- Atividades em andamento.
- Progresso em relação ao planejamento.
- Indicadores relevantes.
- Defeitos e riscos importantes.
- Desvios identificados.
- Ações corretivas ou preventivas.
- Decisões pendentes.
- Próximos passos.

A profundidade do relatório depende do público e da finalidade.

Um relatório técnico pode apresentar detalhes de execução, enquanto um relatório gerencial deve destacar os aspectos que exigem atenção ou decisão.

### 6.5.2. Indicadores para apoiar decisões

Os indicadores estudados no Capítulo 4 podem ser utilizados durante o acompanhamento. Alguns exemplos:

<table>
<thead><tr><th>Dimensão</th><th>Indicador</th><th>O que permite acompanhar</th></tr></thead>
<tbody>
<tr><td>Execução</td><td>Percentual de testes executados</td><td>Progresso da execução.</td></tr>
<tr><td>Cobertura</td><td>Percentual de requisitos cobertos</td><td>Abrangência das avaliações.</td></tr>
<tr><td>Defeitos</td><td>Defeitos abertos por severidade</td><td>Situação dos problemas identificados.</td></tr>
<tr><td>Prazo</td><td>Desvio do cronograma</td><td>Diferença entre planejado e realizado.</td></tr>
<tr><td>Esforço</td><td>Horas consumidas versus estimadas</td><td>Consumo dos recursos.</td></tr>
<tr><td>Qualidade</td><td>Taxa de aprovação dos testes</td><td>Resultado das execuções realizadas.</td></tr>
<tr><td>Eficiência</td><td>Testes automatizados executados com sucesso</td><td>Comportamento da automação.</td></tr>
</tbody>
</table>

O indicador deve ser interpretado de acordo com seu contexto.

Por exemplo, uma taxa elevada de aprovação não garante, isoladamente, que o produto esteja pronto para produção.

É necessário considerar a cobertura, a criticidade dos cenários, os defeitos pendentes e os riscos conhecidos.

### 6.5.3. Dashboard de acompanhamento

Um dashboard reúne informações importantes em uma visão consolidada.

Pode apresentar:

- Progresso geral do projeto.
- Situação por módulo.
- Casos de teste planejados e executados.
- Taxa de aprovação.
- Defeitos por severidade.
- Atividades atrasadas.
- Consumo de esforço.
- Riscos prioritários.
- Situação dos ambientes.

O objetivo é facilitar a identificação de tendências, problemas e necessidades de decisão. Um dashboard não substitui a análise gerencial. Ele apresenta informações que precisam ser interpretadas.

### 6.5.4. Comunicação para diferentes públicos

A comunicação deve considerar as necessidades de cada grupo de stakeholders. Equipe técnica Precisa de informações detalhadas sobre atividades, defeitos, ambientes, impedimentos e prioridades.

**Gerência de projetos:** Precisa compreender o desempenho, os desvios, os recursos, os riscos e as necessidades de decisão.

**Área de negócio:** Precisa conhecer os impactos sobre funcionalidades, processos operacionais, critérios de aceitação e condições de disponibilização.

**Alta gestão:** Precisa de uma visão executiva sobre resultados, riscos relevantes, impactos, decisões necessárias e perspectivas do projeto.

A mesma informação pode ser apresentada de maneiras diferentes, sem perder sua precisão.

### 6.5.5. Comunicação de problemas e decisões

Uma comunicação gerencial eficiente não deve apresentar apenas o problema.

Sempre que possível, deve incluir: 1.O que aconteceu. 2.Qual a causa conhecida ou hipótese investigada. 3.Qual o impacto sobre o projeto. 4.Quais alternativas existem. 5.Qual a recomendação da equipe. 6.Qual decisão precisa ser tomada. 7.Qual o prazo necessário para a decisão.

Exemplo:

**Situação:** o ambiente de integração bancária não foi disponibilizado na data prevista.

**Impacto:** os testes de integração não podem ser concluídos conforme o cronograma.

**Alternativas:** negociar nova data de disponibilização ou utilizar uma simulação técnica, caso ela seja adequada aos objetivos dos testes.

**Recomendação:** reorganizar as atividades independentes e estabelecer uma nova data para os testes que dependem da integração real.

**Decisão necessária:** aprovação da reprogramação das atividades e alinhamento com os responsáveis pela integração.

Essa estrutura torna a comunicação mais objetiva e orientada à decisão.

## 6.6. Gestão de stakeholders e tomada de decisão

Os stakeholders são pessoas, grupos ou organizações que podem influenciar o projeto, ser influenciados por ele ou perceber-se afetados por suas decisões e resultados.

Em projetos de teste, a gestão desses envolvidos é importante porque a qualidade do produto não depende exclusivamente da equipe de QA.

Desenvolvimento, infraestrutura, segurança, arquitetura, negócio, gestão e usuários podem participar de diferentes etapas.

### 6.6.1. Identificação dos stakeholders

No Projeto Alfa, alguns stakeholders relevantes são:

- Patrocinador do projeto.
- Gerente do projeto.
- Gerente ou líder de testes.
- Equipe de QA.
- Equipe de desenvolvimento.
- Equipe de infraestrutura.
- Responsáveis pelo banco de dados.
- Segurança da informação.
- Product Owner ou representante do produto.
- Usuários-chave.
- Fornecedores e parceiros de integração.

Cada grupo possui interesses e responsabilidades diferentes.

### 6.6.2. Expectativas e responsabilidades

A gestão dos stakeholders procura compreender essas expectativas e estabelecer formas adequadas de participação e comunicação.

Exemplo:

<table>
<thead><tr><th>Stakeholder</th><th>Interesse principal</th><th>Participação</th></tr></thead>
<tbody>
<tr><td>Patrocinador</td><td>Resultado, prazo e investimento</td><td>Decisões estratégicas.</td></tr>
<tr><td>Gerente do projeto</td><td>Entrega e desempenho</td><td>Coordenação e controle.</td></tr>
<tr><td>Gerente de testes</td><td>Qualidade e execução</td><td>Estratégia e acompanhamento dos testes.</td></tr>
<tr><td>Desenvolvimento</td><td>Correção e evolução do produto</td><td>Implementação e suporte técnico.</td></tr>
<tr><td>Infraestrutura</td><td>Disponibilidade dos ambientes</td><td>Preparação e sustentação.</td></tr>
<tr><td>Negócio</td><td>Atendimento às necessidades operacionais</td><td>Validação e aceitação.</td></tr>
<tr><td>Usuários-chave</td><td>Adequação às atividades reais</td><td>Homologação e feedback.</td></tr>
</tbody>
</table>

A definição de responsabilidades evita lacunas e reduz conflitos.

### 6.6.3. Tomada de decisão baseada em evidências

Decisões importantes não devem ser tomadas apenas com base em percepções individuais. Sempre que possível, devem utilizar evidências produzidas durante o projeto.

Exemplos:

- Resultados de testes.
- Histórico de defeitos.
- Indicadores de execução.
- Relatórios de riscos.
- Registros de mudanças.
- Situação do cronograma.
- Evidências de homologação.
- Resultados de auditorias.

O responsável precisa interpretar essas informações considerando os objetivos e as restrições do projeto.

### 6.6.4. Gestão de conflitos

Projetos de teste podem apresentar conflitos de interesse. A equipe de negócio pode pressionar pela liberação de uma funcionalidade, enquanto QA identifica problemas relevantes.

A equipe de desenvolvimento pode considerar determinado defeito pouco importante, enquanto o negócio entende que ele compromete uma operação essencial.

Nessas situações, o gerente precisa promover uma avaliação baseada em critérios objetivos. Algumas práticas ajudam:

- Estabelecer critérios de aceitação previamente.
- Definir responsabilidades de decisão.
- Registrar divergências.
- Apresentar evidências.
- Avaliar impactos e riscos.
- Negociar alternativas.
- Formalizar decisões.

O objetivo não é eliminar divergências, mas criar condições para que sejam tratadas de maneira transparente e responsável.

## 6.7. Gestão de projetos de teste em ambientes ágeis

Os projetos de software podem utilizar diferentes abordagens de desenvolvimento e gestão.

Em ambientes ágeis, as equipes trabalham com entregas incrementais, ciclos curtos de desenvolvimento e feedback frequente.

Nesse contexto, as atividades de teste precisam estar integradas ao fluxo de trabalho. Como os alunos já estudaram Gestão Ágil de Projetos em disciplina anterior, nosso foco será compreender como aplicar os princípios ágeis ao gerenciamento das atividades de teste, sem repetir o estudo dos frameworks.

### 6.7.1. Testes integrados ao ciclo de desenvolvimento

Em uma abordagem incremental, as atividades de teste podem ocorrer continuamente, acompanhando a evolução das funcionalidades. Em vez de concentrar toda a avaliação no final do projeto, a equipe procura validar as entregas desde as primeiras etapas.

Isso permite identificar problemas mais cedo e obter feedback frequente. No Projeto Alfa, por exemplo, a equipe pode organizar as validações por módulo:

- Primeiro, funcionalidades de cadastro.
- Depois, operações de compras.
- Em seguida, vendas e estoque.
- Posteriormente, integrações financeiras.
- Por fim, relatórios e funcionalidades integradas.

A sequência depende das prioridades, das dependências e dos riscos.

### 6.7.2. Planejamento contínuo

Em ambientes ágeis, o planejamento não acontece apenas no início do projeto. À medida que novas informações surgem, as equipes revisam prioridades, atividades, estimativas e objetivos.

A gestão dos testes precisa acompanhar essa dinâmica. Isso pode envolver:

- Revisão dos cenários de teste.
- Atualização das prioridades.
- Reavaliação dos riscos.
- Ajuste da capacidade da equipe.
- Planejamento de regressão.
- Atualização dos critérios de aceitação.
- Reorganização das atividades.

O controle continua sendo necessário, mas precisa ser compatível com a frequência das mudanças.

### 6.7.3. Colaboração entre desenvolvimento e QA

A qualidade não deve ser responsabilidade exclusiva de uma equipe isolada. Desenvolvedores, profissionais de teste, responsáveis pelo produto e demais envolvidos precisam colaborar para compreender os requisitos, antecipar problemas e validar as entregas.

Essa colaboração pode ocorrer por meio de:

- Revisões de requisitos.
- Discussões sobre critérios de aceitação.
- Planejamento conjunto.
- Revisão de código.
- Testes exploratórios.
- Análise de defeitos.
- Demonstrações de funcionalidades.
- Retrospectivas.

A participação antecipada de QA contribui para reduzir ambiguidades e identificar riscos antes da implementação.

### 6.7.4. Critérios de qualidade nas entregas incrementais

Cada incremento precisa atender a critérios definidos para ser considerado concluído. Esses critérios podem incluir:

- Requisitos implementados.
- Testes previstos executados.
- Defeitos impeditivos tratados.
- Revisões realizadas.
- Documentação atualizada.
- Evidências registradas.
- Critérios de aceitação atendidos.

Esses critérios ajudam a evitar que funcionalidades sejam consideradas concluídas apenas porque foram desenvolvidas.

## 6.8. Integração com DevOps e entrega contínua

O DevOps amplia a colaboração entre desenvolvimento e operações, promovendo automação, integração e feedback contínuo.

Em projetos de teste, essa abordagem permite incorporar verificações de qualidade ao fluxo de construção e disponibilização do software.

O tema já foi introduzido nos capítulos anteriores. Aqui, o foco será compreender como o gerenciamento do projeto utiliza essas práticas para acompanhar a execução e governar as entregas.

### 6.8.1. Testes ao longo do pipeline

Em um ambiente com CI/CD, diferentes verificações podem ser executadas automaticamente.

Exemplo de fluxo:

**Alteração no código → Build → Testes unitários → Testes de integração → Análises de segurança → Testes funcionais → Homologação → Liberação.**

A sequência pode variar conforme o produto.

O gerente de testes precisa compreender quais etapas estão automatizadas, quais dependem de intervenção humana e quais condições precisam ser atendidas antes da progressão.

### 6.8.2. Feedback rápido

Uma das contribuições dos pipelines automatizados é fornecer feedback em intervalos menores.

Se uma alteração provocar falha em um teste automatizado, a equipe pode receber a informação rapidamente.

Isso facilita a investigação e reduz o tempo entre a introdução e a identificação do problema.

Entretanto, a rapidez só produz benefícios quando os resultados são analisados e as falhas recebem tratamento adequado.

### 6.8.3. Monitoramento das automações

A automação também precisa ser acompanhada.

Alguns indicadores podem ajudar:

- Quantidade de testes automatizados.
- Taxa de sucesso das execuções.
- Tempo de execução.
- Frequência de falhas.
- Testes instáveis.
- Cobertura dos fluxos prioritários.
- Tempo de identificação de falhas.

Um teste automatizado instável, por exemplo, pode produzir resultados inconsistentes e comprometer a confiança no pipeline.

A equipe precisa diferenciar falhas reais do produto de problemas na própria automação ou no ambiente.

### 6.8.4. Automação como iniciativa gerenciada

A implantação de automação de testes também pode ser tratada como um projeto.

É necessário definir:

- Objetivos.
- Escopo.
- Ferramentas.
- Recursos.
- Competências.
- Critérios de sucesso.
- Estratégia de manutenção.
- Indicadores.
- Riscos.
- Benefícios esperados.

Automatizar uma grande quantidade de testes não representa necessariamente um resultado positivo.

A automação precisa produzir benefícios concretos, como redução de esforço repetitivo, ampliação da frequência de execução, maior consistência ou aceleração do feedback.

Além disso, scripts precisam ser mantidos à medida que o produto evolui.

## 6.9. Governança de projetos de teste

A governança estabelece estruturas, responsabilidades, políticas, critérios e mecanismos de acompanhamento que orientam a gestão e a tomada de decisão.

Enquanto o gerenciamento está relacionado à condução das atividades para alcançar os objetivos do projeto, a governança estabelece as condições para que essas atividades sejam conduzidas de maneira alinhada às necessidades da organização.

Em projetos de teste, a governança procura assegurar que as decisões relacionadas à qualidade sejam transparentes, rastreáveis e coerentes com os objetivos institucionais.

### 6.9.1. O que é governança de testes?

A governança de testes representa o conjunto de mecanismos utilizados para orientar, supervisionar e controlar as atividades de teste dentro da organização.

Pode envolver:

- Políticas de qualidade.
- Diretrizes de teste.
- Padrões e procedimentos.
- Papéis e responsabilidades.
- Critérios de aprovação.
- Indicadores corporativos.
- Gestão de riscos.
- Auditorias.
- Gestão de ferramentas.
- Capacitação.
- Avaliação de maturidade.
- Melhoria contínua.

A governança não deve ser confundida com burocracia. Seu propósito é estabelecer clareza, consistência e responsabilidade, mantendo os controles proporcionais à complexidade e aos riscos.

### 6.9.2. Governança e gerenciamento: diferenças

<table>
<thead><tr><th>Aspecto</th><th>Gerenciamento do projeto</th><th>Governança</th></tr></thead>
<tbody>
<tr><td>Foco</td><td>Conduzir as atividades do projeto.</td><td>Estabelecer diretrizes e mecanismos de supervisão.</td></tr>
<tr><td>Horizonte</td><td>Objetivos e entregas da iniciativa.</td><td>Alinhamento com os objetivos organizacionais.</td></tr>
<tr><td>Responsabilidade</td><td>Gerente e equipe do projeto.</td><td>Estruturas e responsáveis definidos pela organização.</td></tr>
<tr><td>Decisões</td><td>Operacionais e táticas.</td><td>Estratégicas, normativas e de supervisão.</td></tr>
<tr><td>Exemplos</td><td>Cronograma, recursos e execução.</td><td>Políticas, padrões, indicadores e auditorias.</td></tr>
</tbody>
</table>

As duas dimensões são complementares.

Uma organização pode possuir um bom gerenciamento em determinado projeto, mas ainda apresentar problemas de governança quando não existem políticas comuns, critérios de decisão ou mecanismos de supervisão.

### 6.9.3. Estruturas de governança

A organização pode estabelecer diferentes estruturas para orientar as atividades de teste.

Exemplos:

**Comitê de qualidade:** Responsável por acompanhar indicadores, discutir problemas relevantes e avaliar iniciativas de melhoria.

**Escritório de gerenciamento de projetos (EGP/PMO):** Pode estabelecer padrões de gestão, acompanhar projetos, consolidar informações e apoiar a governança das iniciativas.

**Área de qualidade ou QA**

Pode definir diretrizes técnicas, práticas de teste, padrões de documentação e critérios de avaliação.

**Comitê de mudanças**

Pode avaliar alterações relevantes que afetem configurações, escopo, riscos ou releases.

A estrutura adotada depende do porte, da complexidade e da maturidade da organização.

### 6.9.4. Políticas e padrões

Uma política de testes pode estabelecer princípios gerais que orientam as atividades da organização.

Exemplos:

- Necessidade de planejamento de testes.
- Critérios mínimos de documentação.
- Requisitos de rastreabilidade.
- Padrões de classificação de defeitos.
- Critérios de aprovação.
- Regras de utilização de ambientes.
- Diretrizes de automação.
- Requisitos de segurança.
- Procedimentos de homologação.

Os padrões devem ser aplicáveis à realidade da organização e revisados periodicamente.

### 6.9.5. Governança e conformidade

Em determinadas organizações, os projetos precisam atender a requisitos legais, contratuais, regulatórios ou institucionais.

Nesses casos, a governança precisa assegurar que as atividades sejam executadas conforme as obrigações aplicáveis.

Isso pode exigir:

- Registros formais.
- Evidências de execução.
- Aprovações.
- Rastreabilidade.
- Controle de acesso.
- Auditorias.
- Políticas de segurança.
- Proteção de dados.
- Gestão de fornecedores.

A conformidade não deve ser tratada apenas como uma etapa documental no final do projeto. Ela precisa estar incorporada aos processos desde o planejamento.

## 6.10. Maturidade dos processos de teste

A maturidade representa o grau de desenvolvimento, padronização, controle e capacidade de melhoria dos processos de uma organização.

Uma organização com processos pouco maduros pode depender excessivamente de esforços individuais e apresentar resultados inconsistentes.

À medida que evolui, tende a estabelecer práticas mais padronizadas, indicadores, mecanismos de controle e ações estruturadas de melhoria.

### 6.10.1. Por que avaliar a maturidade?

A avaliação de maturidade ajuda a compreender como os processos de teste estão organizados e quais aspectos precisam evoluir.

Pode permitir identificar:

- Ausência de planejamento.
- Falta de padronização.
- Baixa rastreabilidade.
- Dependência de pessoas específicas.
- Uso inadequado de ferramentas.
- Ausência de indicadores.
- Deficiências de gestão de defeitos.
- Baixa integração entre desenvolvimento e QA.
- Falta de governança.
- Ausência de melhoria sistemática.

A avaliação não deve ser utilizada apenas para atribuir uma nota à organização.

Seu principal objetivo é identificar oportunidades de evolução.

### 6.10.2. Evolução da maturidade

Uma representação didática simplificada pode considerar cinco estágios:

<table>
<thead><tr><th>Nível</th><th>Característica</th><th>Exemplo</th></tr></thead>
<tbody>
<tr><td>1 — Inicial</td><td>Atividades pouco estruturadas e dependentes de iniciativas individuais.</td><td>Testes realizados sem planejamento consistente.</td></tr>
<tr><td>2 — Gerenciado</td><td>Projetos possuem planejamento e acompanhamento básico.</td><td>Existem responsáveis, cronogramas e registros.</td></tr>
<tr><td>3 — Definido</td><td>Processos são documentados e padronizados.</td><td>A organização possui diretrizes comuns de teste.</td></tr>
<tr><td>4 — Gerenciado quantitativamente</td><td>Indicadores são utilizados para controlar o desempenho.</td><td>Resultados são analisados com base em dados.</td></tr>
<tr><td>5 — Em otimização</td><td>A melhoria contínua é incorporada à gestão.</td><td>Processos são revisados sistematicamente.</td></tr>
</tbody>
</table>

Essa classificação é uma representação didática inspirada em modelos de maturidade. Não deve ser confundida com a escala oficial de um modelo específico.

### 6.10.3. TMMi — Test Maturity Model Integration

O Test Maturity Model Integration (TMMi) é um modelo de referência voltado à avaliação e à melhoria dos processos de teste.

O modelo organiza práticas em níveis de maturidade e aborda áreas relacionadas à gestão, ao planejamento, ao monitoramento, à definição dos processos e à otimização das atividades de teste.

Seu propósito é apoiar organizações que desejam evoluir sistematicamente suas práticas de qualidade.

O TMMi pode ser utilizado como referência para:

- Avaliar a situação atual.
- Identificar lacunas.
- Estabelecer prioridades.
- Definir iniciativas de melhoria.
- Acompanhar a evolução.
- Fortalecer a governança.

A adoção de um modelo de maturidade deve considerar os objetivos e a capacidade da organização. Não é necessário implementar todas as práticas de uma só vez. A evolução pode ocorrer por etapas.

### 6.10.4. Maturidade não é quantidade de ferramentas

Uma organização pode utilizar diversas ferramentas de automação, gestão de testes e monitoramento, mas ainda apresentar processos pouco maduros.

A maturidade depende da forma como as práticas são estabelecidas, executadas, controladas e aprimoradas. Ferramentas podem apoiar a evolução, mas não substituem:

- Processos definidos.
- Responsabilidades claras.
- Competências.
- Comunicação.
- Indicadores.
- Governança.
- Aprendizado organizacional.

## 6.11. Melhoria contínua dos processos de teste

A melhoria contínua representa um esforço sistemático para identificar oportunidades, analisar resultados e implementar mudanças que aumentem a eficiência e a efetividade dos processos.

Em projetos de teste, essa prática permite aprender com os resultados e evitar que os mesmos problemas se repitam em iniciativas futuras. A melhoria não deve ocorrer apenas quando existe uma falha grave. Ela pode ser estimulada continuamente por meio da análise de dados, feedbacks, revisões e experiências das equipes.

### 6.11.1. O que pode ser melhorado?

Existem diferentes dimensões que podem ser objeto de melhoria:

- Planejamento.
- Estimativas.
- Organização das equipes.
- Execução dos testes.
- Gestão de defeitos.
- Automação.
- Preparação dos ambientes.
- Comunicação.
- Rastreabilidade.
- Gestão de riscos.
- Governança.
- Capacitação profissional.

Exemplo: No Projeto Alfa, a equipe identifica que os testes de integração atrasaram repetidamente porque a preparação dos ambientes começava muito próxima da data de execução.

A partir dessa constatação, a organização pode revisar seu processo de planejamento e estabelecer uma atividade antecipada de verificação da infraestrutura. Essa melhoria pode beneficiar outros projetos.

### 6.11.2. Ciclo PDCA

O ciclo PDCA é uma abordagem conhecida para organizar a melhoria contínua. É composto por quatro etapas:

**Plan — Planejar:** Identificar o problema, analisar suas causas e definir o que precisa ser melhorado.

**Do — Executar:** Implementar a melhoria em uma escala ou contexto adequado.

**Check — Verificar:** Avaliar os resultados obtidos e comparar com os objetivos estabelecidos.

**Act — Agir:** Padronizar a melhoria quando os resultados forem satisfatórios ou revisar a abordagem quando os resultados não forem os esperados.

Exemplo no Projeto Alfa:

<table>
<thead><tr><th>Etapa</th><th>Aplicação</th></tr></thead>
<tbody>
<tr><td>Plan</td><td>Identificar atrasos recorrentes na preparação dos ambientes.</td></tr>
<tr><td>Do</td><td>Implantar uma verificação antecipada da infraestrutura.</td></tr>
<tr><td>Check</td><td>Comparar os atrasos antes e depois da mudança.</td></tr>
<tr><td>Act</td><td>Incorporar a prática ao processo padrão, caso os resultados sejam positivos.</td></tr>
</tbody>
</table>

O PDCA pode ser aplicado tanto em processos operacionais quanto em iniciativas de melhoria organizacional.

### 6.11.3. Análise de causa raiz

Uma melhoria consistente depende da compreensão das causas dos problemas. Resolver apenas o sintoma pode fazer com que a situação volte a ocorrer.

A análise de causa raiz procura identificar os fatores que contribuíram para determinado problema. Uma técnica conhecida é o método dos 5 Porquês.

Exemplo: Problema: os testes de integração começaram com atraso. 1.Por quê? O ambiente não estava disponível. 2.Por quê? A configuração não foi concluída. 3.Por quê? A solicitação de infraestrutura foi realizada tarde. 4.Por quê? A dependência não foi identificada durante o planejamento. 5.Por quê? O processo de planejamento não possuía uma verificação obrigatória das dependências

- de infraestrutura.

A análise indica que o problema não foi apenas a indisponibilidade do ambiente. Existe uma oportunidade de melhorar o processo de planejamento.

O método é uma ferramenta de investigação e não deve ser utilizado de maneira mecânica. Problemas complexos podem possuir múltiplas causas.

### 6.11.4. Lições aprendidas

As lições aprendidas representam conhecimentos obtidos durante a execução de uma iniciativa e que podem contribuir para projetos futuros.

Podem envolver:

- Práticas que funcionaram bem.
- Problemas recorrentes.
- Decisões inadequadas.
- Riscos não identificados.
- Estimativas imprecisas.
- Dependências não consideradas.
- Dificuldades de comunicação.
- Oportunidades de automação.
- Melhorias nos processos.

O registro precisa ser organizado e acessível.

Uma lição aprendida que permanece apenas na memória de um profissional pode desaparecer quando ele deixa a equipe ou muda de função.

### 6.11.5. Retrospectivas

As retrospectivas são momentos estruturados de reflexão sobre o trabalho realizado.

Podem ser utilizadas para discutir:

- O que funcionou bem?
- O que poderia ter sido melhor?
- Quais dificuldades ocorreram?
- O que aprendemos?
- O que devemos manter?
- O que precisamos mudar?

As retrospectivas devem estimular um ambiente de confiança, no qual os participantes possam apresentar dificuldades sem que a atividade se transforme em busca por culpados.

O foco deve estar na melhoria do processo e na construção de soluções.

### 6.11.6. Plano de melhoria

As oportunidades identificadas precisam ser transformadas em ações concretas.

Um plano de melhoria pode conter:

<table>
<thead><tr><th>Campo</th><th>Descrição</th></tr></thead>
<tbody>
<tr><td>Oportunidade</td><td>Situação que precisa evoluir.</td></tr>
<tr><td>Causa identificada</td><td>Motivo principal do problema.</td></tr>
<tr><td>Ação proposta</td><td>O que será realizado.</td></tr>
<tr><td>Responsável</td><td>Quem conduzirá a ação.</td></tr>
<tr><td>Prazo</td><td>Quando deverá ser concluída.</td></tr>
<tr><td>Indicador</td><td>Como será avaliado o resultado.</td></tr>
<tr><td>Situação</td><td>Acompanhamento da implementação.</td></tr>
</tbody>
</table>

A melhoria precisa ser acompanhada para verificar se produziu o resultado esperado. Não basta registrar recomendações. É necessário verificar se foram implementadas e se trouxeram benefícios.

## 6.12. O papel do gerente de projetos na condução da qualidade

Ao longo dos capítulos, estudamos diversas ferramentas, técnicas e práticas relacionadas à gestão de projetos de teste.

Entretanto, é importante compreender que o resultado depende também da capacidade de integrar pessoas, informações e decisões. O gerente de projetos possui papel importante nessa articulação.

### 6.12.1. Responsabilidades durante a execução

Entre suas principais responsabilidades estão:

- Coordenar as atividades planejadas.
- Acompanhar o cronograma.
- Monitorar recursos.
- Avaliar riscos e impedimentos.
- Facilitar a comunicação.
- Apoiar a resolução de conflitos.
- Acompanhar os resultados.
- Promover decisões.
- Comunicar desvios.
- Garantir que as mudanças sigam o processo definido.

O gerente não precisa executar pessoalmente todas as atividades técnicas, mas deve assegurar que existam condições para que sejam realizadas adequadamente.

### 6.12.2. O gerente de projetos e o gerente de testes

Em algumas organizações, essas responsabilidades são atribuídas a profissionais diferentes. O gerente de projetos tende a concentrar sua atuação na condução da iniciativa, considerando escopo, prazo, custos, recursos, comunicação e stakeholders. O gerente de testes tende a concentrar sua atuação na estratégia de teste, na organização das atividades de QA, nos resultados técnicos e na avaliação da qualidade.

A divisão depende da estrutura organizacional.

Em projetos menores, uma mesma pessoa pode acumular responsabilidades. O mais importante é que as atribuições estejam claras e que exista integração entre a gestão do projeto e a gestão das atividades de teste.

### 6.12.3. Liderança orientada a resultados

A gestão de projetos de teste exige equilíbrio entre controle, colaboração e capacidade de adaptação. O gerente precisa acompanhar resultados sem transformar o processo em fiscalização excessiva.

Também precisa reconhecer que os profissionais podem identificar problemas que exigem mudanças no planejamento.

Uma liderança orientada a resultados procura:

- Dar clareza aos objetivos.
- Remover impedimentos.
- Apoiar a equipe.
- Estimular a comunicação.
- Utilizar informações para decidir.
- Promover colaboração.
- Tratar problemas com transparência.
- Valorizar o aprendizado.

A qualidade deve ser tratada como um objetivo compartilhado, não como responsabilidade isolada de uma área.

## 6.13. Estudo de caso integrador: Projeto Alfa — Da execução à melhoria

**contínua**

Chegamos à etapa final do Projeto Alfa. Nos capítulos anteriores, acompanhamos a organização de uma iniciativa de teste para um novo ERP, passando pelos fundamentos de gerenciamento, planejamento, estimativas, cronograma, riscos, métricas, configuração, mudanças e releases.

Agora, vamos consolidar essas práticas em um cenário de execução e governança.

### 6.13.1. Contextualização

A empresa responsável pelo desenvolvimento do ERP iniciou a fase de validação integrada.

O produto possui seis módulos principais:

- Financeiro.
- Compras.
- Vendas.
- Estoque.
- Clientes.
- Relatórios.

O escopo de teste contempla:

- Testes funcionais.
- Testes de integração.
- Testes de API.
- Testes de performance.
- Testes de segurança.
- Homologação com usuários-chave.

A equipe possui profissionais com diferentes competências, mas enfrenta restrições de prazo e disponibilidade de recursos.

Durante a execução, foram identificadas dificuldades relacionadas aos ambientes, às integrações e à quantidade de defeitos.

### 6.13.2. Situação do projeto

Considere o seguinte cenário hipotético:

<table>
<thead><tr><th>Dimensão</th><th>Situação identificada</th></tr></thead>
<tbody>
<tr><td>Cronograma</td><td>Atraso em atividades de integração.</td></tr>
<tr><td>Recursos</td><td>Um profissional de automação está parcialmente indisponível.</td></tr>
<tr><td>Ambiente</td><td>Ambiente de integração apresenta instabilidade.</td></tr>
<tr><td>Defeitos</td><td>Foram identificados defeitos críticos no módulo financeiro.</td></tr>
<tr><td>Automação</td><td>Parte dos testes apresenta falhas intermitentes.</td></tr>
<tr><td>Negócio</td><td>Usuários-chave solicitam priorização de funcionalidades financeiras.</td></tr>
<tr><td>Release</td><td>A disponibilização da versão depende da conclusão das validações.</td></tr>
</tbody>
</table>

O gerente precisa coordenar uma resposta que considere todas essas dimensões.

### 6.13.3. Monitoramento da execução

Primeiramente, a equipe consolida as informações de acompanhamento.

São analisados:

- Atividades planejadas e realizadas.
- Situação do cronograma.
- Esforço consumido.
- Disponibilidade dos profissionais.
- Resultados dos testes.
- Defeitos por severidade.
- Riscos prioritários.
- Situação dos ambientes.

O objetivo é obter uma visão confiável do projeto antes de definir as ações.

### 6.13.4. Identificação dos principais desvios

A análise identifica três problemas prioritários:

**Problema 1 — Ambiente de integração instável**

Consequência: dificulta a execução dos testes de integração e provoca interrupções.

**Problema 2 — Defeitos críticos no módulo financeiro**

Consequência: impede a conclusão de cenários considerados essenciais para o negócio.

**Problema 3 — Indisponibilidade parcial do profissional de automação**

Consequência: reduz a capacidade de manutenção e execução dos testes automatizados.

Os problemas precisam ser tratados de maneira coordenada, considerando suas dependências.

### 6.13.5. Definição das ações

A equipe propõe as seguintes medidas:

<table>
<thead><tr><th>Problema</th><th>Ação proposta</th><th>Responsável</th></tr></thead>
<tbody>
<tr><td>Ambiente instável</td><td>Investigar a causa e estabelecer plano de estabilização.</td><td>Infraestrutura</td></tr>
<tr><td>Defeitos críticos</td><td>Priorizar análise e correção das falhas financeiras.</td><td>Desenvolvimento</td></tr>
<tr><td>Automação</td><td>Reorganizar atividades e priorizar scripts dos fluxos críticos.</td><td>Líder de QA</td></tr>
<tr><td>Atraso</td><td>Reavaliar dependências e atualizar o cronograma.</td><td>Gerente do projeto</td></tr>
<tr><td>Prioridades do negócio</td><td>Validar os cenários essenciais com usuários-chave.</td><td>Responsável pelo produto</td></tr>
</tbody>
</table>

As ações precisam ser acompanhadas e seus efeitos avaliados.

### 6.13.6. Comunicação e tomada de decisão

O gerente consolida os resultados em um relatório executivo. O relatório apresenta:

- Situação geral.
- Desvios identificados.
- Impactos sobre o cronograma.
- Defeitos críticos pendentes.
- Riscos associados.
- Ações propostas.
- Responsáveis.
- Decisões necessárias.

A alta gestão é informada sobre a possibilidade de impacto na data prevista para a liberação.

A área de negócio participa da priorização das funcionalidades críticas.

A equipe técnica apresenta as condições necessárias para concluir as validações.

### 6.13.7. Avaliação da release

Depois da implementação das ações, a equipe precisa avaliar se a versão está em condições de ser liberada. A avaliação considera:

- Correção dos defeitos críticos.
- Resultado dos testes funcionais.
- Resultado dos testes de integração.
- Testes de regressão.
- Avaliações de performance e segurança previstas.
- Critérios de aceitação.
- Riscos residuais.
- Evidências registradas.
- Condições de implantação.

A decisão de liberação deve seguir os mecanismos de governança estabelecidos.

Se os critérios forem atendidos e os riscos residuais forem avaliados e aceitos pelos responsáveis, a versão poderá seguir para disponibilização.

Caso existam problemas impeditivos, a equipe deverá recomendar a postergação da liberação.

### 6.13.8. Lições aprendidas

Depois da conclusão da etapa, a equipe realiza uma retrospectiva. Entre os aprendizados identificados estão: 1.A preparação do ambiente precisa começar antes do período de execução. 2.As dependências externas devem ser identificadas durante o planejamento. 3.Os testes automatizados precisam de estratégia de manutenção. 4.A priorização dos cenários críticos deve envolver representantes do negócio. 5.Os critérios de liberação precisam estar definidos desde o início. 6.A comunicação dos riscos deve ocorrer antes que os impactos se tornem críticos. 7.A disponibilidade dos profissionais precisa ser acompanhada durante todo o projeto. Essas lições são registradas e transformadas em propostas de melhoria para iniciativas futuras.

### 6.13.9. Encerramento do Projeto Alfa

Com a conclusão das atividades, a equipe consolida os resultados e registra:

- Entregáveis concluídos.
- Testes executados.
- Defeitos tratados e pendentes.
- Evidências produzidas.
- Releases avaliadas.
- Riscos residuais.
- Desvios ocorridos.
- Lições aprendidas.
- Recomendações para projetos futuros.

O encerramento não deve ser entendido apenas como o término das atividades.

É também uma oportunidade para consolidar conhecimentos e fortalecer os processos organizacionais.

### 6.13.10. O que aprendemos com o Projeto Alfa?

O caso demonstrou que um projeto de teste exige muito mais do que a execução de casos de teste. É necessário integrar planejamento, recursos, cronograma, riscos, métricas, configuração, mudanças, comunicação e governança.

Também observamos que os resultados precisam ser interpretados e utilizados para orientar decisões. O gerente deve acompanhar o desempenho, identificar desvios, promover ações e assegurar que os responsáveis conheçam os impactos das decisões.

Por fim, aprendemos que cada projeto pode contribuir para a evolução da organização quando suas experiências são registradas e transformadas em melhorias.

## 6.14. Síntese do capítulo

Neste capítulo, estudamos como transformar o planejamento em execução e como acompanhar o desempenho dos projetos de teste.

Compreendemos que a execução depende de preparação adequada, disponibilidade de recursos, organização das atividades e atendimento aos critérios estabelecidos.

Estudamos o monitoramento e o controle como práticas complementares, responsáveis por acompanhar resultados, identificar desvios e orientar ações corretivas, preventivas e de contingência.

Também analisamos a gestão de defeitos, a produção de relatórios, a utilização de indicadores e a comunicação com diferentes stakeholders. Avançamos para a integração das atividades de teste aos ambientes ágeis e DevOps, compreendendo como o feedback contínuo e a automação podem apoiar a qualidade das entregas.

Na sequência, estudamos governança, políticas, responsabilidades, conformidade e maturidade dos processos de teste.

Por fim, conhecemos práticas de melhoria contínua, como PDCA, análise de causa raiz, retrospectivas e lições aprendidas.

O estudo do Projeto Alfa demonstrou que essas práticas precisam funcionar de maneira integrada.

O sucesso de um projeto de teste não depende exclusivamente da quantidade de testes executados, mas da capacidade de produzir evidências confiáveis, controlar riscos, apoiar decisões e contribuir para a entrega de um produto adequado às necessidades do negócio.

**Principais conceitos**

<table>
<thead><tr><th>Conceito</th><th>Aplicação</th></tr></thead>
<tbody>
<tr><td>Execução</td><td>Realizar as atividades planejadas.</td></tr>
<tr><td>Monitoramento</td><td>Acompanhar o desempenho do projeto.</td></tr>
<tr><td>Controle</td><td>Avaliar desvios e definir ações.</td></tr>
<tr><td>Critérios de entrada e saída</td><td>Determinar condições para iniciar e concluir etapas.</td></tr>
<tr><td>Desvio</td><td>Diferença entre o planejado e o realizado.</td></tr>
<tr><td>Ação corretiva</td><td>Tratar a causa de um desvio identificado.</td></tr>
<tr><td>Ação preventiva</td><td>Reduzir a possibilidade de ocorrência de um problema.</td></tr>
<tr><td>Gestão de defeitos</td><td>Registrar, acompanhar e controlar falhas.</td></tr>
<tr><td>Severidade</td><td>Representar o impacto de um defeito.</td></tr>
<tr><td>Prioridade</td><td>Indicar a urgência de tratamento.</td></tr>
<tr><td>Stakeholders</td><td>Identificar e gerenciar os envolvidos.</td></tr>
<tr><td>Governança</td><td>Estabelecer diretrizes e mecanismos de supervisão.</td></tr>
<tr><td>Maturidade</td><td>Avaliar o desenvolvimento dos processos.</td></tr>
<tr><td>PDCA</td><td>Organizar ciclos de melhoria contínua.</td></tr>
<tr><td>Lições aprendidas</td><td>Registrar conhecimentos para projetos futuros.</td></tr>
</tbody>
</table>

