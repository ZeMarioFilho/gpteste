---
slug: capitulo-3
number: 3
title: "Capítulo 3 - Estimativas, Cronogramas e Recursos"
sample: false
---

# 3. Estimativas, Cronogramas e Recursos

_Dimensionando o trabalho e organizando a execução dos projetos de teste._

## 3.1. Introdução: do planejamento à execução organizada

No capítulo anterior, aprendemos a transformar uma necessidade de avaliação da qualidade em um projeto estruturado. Definimos objetivos, delimitamos o escopo, identificamos requisitos, premissas, restrições e dependências, estabelecemos entregáveis e organizamos o trabalho por meio da Estrutura Analítica do Projeto (EAP).

Entretanto, conhecer o trabalho que precisa ser realizado não é suficiente para garantir que o projeto possa ser executado adequadamente.

Depois de estruturar o escopo, precisamos responder a outras perguntas fundamentais:

- Quanto esforço será necessário para realizar as atividades?
- Quanto tempo cada atividade poderá levar?
- Quais profissionais serão necessários?
- Quais competências precisam estar disponíveis?
- Como distribuir as atividades entre os integrantes da equipe?
- Quais atividades podem acontecer simultaneamente?
- Quais dependências podem influenciar a sequência de execução?
- Como organizar todas essas informações em um cronograma?

Essas questões fazem parte do dimensionamento e da organização temporal do projeto. Vamos retomar o Projeto Alfa, apresentado nos capítulos anteriores.

A empresa de tecnologia está desenvolvendo um ERP que contempla os módulos financeiro, compras, vendas, estoque, gestão de clientes e relatórios gerenciais. O projeto de teste já possui objetivos e escopo definidos, além de uma EAP que organiza o trabalho em seis grandes componentes:

1. Gerenciamento do projeto.
2. Planejamento dos testes.
3. Preparação da infraestrutura.
4. Execução dos testes.
5. Gestão de defeitos.
6. Encerramento.

Agora imagine que o gerente do projeto apresente essa estrutura à equipe e pergunte quanto tempo será necessário para concluir o trabalho.

Um profissional pode estimar que os testes funcionais levarão duas semanas. Outro pode considerar que serão necessários dez dias úteis. Um terceiro pode afirmar que o prazo depende da disponibilidade dos ambientes, da quantidade de funcionalidades e da experiência dos profissionais envolvidos. As três respostas podem ter alguma justificativa, mas ainda não constituem uma estimativa estruturada.

Para dimensionar o projeto, é necessário decompor o trabalho, analisar suas características, considerar as condições de execução e utilizar métodos que permitam construir estimativas fundamentadas.

Também precisamos compreender que esforço, duração e custo são dimensões diferentes. Uma atividade pode exigir muitas horas de trabalho, mas ser realizada em um período menor quando existem profissionais suficientes e condições para trabalhar em paralelo. Da mesma forma, aumentar a equipe nem sempre reduz proporcionalmente a duração, pois podem existir dependências, limitações técnicas e custos de comunicação. O planejamento precisa considerar essas relações.

Neste capítulo, vamos estudar os principais conceitos e técnicas de estimativa aplicados a projetos de teste de software, a identificação e a alocação de recursos, o sequenciamento das atividades e a construção de cronogramas.

Ao final, utilizaremos novamente o Projeto Alfa para demonstrar como transformar a EAP construída no capítulo anterior em uma estrutura dimensionada, com estimativas de esforço, recursos e uma proposta de cronograma.

#### Reflexão inicial

Uma equipe recebeu a responsabilidade de testar um sistema antes de sua implantação. O projeto possui escopo definido, mas a organização não sabe quantas horas de trabalho serão necessárias nem quantos profissionais deverão participar.

É possível estabelecer uma data confiável para a conclusão dos testes sem realizar estimativas? Quais riscos existem quando uma data é definida apenas por expectativa ou pressão da gestão?

## 3.2. A importância das estimativas em projetos de teste

A estimativa é uma atividade fundamental do gerenciamento de projetos porque permite antecipar, de maneira fundamentada, a quantidade de trabalho, o tempo e os recursos necessários para alcançar os objetivos estabelecidos.

Em projetos de teste, estimar significa prever o esforço necessário para realizar as atividades relacionadas à avaliação do software, considerando o escopo, as características do produto, a abordagem de teste e as condições disponíveis.

O ISTQB, no syllabus Certified Tester Advanced Level – Test Management, trata a estimativa de testes como uma atividade gerencial que envolve esforço, tempo e custo. O documento também destaca que as estimativas precisam considerar as atividades do processo de teste, desde o planejamento até a execução e o encerramento.

### 3.2.1. Por que estimar?

Imagine que uma organização tenha definido que o novo ERP deverá ser testado em quatro semanas. Sem estimativas, a equipe não sabe se esse prazo é compatível com a quantidade de funcionalidades, os tipos de teste previstos, a disponibilidade dos ambientes e a capacidade dos profissionais.

A data pode ter sido estabelecida por uma necessidade comercial, por um compromisso contratual ou por uma expectativa da direção. Entretanto, isso não significa que o trabalho necessário caiba no período definido.

As estimativas ajudam a responder se os objetivos podem ser alcançados dentro das condições disponíveis. Entre suas principais contribuições, podemos destacar:

- **Planejamento realista:** permite avaliar se o prazo pretendido é compatível com o trabalho necessário.
- **Dimensionamento da equipe:** ajuda a identificar a quantidade e o perfil dos profissionais necessários.
- **Previsão de custos:** oferece informações para estimar despesas relacionadas à equipe, ferramentas e infraestrutura.
- **Negociação de prazos e escopo:** permite apresentar alternativas fundamentadas quando as expectativas não são compatíveis com os recursos disponíveis.
- **Identificação de riscos:** ajuda a perceber situações em que a incerteza, a complexidade ou a falta de recursos podem comprometer os resultados.
- **Acompanhamento:** estabelece referências para comparar o esforço estimado com o esforço efetivamente realizado.

Uma estimativa bem construída não elimina a possibilidade de desvios, mas melhora a capacidade de planejamento e tomada de decisão.

### 3.2.2. Estimativa não é compromisso

Um erro bastante comum em projetos é tratar uma estimativa como se fosse uma promessa de conclusão. Uma estimativa representa uma previsão construída a partir das informações disponíveis, das premissas adotadas e das condições consideradas.

Um compromisso representa uma decisão assumida por pessoas ou organizações, considerando responsabilidades, prioridades e condições de execução. Por exemplo, a equipe pode estimar que os testes de integração exigirão aproximadamente 80 horas de esforço.

Essa estimativa pode ser utilizada para discutir o planejamento. Entretanto, a organização ainda precisará avaliar se existem profissionais disponíveis, se as APIs estarão acessíveis e se o ambiente estará preparado.

Somente depois dessa análise será possível assumir um compromisso mais consistente. Confundir estimativa com compromisso pode criar expectativas irreais e estimular comportamentos prejudiciais, como reduzir indevidamente o escopo, ignorar atividades necessárias ou pressionar os profissionais para cumprir datas sem condições adequadas.

### 3.2.3. Estimativas são revisáveis

As estimativas não devem ser tratadas como valores imutáveis. No início de um projeto, muitas informações ainda são desconhecidas. À medida que os requisitos são detalhados, os ambientes são preparados e as primeiras atividades são executadas, a equipe passa a compreender melhor a complexidade do trabalho.

Imagine que o Projeto Alfa tenha sido estimado inicialmente considerando a integração com três serviços externos. Durante a execução, a equipe descobre que um dos serviços utiliza um padrão de comunicação diferente daquele previsto e exige preparação adicional.

Essa descoberta pode aumentar o esforço necessário para concluir os testes de integração. A estimativa precisa ser revisada, considerando as novas informações.

Esse processo é conhecido como refinamento ou atualização das estimativas.

O ISTQB destaca que as estimativas dependem das informações disponíveis no momento de sua elaboração e devem ser atualizadas quando essas informações mudam. Também recomenda documentar as premissas utilizadas no processo.

### 3.2.4. Estimativa em diferentes momentos do projeto

O nível de precisão esperado tende a variar conforme o projeto evolui.

No início, podemos trabalhar com estimativas mais gerais, baseadas em informações preliminares, experiências anteriores e julgamentos especializados.

Depois que o escopo é detalhado e a EAP está disponível, torna-se possível estimar os pacotes de trabalho individualmente.

Durante a execução, os dados reais permitem revisar as previsões e melhorar as estimativas das atividades restantes.

Essa evolução demonstra que estimar não é uma atividade isolada. É um processo que acompanha o desenvolvimento do projeto.

## 3.3. Esforço, duração e custo: compreendendo as diferenças

Antes de estudar as técnicas de estimativa, precisamos compreender três conceitos que frequentemente são confundidos: esforço, duração e custo.

Embora estejam relacionados, eles representam dimensões diferentes do planejamento.

### 3.3.1. Esforço

O esforço representa a quantidade de trabalho necessária para realizar uma atividade. Normalmente é medido em horas de trabalho, dias de trabalho ou outra unidade adequada ao contexto.

Em projetos de teste, podemos estimar, por exemplo:

- 12 horas para analisar os requisitos de uma funcionalidade.
- 24 horas para elaborar os cenários de teste.
- 40 horas para executar testes funcionais.
- 16 horas para preparar um conjunto de dados.
- 20 horas para consolidar resultados.

Quando falamos em esforço de equipe, podemos utilizar horas-pessoa ou homem-hora, embora a expressão pessoa-hora seja mais adequada e neutra.

Exemplo: Se uma atividade exige 24 horas de trabalho e um profissional dedica integralmente seu tempo a ela, o esforço corresponde a 24 horas-pessoa.

Se dois profissionais executam partes independentes da mesma atividade durante 12 horas cada, o esforço total continua sendo 24 horas-pessoa.

### 3.3.2. Duração

A duração representa o tempo decorrido necessário para concluir uma atividade. Pode ser expressa em horas, dias úteis, semanas ou meses, dependendo do horizonte de planejamento.

A duração não é necessariamente igual ao esforço. Considere uma atividade que exige 40 horas de esforço. Se um profissional dedicar oito horas por dia exclusivamente a essa atividade, a duração teórica será de cinco dias úteis. Se dois profissionais conseguirem dividir o trabalho de maneira independente, a duração poderá ser reduzida.

Entretanto, isso não significa que toda atividade possa ser acelerada simplesmente adicionando pessoas. Algumas tarefas possuem dependências, exigem conhecimento especializado ou precisam seguir uma sequência lógica.

### 3.3.3. Custo

O custo representa o valor financeiro necessário para realizar o trabalho.

Em projetos de teste, pode envolver:

- Remuneração dos profissionais.
- Contratação de especialistas.
- Licenças de ferramentas.
- Infraestrutura computacional.
- Serviços em nuvem.
- Ambientes de teste.
- Contratação de fornecedores.
- Treinamentos e capacitações.

O custo depende de diferentes fatores, como quantidade de recursos, tempo de utilização, valores de contratação e despesas operacionais.

### 3.3.4. Comparando os três conceitos

Considere a seguinte situação:

Uma equipe precisa executar testes funcionais que exigem 80 horas de esforço. Se dois profissionais trabalharem simultaneamente, dedicando quatro horas produtivas por dia cada um, a atividade poderá ser concluída em aproximadamente dez dias úteis, desde que o trabalho possa ser dividido dessa maneira.

<table><thead><tr><th>Dimensão</th><th>Resultado</th></tr></thead><tbody><tr><td>Esforço total</td><td>80 horas-pessoa</td></tr><tr><td>Profissionais envolvidos</td><td>2</td></tr><tr><td>Dedicação diária por profissional</td><td>4 horas</td></tr><tr><td>Capacidade diária da equipe</td><td>8 horas-pessoa</td></tr><tr><td>Duração estimada</td><td>10 dias úteis</td></tr></tbody></table>

Observe que o esforço continua sendo de 80 horas-pessoa. O que muda é a capacidade diária de execução e, consequentemente, a duração.

### 3.3.5. Por que adicionar profissionais nem sempre reduz a duração?

A relação entre esforço e duração não é linear em todas as situações. Imagine que uma atividade dependa da preparação de um ambiente por um administrador de infraestrutura.

Enquanto esse ambiente não estiver disponível, aumentar a quantidade de testadores não permitirá iniciar a execução.

Da mesma forma, algumas atividades exigem conhecimento especializado que não pode ser substituído imediatamente por profissionais sem experiência. Também existem custos relacionados à comunicação, coordenação, integração e revisão do trabalho produzido. Por isso, a distribuição de pessoas precisa considerar a natureza das atividades e suas dependências.

#### Atenção: esforço não é duração

Uma atividade de 40 horas-pessoa não significa necessariamente que será concluída em cinco dias úteis. A duração depende da quantidade de profissionais, da dedicação disponível, das dependências, das condições de execução e da possibilidade de paralelismo.

### 3.3.6. Relação entre esforço, duração e custo

Os três conceitos estão relacionados, mas não devem ser confundidos.

- **Esforço** — Quanto trabalho será necessário?
- **Duração** — Quanto tempo será necessário para concluir?
- **Custo** — Quanto dinheiro será necessário para realizar o trabalho?

A distinção é fundamental para o gerenciamento porque permite discutir diferentes alternativas. Se o prazo for reduzido, por exemplo, a organização poderá avaliar a possibilidade de ampliar a equipe, contratar especialistas, automatizar determinadas atividades ou rever prioridades.

Cada alternativa produzirá impactos diferentes sobre o esforço, a duração, o custo e os riscos do projeto.

## 3.4. Fatores que influenciam as estimativas de teste

Estimar o esforço de um projeto de teste não consiste apenas em contar funcionalidades ou multiplicar a quantidade de casos de teste por um tempo médio. Existem diferentes fatores que podem aumentar ou reduzir o trabalho necessário.

O ISTQB organiza esses fatores considerando características do produto, do processo de desenvolvimento, das pessoas envolvidas, dos resultados dos testes e do contexto do projeto.

### 3.4.1. Características do produto

As características do software influenciam diretamente o esforço necessário para avaliá-lo. Entre os principais fatores, podemos destacar:

- **Tamanho do produto:** quanto maior a quantidade de funcionalidades, módulos, interfaces e componentes, maior poderá ser o trabalho de avaliação.
- **Complexidade:** sistemas que envolvem regras de negócio complexas, cálculos, transações e integrações podem exigir cenários mais elaborados.
- **Qualidade da documentação:** requisitos incompletos, ambíguos ou inconsistentes aumentam o esforço de análise e esclarecimento.
- **Características de qualidade:** exigências relacionadas à segurança, performance, confiabilidade e compatibilidade podem demandar técnicas e conhecimentos especializados.
- **Histórico do produto:** sistemas com histórico de defeitos recorrentes ou problemas de integração podem exigir avaliações adicionais.

No Projeto Alfa, por exemplo, o módulo financeiro pode demandar maior esforço de teste por envolver cálculos, pagamentos, conciliação e integrações bancárias.

### 3.4.2. Características do processo de desenvolvimento

A forma como o software é desenvolvido também influencia as estimativas.

Entre os fatores relevantes estão:

- Maturidade dos processos de desenvolvimento.
- Frequência de disponibilização das versões.
- Estabilidade dos requisitos.
- Disponibilidade de ambientes.
- Existência de testes automatizados.
- Integração entre desenvolvimento e QA.
- Qualidade dos processos de configuração e gerenciamento de mudanças.

Uma organização que possui processos maduros e ambientes automatizados pode reduzir determinadas atividades manuais. Por outro lado, ambientes instáveis, versões frequentemente indisponíveis e alterações não comunicadas podem aumentar o esforço necessário para realizar os testes.

### 3.4.3. Características das pessoas

Os profissionais envolvidos também influenciam o esforço.

É importante considerar:

- Experiência em projetos semelhantes.
- Conhecimento do domínio de negócio.
- Familiaridade com as tecnologias utilizadas.
- Capacidade de utilizar ferramentas.
- Conhecimento de automação.
- Disponibilidade efetiva.
- Necessidade de capacitação.

Um profissional que já conhece o funcionamento de sistemas financeiros pode identificar cenários relevantes com maior facilidade do que alguém que ainda precisa compreender as regras do negócio.

Isso não significa que profissionais experientes sempre produzirão estimativas menores. A complexidade do trabalho e a responsabilidade envolvida também precisam ser consideradas.

### 3.4.4. Resultados dos testes e retrabalho

O esforço necessário pode aumentar durante a execução em função dos resultados obtidos.

Uma quantidade elevada de defeitos pode exigir:

- Registro e classificação.
- Análise e comunicação.
- Acompanhamento das correções.
- Retestes.
- Testes de regressão.
- Atualização das evidências.
- Revisão dos resultados.

Além disso, uma correção pode provocar problemas em outras funcionalidades, exigindo novas verificações.

Por isso, o planejamento precisa considerar uma previsão razoável de esforço para atividades de reteste, regressão e tratamento de resultados.

### 3.4.5. Contexto do projeto

O contexto geral também influencia a estimativa.

Projetos com equipes distribuídas, diferentes fornecedores, múltiplas localidades ou restrições de acesso podem exigir mais coordenação.

A modalidade de trabalho, a disponibilidade dos stakeholders e as políticas organizacionais também podem afetar a capacidade de execução.

### 3.4.6. Quadro-resumo dos fatores

<table><thead><tr><th>Categoria</th><th>Exemplos de fatores</th></tr></thead><tbody><tr><td>Produto</td><td>Tamanho, complexidade, documentação e características de qualidade.</td></tr><tr><td>Processo</td><td>Maturidade, estabilidade, automação e disponibilidade de ambientes.</td></tr><tr><td>Pessoas</td><td>Experiência, competências, conhecimento do negócio e disponibilidade.</td></tr><tr><td>Resultados</td><td>Quantidade de defeitos, gravidade e retrabalho.</td></tr><tr><td>Contexto</td><td>Distribuição das equipes, fornecedores, localização e modalidade de trabalho.</td></tr></tbody></table>

#### Aplicação ao Projeto Alfa

A equipe deve avaliar esses fatores antes de estimar os pacotes de trabalho.

Por exemplo, não seria adequado estimar os testes de integração considerando apenas a quantidade de APIs. Também seria necessário avaliar a documentação, a estabilidade dos serviços, a disponibilidade dos fornecedores, a experiência dos profissionais e as condições dos ambientes.

## 3.5. Técnicas de estimativa de esforço

Depois de compreender o trabalho e os fatores que influenciam sua execução, precisamos escolher uma técnica adequada para estimar o esforço.

Não existe um único método que funcione igualmente bem em todos os projetos.

A escolha depende da disponibilidade de informações históricas, da complexidade do trabalho, da experiência dos profissionais, do modelo de desenvolvimento e do tempo disponível para realizar a estimativa.

O ISTQB CTAL-TM v3.0 diferencia abordagens baseadas em métricas e abordagens baseadas em julgamento especializado, apresentando critérios para selecionar a técnica mais adequada ao contexto.

### 3.5.1. Estimativa por julgamento de especialistas

O julgamento de especialistas utiliza a experiência e o conhecimento de profissionais que compreendem o produto, as atividades de teste e as condições do projeto. Um especialista pode avaliar determinada funcionalidade e estimar o esforço necessário considerando experiências anteriores, complexidade e dificuldades esperadas.

Por exemplo, um profissional que já participou de projetos de integração bancária pode estimar o esforço necessário para avaliar uma nova integração.

A técnica pode ser utilizada quando:

- Existem profissionais experientes disponíveis.
- O trabalho apresenta características específicas.
- Os dados históricos são limitados.
- É necessário realizar uma estimativa inicial.

Sua principal limitação é a possibilidade de subjetividade. Dois especialistas podem apresentar estimativas diferentes em razão de experiências, interpretações e premissas distintas. Para reduzir esse problema, é importante registrar os critérios utilizados e permitir que diferentes profissionais contribuam para a análise.

### 3.5.2. Estimativa baseada em dados históricos

Essa abordagem utiliza informações de projetos anteriores para construir estimativas de novas iniciativas. A organização pode manter registros sobre esforço, duração, quantidade de funcionalidades, defeitos encontrados, atividades realizadas e produtividade das equipes.

Esses dados podem servir como referência para estimar trabalhos semelhantes. Exemplo:

Uma empresa observou que, em projetos anteriores, a elaboração e execução de testes funcionais exigiram, em média, determinado esforço por funcionalidade de complexidade semelhante.

Ao iniciar um novo projeto, essa informação pode ser utilizada para construir uma estimativa preliminar.

A qualidade da estimativa dependerá da qualidade e da comparabilidade dos dados históricos. Não é adequado utilizar diretamente os resultados de um projeto muito diferente daquele que está sendo planejado.

### 3.5.3. Estimativa por analogia

A estimativa por analogia utiliza projetos, atividades ou componentes semelhantes como referência. A equipe compara o trabalho atual com experiências anteriores e ajusta os valores conforme as diferenças identificadas.

Exemplo:

Em um projeto anterior, a equipe precisou de 30 horas para elaborar e executar os testes de uma funcionalidade de cadastro de clientes.

No Projeto Alfa, uma funcionalidade semelhante apresenta algumas regras adicionais. A equipe pode utilizar o esforço anterior como referência e acrescentar uma margem fundamentada para representar a complexidade adicional.

A analogia é especialmente útil quando existem referências comparáveis, mesmo que não haja um modelo matemático detalhado.

### 3.5.4. Estimativa por taxas ou proporções

A estimativa baseada em proporções utiliza relações históricas entre diferentes medidas para prever o esforço. Por exemplo, uma organização pode identificar que, em projetos semelhantes, o esforço de teste representa aproximadamente determinada proporção do esforço de desenvolvimento.

Se o esforço de desenvolvimento estimado for de 600 horas e a relação histórica entre desenvolvimento e testes indicar uma proporção de 3 para 2, poderíamos estimar:

**E<sub>teste</sub> = 600 × 2/3 → E<sub>teste</sub> = 400 horas**

Esse valor representa uma estimativa inicial baseada na proporção histórica. É importante lembrar que a relação precisa ser compatível com o contexto do novo projeto. A proporção pode variar conforme o tipo de software, os requisitos de qualidade, a complexidade e a maturidade dos processos.

### 3.5.5. Estimativa por extrapolação

A extrapolação utiliza dados observados durante a execução do próprio projeto para estimar o esforço restante.

É especialmente útil em projetos iterativos, nos quais as equipes acumulam informações a cada ciclo. Imagine que uma equipe tenha realizado três ciclos de teste com os seguintes esforços:

<table><thead><tr><th>Ciclo</th><th>Esforço realizado</th></tr></thead><tbody><tr><td>1</td><td>42 horas</td></tr><tr><td>2</td><td>48 horas</td></tr><tr><td>3</td><td>45 horas</td></tr></tbody></table>

A média do esforço foi:

**E<sub>médio</sub> = (42 + 48 + 45) / 3 → E<sub>médio</sub> = 45 horas**

Se o próximo ciclo possuir características semelhantes, a equipe poderá utilizar esse resultado como referência inicial.

Entretanto, é necessário verificar se o trabalho restante possui complexidade e condições semelhantes às atividades anteriores.

### 3.5.6. Estimativa de três pontos

A estimativa de três pontos considera três cenários para uma atividade:

- **Otimista (O):** cenário favorável, com poucas dificuldades.
- **Mais provável (M):** cenário considerado mais realista.
- **Pessimista (P):** cenário desfavorável, com dificuldades relevantes.

Uma fórmula bastante utilizada para calcular o valor esperado é a média ponderada de três pontos, também conhecida como estimativa PERT:

**E = (O + 4M + P) / 6**

O cenário mais provável recebe peso quatro, enquanto os cenários otimista e pessimista recebem peso um.

Considere uma atividade de testes de integração:

- Otimista: 16 horas.
- Mais provável: 24 horas.
- Pessimista: 40 horas.

Aplicando a fórmula:

**E = (16 + 4×24 + 40) / 6 = 152 / 6 → E ≈ 25,33 horas**

A estimativa esperada é de aproximadamente 25,33 horas.

O método permite considerar a incerteza de maneira mais explícita do que uma estimativa baseada em um único valor. A fórmula não elimina a incerteza. Ela organiza os cenários considerados pela equipe.

### 3.5.7. Planning Poker

O Planning Poker é uma técnica colaborativa de estimativa, bastante utilizada em equipes ágeis. Os participantes recebem cartões com valores que representam unidades de estimativa, frequentemente seguindo uma sequência crescente.

Cada participante avalia o trabalho e escolhe um valor sem conhecer inicialmente as estimativas dos demais. Em seguida, todos revelam suas escolhas. Quando existem diferenças significativas, os participantes explicam seus raciocínios e discutem os fatores que influenciaram as estimativas. O processo pode ser repetido até que a equipe alcance um entendimento compartilhado.

Exemplo: Uma equipe precisa estimar o esforço relacionado aos testes de uma nova funcionalidade de pagamento.

Os participantes apresentam estimativas diferentes:

- Testador A: 3 pontos.
- Testador B: 5 pontos.
- Testador C: 8 pontos.

A diferença pode indicar que os profissionais estão considerando cenários distintos. Após a discussão, a equipe identifica que o profissional que atribuiu oito pontos considerou a necessidade de testar integração bancária, enquanto os demais haviam considerado apenas os testes funcionais.

A discussão permite esclarecer o escopo e construir uma estimativa mais consistente. O Planning Poker é uma variação colaborativa do método Delphi e é especialmente utilizado para estimar esforço ou tamanho relativo de histórias em ambientes ágeis.

### 3.5.8. Wideband Delphi

O Wideband Delphi é uma técnica de estimativa baseada na contribuição de diferentes especialistas. Os participantes realizam estimativas individuais e, posteriormente, discutem suas avaliações, esclarecendo premissas e justificativas.

Após as discussões, novas estimativas podem ser realizadas.

O processo continua até que exista convergência suficiente entre os participantes ou até que se alcance uma decisão fundamentada. A técnica procura aproveitar diferentes perspectivas e reduzir a influência de opiniões individuais dominantes.

Pode ser utilizada em projetos complexos, especialmente quando existem incertezas relevantes e diferentes áreas precisam contribuir para a estimativa.

### 3.5.9. Comparação entre as técnicas

<table><thead><tr><th>Técnica</th><th>Principal característica</th><th>Quando pode ser útil</th></tr></thead><tbody><tr><td>Julgamento de especialistas</td><td>Utiliza experiência profissional.</td><td>Quando existem especialistas com conhecimento do contexto.</td></tr><tr><td>Dados históricos</td><td>Utiliza resultados de projetos anteriores.</td><td>Quando existem registros confiáveis e comparáveis.</td></tr><tr><td>Analogia</td><td>Compara atividades ou projetos semelhantes.</td><td>Quando existem referências próximas ao trabalho atual.</td></tr><tr><td>Proporções</td><td>Utiliza relações históricas entre medidas.</td><td>Quando existem indicadores e relações consistentes.</td></tr><tr><td>Extrapolação</td><td>Projeta resultados a partir de dados observados.</td><td>Em projetos iterativos com dados já acumulados.</td></tr><tr><td>Três pontos</td><td>Considera cenários otimista, provável e pessimista.</td><td>Quando existe incerteza sobre o esforço.</td></tr><tr><td>Planning Poker</td><td>Promove estimativa colaborativa.</td><td>Em equipes ágeis que estimam itens de trabalho.</td></tr><tr><td>Wideband Delphi</td><td>Consolida opiniões de especialistas em rodadas.</td><td>Em projetos complexos que exigem consenso.</td></tr></tbody></table>

### 3.5.10. Como escolher a técnica?

A escolha deve considerar:

- Disponibilidade de dados históricos.
- Complexidade do trabalho.
- Experiência dos profissionais.
- Tempo disponível para estimar.
- Modelo de desenvolvimento.
- Nível de incerteza.
- Necessidade de justificar a estimativa aos stakeholders.

Não é necessário utilizar apenas uma técnica.

Uma organização pode combinar estimativa por analogia com julgamento de especialistas e, posteriormente, comparar os resultados com dados reais. O importante é compreender as limitações e registrar as premissas de cada método.

## 3.6. Identificação e dimensionamento dos recursos

Depois de estimar o esforço necessário, precisamos identificar os recursos que permitirão realizar o trabalho. Em projetos de teste, os recursos não se limitam aos profissionais responsáveis pela execução dos testes. Também incluem ferramentas, ambientes, infraestrutura, dados, serviços externos e demais condições necessárias para realizar as atividades planejadas.

O dimensionamento dos recursos consiste em identificar o que será necessário, em que quantidade, com quais competências e em quais momentos do projeto.

### 3.6.1. Tipos de recursos

Os recursos podem ser organizados em diferentes categorias.

**1. Recursos humanos** — São os profissionais envolvidos no projeto, como:

- Gerente de projetos.
- Gerente ou coordenador de testes.
- Analista de testes.
- Engenheiro de automação.
- Especialista em performance.
- Especialista em segurança.
- Desenvolvedor.
- Administrador de banco de dados.
- Profissional de infraestrutura.
- Representante do negócio.

A quantidade de profissionais necessária depende do escopo, da complexidade e das competências exigidas.

**2. Recursos tecnológicos** — Incluem ferramentas e tecnologias utilizadas para apoiar as atividades:

- Ferramentas de gestão de testes.
- Ferramentas de automação.
- Sistemas de gerenciamento de defeitos.
- Ferramentas de análise de performance.
- Ferramentas de segurança.
- Sistemas de controle de versão.
- Plataformas de integração contínua.

**3. Recursos de infraestrutura** — Representam os ambientes e equipamentos necessários:

- Servidores.
- Ambientes de desenvolvimento, teste e homologação.
- Bancos de dados.
- Redes e conexões.
- Serviços em nuvem.
- Dispositivos móveis.
- Equipamentos de laboratório.

**4. Recursos de informação e dados** — Incluem os elementos necessários para preparar e executar os testes:

- Requisitos.
- Documentação técnica.
- Regras de negócio.
- Dados de teste.
- Documentação das APIs.
- Manuais.
- Evidências e registros anteriores.

### 3.6.2. Competências necessárias à equipe

A identificação dos recursos humanos deve considerar não apenas a quantidade de profissionais, mas também as competências necessárias.

Uma equipe pode possuir cinco testadores, mas não necessariamente dispor do conhecimento técnico exigido para executar todos os tipos de teste previstos.

Por exemplo, testes funcionais podem ser realizados por profissionais com conhecimento de análise e execução de testes. Já testes de performance podem exigir experiência com ferramentas de carga, interpretação de resultados e análise de infraestrutura.

Da mesma forma, avaliações de segurança podem exigir conhecimentos especializados que não estão disponíveis na equipe convencional de QA.

Uma matriz de competências pode ajudar a identificar essas necessidades.

<table><thead><tr><th>Atividade</th><th>Competência necessária</th><th>Perfil profissional</th></tr></thead><tbody><tr><td>Testes funcionais</td><td>Análise de requisitos e elaboração de cenários</td><td>Analista de testes</td></tr><tr><td>Testes de integração</td><td>APIs, serviços e comunicação entre sistemas</td><td>Analista ou engenheiro de testes</td></tr><tr><td>Automação</td><td>Programação e frameworks de automação</td><td>Engenheiro de automação</td></tr><tr><td>Performance</td><td>Testes de carga e análise de desempenho</td><td>Especialista em performance</td></tr><tr><td>Segurança</td><td>Identificação e avaliação de vulnerabilidades</td><td>Especialista em segurança</td></tr><tr><td>Homologação</td><td>Conhecimento das regras de negócio</td><td>Representante do negócio</td></tr></tbody></table>

Essa análise permite identificar lacunas de conhecimento e decidir se será necessário capacitar profissionais, contratar especialistas ou utilizar serviços externos.

### 3.6.3. Matriz de alocação de recursos

Depois de identificar os perfis necessários, precisamos compreender como eles serão distribuídos entre as atividades.

Uma matriz de alocação pode relacionar os pacotes de trabalho aos profissionais responsáveis.

<table><thead><tr><th>Pacote de trabalho</th><th>Gerente de testes</th><th>Analista de testes</th><th>Automação</th><th>Performance</th><th>Segurança</th></tr></thead><tbody><tr><td>Planejamento</td><td>Responsável</td><td>Apoio</td><td>Apoio</td><td>Apoio</td><td>Apoio</td></tr><tr><td>Testes funcionais</td><td>Acompanhamento</td><td>Responsável</td><td>Apoio</td><td>—</td><td>—</td></tr><tr><td>Testes de integração</td><td>Acompanhamento</td><td>Responsável</td><td>Apoio</td><td>—</td><td>—</td></tr><tr><td>Automação</td><td>Acompanhamento</td><td>Apoio</td><td>Responsável</td><td>—</td><td>—</td></tr><tr><td>Performance</td><td>Acompanhamento</td><td>Apoio</td><td>—</td><td>Responsável</td><td>—</td></tr><tr><td>Segurança</td><td>Acompanhamento</td><td>Apoio</td><td>—</td><td>—</td><td>Responsável</td></tr></tbody></table>

A matriz é ilustrativa e não representa necessariamente uma estrutura de equipe ideal.

Em projetos menores, um mesmo profissional pode assumir diferentes responsabilidades. Em projetos maiores, pode existir uma divisão mais especializada.

O importante é que as responsabilidades sejam compatíveis com as competências e a disponibilidade dos profissionais.

### 3.6.4. Recursos compartilhados

Um desafio frequente é a utilização de profissionais e ambientes por diferentes projetos. Imagine que o especialista em segurança do Projeto Alfa também participe de outras duas iniciativas da organização.

Embora ele esteja identificado como recurso necessário, sua disponibilidade não pode ser considerada integralmente dedicada ao projeto.

O planejamento precisa verificar:

- Quais projetos compartilham o profissional.
- Qual percentual de dedicação poderá ser disponibilizado.
- Em quais períodos a participação será necessária.
- Quais atividades dependem exclusivamente desse especialista.
- Quais alternativas existem caso sua disponibilidade seja alterada.

O mesmo raciocínio se aplica aos ambientes de teste e às ferramentas compartilhadas.

### 3.6.5. Capacidade produtiva e disponibilidade

A disponibilidade de um profissional não deve ser confundida com sua capacidade produtiva. Um profissional contratado para trabalhar oito horas por dia não necessariamente dispõe de oito horas diárias para atividades diretamente relacionadas ao projeto.

Parte do tempo pode ser utilizada em reuniões, comunicação, atividades administrativas, suporte e outras demandas.

Além disso, férias, feriados, afastamentos e outras ausências precisam ser considerados. Por isso, é necessário trabalhar com uma capacidade efetiva de dedicação.

Exemplo: Um profissional possui jornada de oito horas diárias, mas sua dedicação média às atividades do projeto é estimada em 75%.

Sua capacidade produtiva diária será:

**C = 8 × 0,75 → C = 6 horas/dia**

Portanto, para o planejamento, esse profissional poderá contribuir com aproximadamente seis horas diárias de esforço produtivo.

O percentual utilizado deve ser compatível com a realidade da organização e não deve ser tratado como uma regra universal.

## 3.7. Distribuição do trabalho e utilização dos recursos

Identificar os recursos necessários é apenas uma parte do planejamento. Também precisamos organizar sua distribuição entre as atividades.

Essa distribuição deve considerar a capacidade disponível, as competências exigidas, as dependências e as prioridades do projeto.

### 3.7.1. Capacidade da equipe

A capacidade representa a quantidade de trabalho que uma equipe ou profissional consegue realizar em determinado período. Pode ser calculada considerando a quantidade de pessoas, a jornada disponível e o percentual de dedicação ao projeto.

Considere uma equipe com três profissionais, cada um com disponibilidade de seis horas produtivas por dia.

A capacidade diária da equipe será:

**C = 3 × 6 → C = 18 horas-pessoa/dia**

Em cinco dias úteis:

**C<sub>semanal</sub> = 18 × 5 → C<sub>semanal</sub> = 90 horas-pessoa**

Essa capacidade representa uma referência de planejamento.

Não significa que qualquer atividade de 90 horas será concluída em uma semana. É necessário verificar se o trabalho pode ser distribuído entre os profissionais e se não existem dependências que impeçam a execução paralela.

### 3.7.2. Alocação e sobrecarga

Uma alocação inadequada pode provocar sobrecarga, atrasos e redução da qualidade.

Imagine que um mesmo profissional seja responsável por:

- Preparar dados de teste.
- Executar testes funcionais.
- Apoiar os testes de integração.
- Participar de reuniões de acompanhamento.
- Registrar e acompanhar defeitos.

Se todas essas atividades forem planejadas para o mesmo período, a carga de trabalho poderá ultrapassar sua capacidade disponível.

O gerente precisa avaliar a distribuição e identificar possíveis conflitos.

Algumas alternativas são:

- Redistribuir atividades.
- Ajustar a sequência do trabalho.
- Reduzir a dedicação simultânea a outras iniciativas.
- Disponibilizar profissionais adicionais.
- Capacitar outros integrantes da equipe.
- Negociar alterações no escopo ou no prazo.

### 3.7.3. Nivelamento de recursos

O nivelamento de recursos é uma técnica utilizada para ajustar o cronograma considerando as limitações de disponibilidade dos recursos. Imagine que dois pacotes de trabalho dependam do mesmo especialista em performance.

Embora as atividades possam ser executadas tecnicamente em paralelo, o profissional não possui disponibilidade para atender às duas simultaneamente.

Nesse caso, pode ser necessário reorganizar a sequência.

O nivelamento pode aumentar a duração do projeto quando as atividades precisam ser executadas em sequência ou quando a capacidade disponível é insuficiente.

Por isso, não deve ser confundido com uma simples redistribuição de tarefas sem impacto no prazo.

### 3.7.4. Conflitos entre recursos

Algumas situações comuns podem provocar conflitos:

- Um especialista participa de vários projetos.
- Um ambiente é compartilhado por diferentes equipes.
- Uma ferramenta possui quantidade limitada de licenças.
- A execução dos testes depende de um único administrador.
- A homologação exige a participação de um representante do negócio.

Essas situações precisam ser identificadas antes de consolidar o cronograma.

No Projeto Alfa, por exemplo, o especialista em segurança poderá ser necessário tanto para os testes de segurança quanto para apoiar a análise de vulnerabilidades identificadas durante a execução.

A disponibilidade desse profissional precisa ser considerada para evitar conflitos.

## 3.8. Sequenciamento das atividades

Depois de estimar o esforço e identificar os recursos, precisamos organizar a ordem em que as atividades serão executadas.

O sequenciamento consiste em identificar e representar as relações lógicas entre as atividades, considerando dependências e possibilidades de execução paralela. Essa etapa é fundamental para transformar a EAP em uma estrutura temporal.

### 3.8.1. Da EAP para as atividades do cronograma

A EAP apresenta a decomposição hierárquica do escopo. Entretanto, nem todos os seus elementos são atividades diretamente executáveis.

Um pacote de trabalho pode reunir diferentes atividades necessárias para produzir determinado resultado.

Por exemplo, o pacote de trabalho “Testes funcionais” pode envolver:

1. Analisar os requisitos.
2. Elaborar cenários de teste.
3. Preparar dados.
4. Preparar o ambiente.
5. Executar os testes.
6. Registrar resultados.
7. Consolidar evidências.

Essas atividades precisam ser identificadas e organizadas. A EAP fornece a estrutura do trabalho, enquanto a lista de atividades apresenta as ações necessárias para produzir os resultados.

### 3.8.2. Dependências entre atividades

Algumas atividades somente podem começar depois que outras forem concluídas. Por exemplo:

- A execução dos testes depende da disponibilidade do ambiente.
- A elaboração de cenários depende da análise dos requisitos.
- Os testes de integração dependem da disponibilização das interfaces.
- A consolidação dos resultados depende da conclusão das atividades previstas.

Outras atividades podem ocorrer simultaneamente. Por exemplo, enquanto a equipe prepara os dados para os testes financeiros, outro profissional pode preparar os cenários relacionados ao módulo de estoque.

A possibilidade de execução paralela depende da disponibilidade dos recursos e da ausência de dependências impeditivas.

### 3.8.3. Tipos de relacionamento entre atividades

Os relacionamentos mais utilizados no sequenciamento são:

<table><thead><tr><th>Relacionamento</th><th>Significado</th><th>Exemplo</th></tr></thead><tbody><tr><td>Término para início (TI)</td><td>Uma atividade precisa terminar para outra começar.</td><td>Preparar o ambiente antes de executar os testes.</td></tr><tr><td>Início para início (II)</td><td>O início de uma atividade permite o início de outra.</td><td>Iniciar a preparação dos dados junto com a elaboração dos cenários, quando houver informações suficientes.</td></tr><tr><td>Término para término (TT)</td><td>O término de uma atividade está relacionado ao término de outra.</td><td>Consolidar a avaliação geral somente quando as frentes previstas estiverem concluídas.</td></tr><tr><td>Início para término (IT)</td><td>O término de uma atividade depende do início de outra.</td><td>Relação pouco frequente, aplicável a situações específicas de transição.</td></tr></tbody></table>

O relacionamento término para início é o mais comum em projetos.

### 3.8.4. Antecipações e esperas

Além dos relacionamentos, podemos utilizar antecipações e esperas para representar ajustes na sequência das atividades.

Uma antecipação permite que uma atividade comece antes do término completo de sua predecessora, quando existe condição técnica para isso. Uma espera estabelece um intervalo entre atividades relacionadas.

Exemplo de antecipação: A equipe pode iniciar a preparação de cenários para um módulo assim que os requisitos daquele módulo forem validados, sem precisar aguardar a conclusão da documentação de todos os demais módulos.

Exemplo de espera: Depois de solicitar a disponibilização de um serviço externo, a equipe pode precisar aguardar o prazo de preparação do fornecedor antes de iniciar os testes de integração.

Esses ajustes precisam ser justificados e documentados para que o cronograma represente adequadamente as condições de execução.

### 3.8.5. Representação em rede

As atividades e suas dependências podem ser representadas por diagramas de rede.

Uma representação simplificada do Projeto Alfa poderia seguir esta lógica:

1. Análise dos requisitos.
2. Elaboração dos cenários.
3. Preparação dos dados.
4. Preparação do ambiente.
5. Execução dos testes.
6. Registro e tratamento de defeitos.
7. Retestes.
8. Consolidação dos resultados.

O diagrama permite visualizar as atividades predecessoras, sucessoras e os caminhos possíveis para a conclusão do projeto.

## 3.9. Construção do cronograma do projeto de teste

O cronograma é um dos principais instrumentos de planejamento e acompanhamento de projetos. Ele organiza temporalmente as atividades, apresentando suas durações, datas previstas, dependências e marcos relevantes.

No contexto de teste de software, o cronograma permite compreender quando cada atividade deverá começar, quanto tempo poderá durar e em que momento os principais resultados deverão estar disponíveis.

### 3.9.1. O que é um cronograma?

O cronograma representa uma estrutura temporal do trabalho do projeto. Ele não deve ser confundido com uma simples lista de datas.

Um cronograma consistente precisa considerar:

- Atividades identificadas.
- Estimativas de duração.
- Relações de dependência.
- Disponibilidade de recursos.
- Calendários de trabalho.
- Marcos do projeto.
- Restrições e premissas.
- Datas de início e término.

Uma lista de atividades pode apresentar tudo o que precisa ser realizado, mas somente o cronograma demonstra como esse trabalho será distribuído ao longo do tempo.

### 3.9.2. Etapas para construir o cronograma

A construção do cronograma pode seguir uma sequência lógica:

1. **Identificar as atividades:** utilizar a EAP e os pacotes de trabalho para identificar as atividades necessárias.
2. **Estimar as durações:** determinar quanto tempo cada atividade poderá levar, considerando esforço, capacidade e condições de execução.
3. **Identificar as dependências:** definir quais atividades precisam ocorrer antes de outras e quais podem ser realizadas em paralelo.
4. **Considerar os recursos:** verificar se os profissionais, ambientes e ferramentas estarão disponíveis nos períodos planejados.
5. **Definir o calendário:** considerar dias úteis, feriados, jornadas, férias e outras condições que influenciam a disponibilidade.
6. **Estabelecer datas e marcos:** determinar os períodos de início e término, além dos eventos importantes do projeto.
7. **Revisar o cronograma:** verificar conflitos, sobrecargas, dependências não consideradas e compatibilidade com os prazos estabelecidos.

### 3.9.3. Atividades e marcos

É importante diferenciar uma atividade de um marco. Uma atividade representa trabalho que precisa ser realizado e normalmente possui duração. Um marco representa um evento significativo do projeto, geralmente associado a uma entrega, aprovação ou conclusão importante.

Exemplos de atividades:

- Preparar o ambiente.
- Elaborar cenários de teste.
- Executar testes funcionais.
- Consolidar resultados.

Exemplos de marcos:

- Plano de teste aprovado.
- Ambiente de homologação disponibilizado.
- Testes funcionais concluídos.
- Homologação finalizada.
- Relatório de encerramento aprovado.

Marcos ajudam a comunicar o progresso e estabelecer pontos de controle.

### 3.9.4. Representação do cronograma

Uma das formas mais conhecidas de representar um cronograma é o Gráfico de Gantt. Nesse modelo, as atividades são apresentadas em linhas, enquanto o eixo horizontal representa o tempo.

As barras indicam o período previsto para cada atividade.

O Gráfico de Gantt permite visualizar:

- Data de início.
- Data de término.
- Duração.
- Sobreposição entre atividades.
- Dependências.
- Marcos.
- Progresso.
- Caminho crítico.

É uma representação bastante útil para comunicação e acompanhamento do projeto.

### 3.9.5. Calendário de trabalho

A duração de uma atividade precisa considerar o calendário adotado pelo projeto. Uma atividade estimada em 24 horas de esforço não será necessariamente concluída em três dias corridos.

Se o profissional trabalhar oito horas por dia, de segunda a sexta-feira, e estiver integralmente dedicado à atividade, a duração teórica será de três dias úteis.

Entretanto, feriados, ausências, reuniões e outras demandas podem alterar essa previsão. Por isso, o cronograma precisa utilizar um calendário coerente com a disponibilidade real dos recursos.

### 3.9.6. Datas impostas e datas calculadas

Em alguns projetos, existem datas definidas por contratos, compromissos comerciais ou decisões da direção. Essas datas podem funcionar como restrições do cronograma.

Entretanto, é importante distinguir uma data imposta de uma data calculada a partir das estimativas e dependências.

Se a data desejada for incompatível com o trabalho necessário, o gerente deverá apresentar alternativas.

Entre elas:

- Ampliar a capacidade da equipe.
- Reorganizar a sequência.
- Executar atividades em paralelo.
- Priorizar funcionalidades críticas.
- Reduzir o escopo, mediante aprovação.
- Negociar a data de entrega.

A escolha precisa considerar os impactos sobre custo, qualidade e risco.

## 3.10. Caminho crítico e folgas do cronograma

Em projetos com diversas atividades interdependentes, é importante identificar quais sequências determinam a duração total do projeto. Uma técnica utilizada para essa finalidade é o Método do Caminho Crítico, conhecido como Critical Path Method (CPM).

O caminho crítico representa a sequência de atividades dependentes que determina a menor duração possível do projeto, considerando as estimativas e os relacionamentos estabelecidos.

### 3.10.1. Compreendendo o caminho crítico

Imagine que um projeto de teste possua as seguintes atividades:

<table><thead><tr><th>Atividade</th><th>Duração</th><th>Dependência</th></tr></thead><tbody><tr><td>A — Analisar requisitos</td><td>2 dias</td><td>—</td></tr><tr><td>B — Elaborar cenários</td><td>3 dias</td><td>A</td></tr><tr><td>C — Preparar ambiente</td><td>4 dias</td><td>A</td></tr><tr><td>D — Preparar dados</td><td>2 dias</td><td>B</td></tr><tr><td>E — Executar testes</td><td>3 dias</td><td>C e D</td></tr><tr><td>F — Consolidar resultados</td><td>1 dia</td><td>E</td></tr></tbody></table>

Podemos observar que, depois da análise dos requisitos, duas atividades podem ocorrer em paralelo:

- Elaboração dos cenários e preparação do ambiente.

Entretanto, a execução dos testes depende da conclusão tanto da preparação do ambiente quanto da preparação dos dados.

A representação simplificada seria:

- Caminho 1: A → B → D → E → F
- Caminho 2: A → C → E → F

### 3.10.2. Calculando a duração do projeto

Vamos analisar os dois caminhos.

- **Caminho 1:** A → B → D → E → F = 2 + 3 + 2 + 3 + 1 = **11 dias**
- **Caminho 2:** A → C → E → F = 2 + 4 + 3 + 1 = **10 dias**

O caminho com maior duração é o primeiro. Portanto, a duração mínima do projeto, considerando essas relações e estimativas, será de 11 dias úteis.

Esse caminho é o caminho crítico.

### 3.10.3. O que significa estar no caminho crítico?

As atividades que pertencem ao caminho crítico possuem folga total igual a zero, considerando o cronograma calculado.

Isso significa que qualquer atraso nessas atividades poderá afetar a data final do projeto, caso não exista uma ação de recuperação ou alteração no planejamento.

No exemplo, a atividade B, responsável pela elaboração dos cenários, pertence ao caminho crítico. Se ela atrasar dois dias e nenhuma outra alteração for realizada, a conclusão do projeto também poderá ser atrasada em dois dias.

### 3.10.4. Folga das atividades

A folga representa o tempo que uma atividade pode atrasar sem provocar o atraso da data final do projeto ou de determinada atividade sucessora, conforme o tipo de folga considerado.

No exemplo anterior, a atividade C possui uma duração de quatro dias, enquanto o caminho alternativo que passa por B e D exige cinco dias após A.

A atividade C pode apresentar uma folga de um dia sem alterar a data final do projeto. Isso não significa que seu atraso seja irrelevante. Ele pode consumir a folga disponível e aumentar a exposição a atrasos futuros.

### 3.10.5. Importância para o gerenciamento de testes

O caminho crítico ajuda a identificar quais atividades merecem acompanhamento mais próximo.

No Projeto Alfa, por exemplo, a preparação do ambiente pode ser uma atividade crítica quando os testes dependem de sua disponibilização.

Se essa preparação atrasar, várias atividades posteriores poderão ser comprometidas.

O gerente de projetos pode utilizar essa informação para:

- Acompanhar atividades críticas com maior frequência.
- Priorizar a disponibilização de recursos.
- Antecipar dependências.
- Negociar prazos.
- Avaliar alternativas de paralelismo.
- Preparar ações de recuperação.

É importante lembrar que o caminho crítico pode mudar ao longo do projeto, especialmente quando existem alterações nas durações, dependências ou condições de execução.

## 3.11. Planejamento de custos do projeto de teste

Além do esforço e da duração, o planejamento precisa considerar os custos necessários para realizar as atividades.

O custo representa o valor financeiro associado à utilização dos recursos humanos, tecnológicos e operacionais.

Em projetos de teste, os principais componentes podem incluir:

### 3.11.1. Custos de pessoal

Representam as despesas relacionadas aos profissionais envolvidos. Podem considerar:

- Salários e encargos.
- Serviços terceirizados.
- Contratação de especialistas.
- Horas adicionais.
- Capacitação.
- Deslocamentos, quando aplicáveis.

### 3.11.2. Custos de ferramentas

Incluem despesas com:

- Licenças de ferramentas de teste.
- Plataformas de automação.
- Ferramentas de análise de performance.
- Soluções de segurança.
- Sistemas de gestão de defeitos.
- Serviços especializados.

### 3.11.3. Custos de infraestrutura

Podem envolver:

- Servidores.
- Ambientes em nuvem.
- Armazenamento.
- Redes.
- Bancos de dados.
- Dispositivos.
- Ambientes temporários.

### 3.11.4. Custos de serviços externos

Alguns projetos dependem de fornecedores e serviços contratados. Exemplos:

- Consultorias especializadas.
- Serviços de avaliação de segurança.
- Plataformas externas.
- Serviços de integração.
- Infraestrutura contratada.

### 3.11.5. Estimativa de custos

Uma forma simplificada de estimar o custo de pessoal é multiplicar o esforço previsto pelo custo unitário do recurso. Considere:

- Esforço estimado: 120 horas.
- Custo médio: R$ 100 por hora.

**C = 120 × 100 → C = R$ 12.000**

Esse valor representa apenas o custo estimado de pessoal para aquela atividade, considerando a taxa utilizada. O custo total do projeto deverá considerar também ferramentas, infraestrutura, serviços externos e demais despesas.

### 3.11.6. Relação entre prazo, custo e qualidade

As decisões sobre estimativas e cronograma precisam considerar os impactos sobre custo e qualidade. Se a organização reduzir o prazo sem alterar o escopo, poderá ser necessário ampliar a equipe, contratar serviços ou aumentar a capacidade de infraestrutura.

Essas mudanças podem elevar os custos. Por outro lado, reduzir excessivamente os recursos ou eliminar atividades de teste para cumprir uma data pode aumentar os riscos relacionados à qualidade. Portanto, as decisões precisam considerar o equilíbrio entre:

- Escopo.
- Prazo.
- Custo.
- Recursos.
- Qualidade.
- Riscos.

Não existe uma solução universal. A alternativa mais adequada dependerá das prioridades e das condições do projeto.

## 3.12. Estimativas e cronogramas em ambientes ágeis

O planejamento de estimativas e cronogramas também é necessário em ambientes ágeis. A diferença está na forma como o trabalho é organizado, estimado e revisado.

Em vez de depender exclusivamente de um cronograma detalhado de longo prazo, equipes ágeis frequentemente utilizam ciclos curtos, planejamento progressivo e acompanhamento frequente da capacidade de execução.

### 3.12.1. Estimativas relativas

Em equipes ágeis, é comum utilizar estimativas relativas em vez de estimar todas as atividades diretamente em horas.

Uma equipe pode utilizar pontos de história para representar o tamanho relativo de itens de trabalho, considerando complexidade, esforço e incerteza. Por exemplo:

<table><thead><tr><th>Item</th><th>Estimativa relativa</th></tr></thead><tbody><tr><td>Testar cadastro simples</td><td>2 pontos</td></tr><tr><td>Testar alteração de cadastro com validações</td><td>3 pontos</td></tr><tr><td>Testar integração entre vendas e estoque</td><td>8 pontos</td></tr><tr><td>Testar processo financeiro integrado</td><td>13 pontos</td></tr></tbody></table>

Esses valores são ilustrativos. Pontos de história não devem ser convertidos automaticamente em horas, pois representam uma escala relativa utilizada pela própria equipe.

### 3.12.2. Planning Poker e colaboração

O Planning Poker pode apoiar a estimativa dos itens de trabalho. A equipe discute os requisitos, esclarece dúvidas e apresenta suas estimativas.

O objetivo não é encontrar uma fórmula universal, mas desenvolver uma compreensão compartilhada sobre o tamanho e a complexidade do trabalho.

### 3.12.3. Velocidade da equipe

A velocidade representa a quantidade de trabalho concluído por uma equipe durante determinado ciclo, considerando a unidade de estimativa adotada.

Se uma equipe concluiu:

- 24 pontos no primeiro ciclo.
- 27 pontos no segundo ciclo.
- 25 pontos no terceiro ciclo.

A velocidade média será:

**V = (24 + 27 + 25) / 3 → V ≈ 25,33 pontos por ciclo**

Essa informação pode apoiar previsões sobre a capacidade futura da equipe.

Entretanto, velocidade não é uma medida universal de produtividade e não deve ser utilizada para comparar equipes diferentes. Cada equipe possui características próprias e pode utilizar critérios distintos de estimativa.

### 3.12.4. Planejamento por iteração

Em um ambiente ágil, a equipe pode organizar as atividades de teste dentro de cada ciclo de desenvolvimento.

Por exemplo:

- Selecionar funcionalidades prioritárias.
- Identificar atividades de teste.
- Estimar o esforço.
- Verificar a capacidade disponível.
- Planejar a execução.
- Acompanhar os resultados.
- Revisar as estimativas para o ciclo seguinte.

Essa abordagem permite atualizar o planejamento continuamente.

### 3.12.5. Planejamento híbrido

Em projetos híbridos, pode existir um cronograma geral com marcos e entregas importantes, enquanto as atividades detalhadas são organizadas em ciclos menores. No Projeto Alfa, por exemplo, a organização pode estabelecer uma data de homologação final, mas permitir que os módulos sejam desenvolvidos e testados incrementalmente.

O planejamento precisa integrar as duas perspectivas:

- Visão geral do projeto.
- Planejamento detalhado das iterações.

O importante é que os instrumentos de estimativa e acompanhamento sejam compatíveis com o contexto do projeto.

## 3.13. Incertezas, reservas e controle das estimativas

Toda estimativa envolve algum grau de incerteza. Mesmo quando a equipe conhece o produto e possui dados históricos, podem surgir situações que alteram o esforço e a duração previstos.

Em projetos de teste, essas incertezas podem estar relacionadas à estabilidade do software, à disponibilidade dos ambientes, à qualidade dos requisitos, à quantidade de defeitos encontrados e à participação de fornecedores externos. Por isso, o planejamento precisa reconhecer que as estimativas representam previsões e que determinadas situações podem exigir ajustes.

### 3.13.1. Fontes de incerteza

Entre as fontes mais comuns de incerteza, podemos destacar:

- Requisitos incompletos ou sujeitos a alterações.
- Complexidade técnica ainda desconhecida.
- Indisponibilidade de ambientes.
- Instabilidade das integrações.
- Dificuldade de preparação dos dados.
- Quantidade de defeitos superior à esperada.
- Necessidade de repetir testes.
- Ausência ou substituição de profissionais especializados.
- Dependências de fornecedores externos.

Esses fatores podem influenciar tanto o esforço quanto a duração do projeto.

### 3.13.2. Reservas de contingência

A reserva de contingência representa uma provisão de tempo ou recursos destinada a lidar com situações de incerteza identificadas no planejamento.

Por exemplo, se a equipe estima que determinada atividade exigirá 40 horas, mas identifica riscos que podem aumentar o esforço, poderá estabelecer uma reserva fundamentada. Essa reserva não deve ser simplesmente um percentual escolhido sem justificativa.

O ideal é relacioná-la aos riscos identificados e às condições do projeto. Exemplo:

<table><thead><tr><th>Componente</th><th>Estimativa</th></tr></thead><tbody><tr><td>Esforço planejado</td><td>40 horas</td></tr><tr><td>Reserva para contingência</td><td>8 horas</td></tr><tr><td>Total planejado</td><td>48 horas</td></tr></tbody></table>

A reserva de contingência pode ser utilizada quando ocorrerem as situações previstas ou quando os critérios estabelecidos para sua utilização forem atendidos.

### 3.13.3. Reserva de gerenciamento

A reserva de gerenciamento é diferente da reserva de contingência. Ela pode ser mantida pela gestão para lidar com situações imprevistas que não estavam contempladas na análise detalhada dos riscos.

Enquanto a reserva de contingência está relacionada a incertezas identificadas, a reserva de gerenciamento oferece uma margem para situações não previstas, conforme as regras de governança da organização. A forma de controle e autorização dessas reservas depende da metodologia e das políticas adotadas no projeto.

### 3.13.4. Não confundir reserva com estimativa inflada

É importante diferenciar uma reserva planejada de uma estimativa artificialmente aumentada. Quando os profissionais acrescentam horas sem justificar os motivos, apenas para se protegerem de possíveis cobranças, a organização perde transparência e dificulta o acompanhamento.

Uma estimativa consistente deve apresentar:

- Trabalho considerado.
- Premissas utilizadas.
- Fatores de incerteza.
- Método de estimativa.
- Responsáveis pela avaliação.
- Reservas, quando aplicáveis.
- Critérios para atualização.

A transparência permite que gestores e stakeholders compreendam as razões pelas quais determinada previsão foi construída.

### 3.13.5. Controle das estimativas durante a execução

Depois que o projeto começa, as estimativas precisam ser comparadas com os resultados reais. Considere uma atividade estimada em 40 horas.

Ao final da execução, a equipe registra 52 horas de trabalho.

A diferença é:

**ΔE = 52 − 40 = 12 horas**

A variação percentual em relação à estimativa inicial é:

**V = (52 − 40) / 40 × 100 → V = 30%**

Nesse caso, o esforço realizado foi 30% superior ao estimado. Essa diferença precisa ser analisada.

Talvez a atividade tenha apresentado requisitos mais complexos, dependências não identificadas, defeitos inesperados ou indisponibilidade do ambiente.

O objetivo não deve ser simplesmente responsabilizar quem estimou, mas compreender as causas do desvio e utilizar o aprendizado para melhorar as próximas estimativas.

### 3.13.6. Estimativa restante e previsão de conclusão

O acompanhamento também deve considerar o trabalho que ainda falta realizar.

Uma atividade pode ter consumido menos horas do que o previsto, mas isso não significa necessariamente que será concluída antes do prazo.

Da mesma forma, uma atividade que já consumiu todo o esforço inicialmente estimado pode ainda possuir trabalho pendente.

Por isso, é importante distinguir:

- **Esforço planejado:** trabalho previsto inicialmente.
- **Esforço realizado:** trabalho efetivamente executado.
- **Esforço restante:** trabalho que ainda precisa ser realizado.
- **Estimativa revisada:** previsão atualizada considerando as informações disponíveis.

Exemplo:

<table><thead><tr><th>Indicador</th><th>Valor</th></tr></thead><tbody><tr><td>Esforço planejado</td><td>80 horas</td></tr><tr><td>Esforço realizado</td><td>50 horas</td></tr><tr><td>Esforço restante estimado</td><td>40 horas</td></tr><tr><td>Previsão atualizada de esforço total</td><td>90 horas</td></tr></tbody></table>

A equipe já executou 50 horas, mas estima que ainda precisará de 40 horas para concluir o trabalho.

A previsão atualizada passa a ser de 90 horas, dez horas acima da estimativa inicial. Essa informação permite avaliar os impactos e discutir alternativas.

### 3.13.7. Aprendizado organizacional

Os registros de estimativas e resultados reais podem formar uma base histórica para projetos futuros.

Uma organização que registra esforço planejado, esforço realizado, complexidade, tipo de teste, quantidade de defeitos e condições de execução passa a ter informações mais úteis para estimar novas iniciativas.

Com o tempo, essas informações podem ajudar a:

- Melhorar as estimativas.
- Identificar atividades que frequentemente apresentam desvios.
- Compreender fatores que aumentam o esforço.
- Comparar projetos semelhantes.
- Planejar melhor a capacidade das equipes.
- Identificar oportunidades de automação.
- Reduzir incertezas.

A estimativa deixa de depender exclusivamente da memória individual e passa a incorporar o conhecimento acumulado pela organização.

## 3.14. Estudo de caso: Projeto Alfa — Dimensionando e organizando os testes do ERP

Nos capítulos anteriores, estruturamos o Projeto Alfa, definindo seus objetivos, escopo, entregáveis e EAP. Agora vamos avançar para o dimensionamento do trabalho.

O objetivo é demonstrar como a equipe pode utilizar a estrutura já aprovada para estimar o esforço, identificar os recursos necessários, organizar as dependências e construir um cronograma de referência.

Os valores apresentados são hipotéticos e têm finalidade didática. Eles não representam dados reais de produtividade ou custos de uma organização específica.

### 3.14.1. Retomando a EAP do Projeto Alfa

No Capítulo 2, construímos a seguinte estrutura:

- 1.1. Gerenciamento do projeto.
- 1.2. Planejamento dos testes.
- 1.3. Preparação da infraestrutura.
- 1.4. Execução dos testes.
- 1.5. Gestão de defeitos.
- 1.6. Encerramento.

Essa estrutura será a referência para o dimensionamento. Não vamos alterar o escopo neste momento. O objetivo é compreender quanto trabalho será necessário para produzir os resultados já definidos.

### 3.14.2. Premissas utilizadas para estimar

Antes de apresentar os valores, precisamos estabelecer algumas premissas. Para o exemplo, vamos considerar:

- O ERP possui seis módulos principais.
- A equipe de QA conta com três analistas de testes.
- Cada analista dispõe de seis horas produtivas por dia para o projeto.
- Existe um profissional de automação disponível parcialmente.
- Os testes de performance e segurança contarão com especialistas.
- A equipe de desenvolvimento será responsável pelas correções.
- Os ambientes serão disponibilizados pela área de infraestrutura.
- Os representantes do negócio participarão da homologação.
- O projeto utilizará uma ferramenta para registro dos testes e defeitos.

Essas premissas permitem construir uma estimativa inicial coerente.

### 3.14.3. Estimativa de esforço por pacote de trabalho

A equipe analisa os pacotes de trabalho e estima o esforço necessário para sua realização.

<table><thead><tr><th>Código</th><th>Pacote de trabalho</th><th>Esforço estimado</th></tr></thead><tbody><tr><td>1.1</td><td>Gerenciamento do projeto</td><td>40 h</td></tr><tr><td>1.2</td><td>Planejamento dos testes</td><td>48 h</td></tr><tr><td>1.3</td><td>Preparação da infraestrutura</td><td>40 h</td></tr><tr><td>1.4.1</td><td>Testes funcionais</td><td>96 h</td></tr><tr><td>1.4.2</td><td>Testes de integração e API</td><td>64 h</td></tr><tr><td>1.4.3</td><td>Testes de performance</td><td>32 h</td></tr><tr><td>1.4.4</td><td>Testes de segurança</td><td>32 h</td></tr><tr><td>1.4.5</td><td>Testes de regressão</td><td>48 h</td></tr><tr><td>1.4.6</td><td>Homologação</td><td>24 h</td></tr><tr><td>1.5</td><td>Gestão de defeitos e retestes</td><td>64 h</td></tr><tr><td>1.6</td><td>Encerramento</td><td>16 h</td></tr><tr><td><strong>Total</strong></td><td></td><td><strong>504 h</strong></td></tr></tbody></table>

O esforço total estimado é de 504 horas-pessoa.

É importante observar que a tabela representa uma estimativa inicial. Durante o planejamento detalhado, alguns pacotes poderão ser decompostos em atividades menores e receber estimativas mais específicas.

### 3.14.4. Distribuição dos recursos

A equipe precisa identificar quais profissionais participarão de cada frente.

<table><thead><tr><th>Perfil</th><th>Participação principal</th></tr></thead><tbody><tr><td>Gerente de testes</td><td>Planejamento, coordenação e acompanhamento.</td></tr><tr><td>Analistas de testes</td><td>Análise, elaboração e execução dos testes funcionais e de integração.</td></tr><tr><td>Engenheiro de automação</td><td>Preparação e execução dos testes automatizados.</td></tr><tr><td>Especialista em performance</td><td>Avaliação de desempenho e análise dos resultados.</td></tr><tr><td>Especialista em segurança</td><td>Avaliação dos aspectos de segurança definidos no escopo.</td></tr><tr><td>Profissionais de desenvolvimento</td><td>Análise e correção dos defeitos.</td></tr><tr><td>Infraestrutura</td><td>Preparação e manutenção dos ambientes.</td></tr><tr><td>Representantes do negócio</td><td>Homologação das funcionalidades.</td></tr></tbody></table>

A quantidade de profissionais não deve ser definida exclusivamente pelo esforço total. É necessário verificar as competências exigidas, a disponibilidade e as dependências.

Por exemplo, os testes de performance e segurança possuem estimativas próprias e dependem de profissionais especializados.

### 3.14.5. Capacidade produtiva da equipe

Considerando os três analistas de testes, cada um com seis horas produtivas por dia, temos:

**C = 3 × 6 → C = 18 horas-pessoa/dia**

Em uma semana de cinco dias úteis:

**C<sub>semanal</sub> = 18 × 5 → C<sub>semanal</sub> = 90 horas-pessoa**

Essa capacidade representa a contribuição diária e semanal dos três analistas, sem incluir os demais especialistas. Não devemos dividir automaticamente as 504 horas por 18 horas diárias e concluir que o projeto terminará em aproximadamente 28 dias úteis.

Isso seria incorreto porque parte do esforço está distribuída entre diferentes perfis, existem dependências, algumas atividades podem acontecer em paralelo e outras dependem da conclusão de etapas anteriores.

A capacidade da equipe precisa ser analisada em conjunto com a sequência do trabalho.

### 3.14.6. Identificação das principais dependências

A equipe identifica algumas dependências importantes:

<table><thead><tr><th>Atividade</th><th>Dependência</th></tr></thead><tbody><tr><td>Elaboração dos cenários</td><td>Requisitos disponíveis e analisados.</td></tr><tr><td>Preparação dos dados</td><td>Cenários e regras de negócio definidos.</td></tr><tr><td>Execução dos testes funcionais</td><td>Ambiente e versão do sistema disponíveis.</td></tr><tr><td>Testes de integração</td><td>Interfaces e serviços externos acessíveis.</td></tr><tr><td>Testes de performance</td><td>Ambiente preparado e cenários definidos.</td></tr><tr><td>Testes de segurança</td><td>Ambiente e autorizações disponíveis.</td></tr><tr><td>Homologação</td><td>Versão adequada e resultados preliminares disponíveis.</td></tr><tr><td>Relatório final</td><td>Resultados consolidados.</td></tr></tbody></table>

Essas dependências precisam ser consideradas na construção do cronograma.

### 3.14.7. Construção de um cronograma de referência

Considerando as estimativas, os recursos e as dependências, a equipe propõe um cronograma inicial de oito semanas.

O cronograma abaixo representa uma organização didática simplificada.

<table><thead><tr><th>Atividade</th><th>Período previsto</th><th>Observação</th></tr></thead><tbody><tr><td>Gerenciamento e acompanhamento</td><td>Semanas 1 a 8</td><td>Atividade contínua.</td></tr><tr><td>Planejamento dos testes</td><td>Semanas 1 e 2</td><td>Definição e aprovação do planejamento.</td></tr><tr><td>Preparação da infraestrutura</td><td>Semanas 1 e 2</td><td>Configuração e validação dos ambientes.</td></tr><tr><td>Testes funcionais</td><td>Semanas 3 a 5</td><td>Avaliação dos módulos do ERP.</td></tr><tr><td>Testes de integração e API</td><td>Semanas 4 a 6</td><td>Dependem da disponibilidade das interfaces.</td></tr><tr><td>Testes de performance</td><td>Semanas 5 e 6</td><td>Dependem do ambiente e dos cenários definidos.</td></tr><tr><td>Testes de segurança</td><td>Semanas 5 e 6</td><td>Dependem de ambiente e autorização.</td></tr><tr><td>Testes de regressão</td><td>Semanas 6 e 7</td><td>Verificação após correções e alterações.</td></tr><tr><td>Homologação</td><td>Semana 7</td><td>Participação dos representantes do negócio.</td></tr><tr><td>Encerramento</td><td>Semana 8</td><td>Consolidação e comunicação dos resultados.</td></tr></tbody></table>

A gestão de defeitos e os retestes acontecem de maneira distribuída durante as semanas de execução.

Essa proposta considera que algumas atividades acontecem em paralelo, mas também respeita as dependências necessárias.

O cronograma definitivo precisaria ser validado com os responsáveis pelos recursos e pelas entregas.

### 3.14.8. Análise de riscos do cronograma

Depois de construir o cronograma, a equipe identifica situações que podem comprometer as datas.

<table><thead><tr><th>Risco</th><th>Possível impacto</th><th>Ação preventiva</th></tr></thead><tbody><tr><td>Atraso na preparação do ambiente</td><td>Adiamento dos testes de sistema.</td><td>Acompanhar a infraestrutura desde o início.</td></tr><tr><td>Indisponibilidade das APIs externas</td><td>Atraso nos testes de integração.</td><td>Confirmar previamente os acessos e disponibilidades.</td></tr><tr><td>Excesso de defeitos</td><td>Aumento do esforço de correção e reteste.</td><td>Reservar capacidade para retestes e regressão.</td></tr><tr><td>Ausência de especialista</td><td>Atraso em atividades especializadas.</td><td>Confirmar disponibilidade e prever alternativas.</td></tr><tr><td>Alterações frequentes no ERP</td><td>Necessidade de repetir testes.</td><td>Controlar versões e alterações disponibilizadas.</td></tr></tbody></table>

Observe que o planejamento de riscos já aparece aqui como parte da organização do projeto, mas sua análise detalhada será aprofundada no Capítulo 4.

### 3.14.9. O que aconteceria se o prazo fosse reduzido?

Imagine que a direção da empresa solicite a conclusão dos testes em apenas seis semanas, em vez das oito semanas inicialmente planejadas.

O gerente de projetos não deve simplesmente reduzir as durações das atividades. É necessário analisar alternativas e seus impactos.

#### Alternativa 1 — Ampliar a equipe

A organização pode disponibilizar profissionais adicionais para determinadas atividades.

Entretanto, será necessário considerar o tempo de integração dos novos profissionais e a possibilidade de divisão do trabalho.

#### Alternativa 2 — Executar mais atividades em paralelo

A equipe pode avaliar se determinadas atividades podem começar antes, desde que suas dependências estejam atendidas.

#### Alternativa 3 — Automatizar atividades repetitivas

A automação pode reduzir o esforço de determinadas execuções, mas exige preparação, desenvolvimento e manutenção dos scripts.

#### Alternativa 4 — Priorizar por criticidade

A equipe pode priorizar funcionalidades e cenários de maior impacto, desde que a decisão seja discutida e aprovada pelos responsáveis.

#### Alternativa 5 — Rever o escopo

A organização pode decidir que determinados testes serão realizados em outro momento ou em uma etapa posterior, desde que os riscos e impactos sejam formalmente avaliados.

Nenhuma dessas alternativas é automaticamente adequada. A decisão depende das condições do projeto e do nível de qualidade esperado.

### 3.14.10. Resultado do dimensionamento

Ao final dessa etapa, o Projeto Alfa passa a possuir uma referência inicial para sua execução. A equipe conhece:

- O esforço estimado por pacote de trabalho.
- Os perfis profissionais necessários.
- A capacidade produtiva disponível.
- As principais dependências.
- A sequência das atividades.
- Os períodos previstos para execução.
- Os riscos que podem comprometer o cronograma.

O projeto deixa de possuir apenas uma estrutura de trabalho e passa a ter uma visão de como esse trabalho poderá ser realizado.

### 3.14.11. O que aprendemos com o Projeto Alfa?

O estudo de caso demonstra que estimativas, recursos e cronograma precisam ser construídos de maneira integrada.

Não basta conhecer o esforço total. É necessário verificar quem realizará o trabalho, em quais períodos, com quais recursos e respeitando quais dependências.

Também aprendemos que o cronograma não é apenas uma representação de datas. Ele expressa uma lógica de execução e precisa ser compatível com as condições reais do projeto.

## 3.15. Síntese do capítulo

As estimativas, o dimensionamento dos recursos e a construção do cronograma são atividades fundamentais para transformar o planejamento estrutural em uma proposta viável de execução.

No capítulo anterior, aprendemos a definir o que precisa ser realizado. Neste capítulo, avançamos para compreender quanto trabalho será necessário, quais recursos deverão estar disponíveis e como organizar as atividades ao longo do tempo.

Ao longo do estudo, compreendemos que:

- As estimativas permitem prever o esforço, a duração e os custos necessários para realizar o projeto.
- Uma estimativa é uma previsão baseada nas informações disponíveis, não uma garantia de execução.
- Esforço, duração e custo são conceitos diferentes, embora estejam relacionados.
- As características do produto, do processo, das pessoas e do contexto influenciam as estimativas.
- Existem diferentes técnicas de estimativa, como julgamento de especialistas, analogia, dados históricos, proporções, extrapolação, três pontos, Planning Poker e Wideband Delphi.
- A escolha da técnica depende da complexidade do trabalho, da disponibilidade de dados e da experiência dos profissionais.
- O dimensionamento dos recursos precisa considerar quantidade, disponibilidade e competências.
- A capacidade produtiva representa o trabalho que pode ser realizado em determinado período.
- A alocação de recursos deve considerar dependências e possíveis conflitos.
- O sequenciamento organiza as atividades conforme suas relações lógicas.
- O cronograma apresenta a distribuição temporal do trabalho.
- O Gráfico de Gantt permite visualizar atividades, durações, dependências e marcos.
- O caminho crítico identifica a sequência de atividades que determina a duração mínima do projeto.
- As reservas e o controle das estimativas ajudam a lidar com incertezas.
- Em ambientes ágeis, as estimativas podem ser relativas e revisadas a cada ciclo.

A principal mensagem deste capítulo é que um projeto de teste precisa ser dimensionado de acordo com o trabalho que realmente será necessário para alcançar seus objetivos.

Não basta definir uma data de entrega ou estabelecer uma quantidade de profissionais. É necessário compreender as atividades, estimar seu esforço, avaliar a capacidade disponível, identificar dependências e organizar uma sequência de execução coerente.

No Projeto Alfa, vimos como a EAP construída no Capítulo 2 pode servir de base para estimar os pacotes de trabalho, identificar recursos e elaborar um cronograma.

Essa integração entre escopo, esforço, recursos e tempo permite que o gerente de projetos tome decisões mais fundamentadas e apresente alternativas quando as condições planejadas não forem compatíveis com as necessidades da organização.

No próximo capítulo, avançaremos para outra dimensão essencial do gerenciamento: a gestão de riscos, métricas e indicadores, compreendendo como identificar incertezas, acompanhar o desempenho e utilizar informações para orientar decisões durante a execução dos projetos de teste.
