# Planejamento de desenvolvimento do Cuidado Pet

Desenvolver o Cuidado Pet nas cinco atividades do projeto integrador, mantendo o fluxo de agendamento e acompanhamento do atendimento como núcleo do produto. Cada atividade aproveita a anterior e acrescenta uma entrega verificável.

Base: [enunciado das atividades](https://mateusvalente.github.io/programacao-para-internet/pages/atividades/atividades-projeto-integrador.html), [documentação do produto](DOCUMENTACAO_CUIDADO_PET.md) e [planejamento detalhado da etapa 2](PLANEJAMENTO_ETAPA_2.md).

## 1 Visão geral e situação atual

| Atividade | Resultado esperado | Situação de partida |
|---|---|---|
| 1 Descoberta e protótipo | Produto definido, pesquisa justificada e protótipo navegável | Revisão técnica e protótipo entregues; validações humanas e origem da logo pendentes |
| 2 Primeira versão funcional | Interface própria, API Express e execução com Docker | Implementada e testada em navegador, API e Docker |
| 3 Interface com framework | Mesmo fluxo em Next.js, mantendo a API Express | Implementada, comparada e testada |
| 4 Segurança arquitetura e cloud | Casos de uso organizados, controles testados e aplicação publicada | Publicada no Railway; consulta RailQL indisponível na conta |
| 5 Apresentação final | Demonstração e evidências da evolução do produto | Roteiro, vídeo e capturas prontos; ensaio e apresentação pela equipe pendentes |

As caixas marcadas representam entregas verificadas. As demais incluem validações humanas, confirmação da origem dos recursos e a consulta remota detalhada de logs/métricas. Consulte [o estado da entrega](STATUS_ENTREGA.md) para os limites de cada verificação.

## 2 Escopo comum às atividades

**Fluxo principal do tutor:** cadastro e login → cadastro do pet → escolha de serviço → pet → data e horário → revisão → confirmação → consulta dos agendamentos → aviso de pronto para retirada.

**Fluxo principal do funcionário:** login → agenda do dia → iniciar atendimento → marcar como pronto → atualização exibida ao tutor.

| Prioridade | Funcionalidades |
|---|---|
| Obrigatórias para o MVP planejado | Cadastro e login, pets, serviços, disponibilidade, agendamento, agenda do funcionário, status e aviso no próprio sistema |
| Evoluções após estabilizar as entregas obrigatórias | Catálogo, carrinho, checkout, histórico ampliado, confirmação por canal externo |
| Melhorias futuras | Adoção completa, documentos, gráficos, múltiplas unidades e administração avançada |

A redução do escopo deve aparecer na documentação e no protótipo. Loja e adoção continuam como visão de evolução do produto; o fluxo principal implementado precisa funcionar por completo em todas as versões.

**Decisões propostas:** HTML/CSS/JavaScript na atividade 2; Next.js na atividade 3; API Express preservada; SQLite com volume persistente na primeira versão; perfis tutor e funcionário; aviso de pet pronto dentro do aplicativo. As regras de expediente, duração e capacidade estão detalhadas no plano da etapa 2 e devem ser confirmadas antes da implementação.

## 3 Atividade 1 Descoberta e protótipo

**Objetivo:** demonstrar o problema, definir o produto e permitir que outra pessoa percorra o fluxo principal no protótipo.

### Tarefas de produto e pesquisa

- [x] Revisar nome, frase curta, problema, público, contexto, proposta de valor e diferencial já documentados.
- [ ] Validar as principais hipóteses com tutores e pessoas que trabalham no setor pet; registrar método, respostas, conclusões e mudanças no produto.
- [x] Revisar os perfis, a jornada principal, os requisitos funcionais e não funcionais e a prioridade deve/deveria/poderia.
- [x] Alinhar o MVP da documentação ao escopo deste planejamento.
- [x] Completar a comparação das 10 bibliotecas e dos 3 frameworks com finalidade, vantagens, limitações, licença, manutenção, documentação, comunidade e tamanho/impacto.
- [x] Corrigir links que apontam para `#`, registrar fontes oficiais e conferir as datas de consulta.
- [x] Justificar a escolha inicial das tecnologias e distinguir bibliotecas pesquisadas de dependências realmente necessárias.
- [x] Revisar segmentos de clientes, canais, relacionamento, receita ou sustentabilidade, custos, métricas de sucesso e riscos do plano de negócios.

### Tarefas de identidade e protótipo

- [ ] Preservar logo, prompt, versões e arquivos utilizados; registrar origem e licença dos recursos, incluindo fontes e ícones.
- [x] Conferir aplicação da paleta e tipografia, contraste e legibilidade em desktop e mobile.
- [x] Revisar as telas existentes do fluxo de agendamento e complementar cadastro de usuário, cadastro de pet e agenda do funcionário quando necessário.
- [x] Ligar botões e telas para permitir percorrer o fluxo feliz completo em desktop e mobile.
- [x] Demonstrar estados vazio, carregando, erro e sucesso e os caminhos de recuperação.
- [ ] Conferir a permissão de visualização do link do Figma com alguém que não seja editor do arquivo.
- [ ] Realizar uma revisão de uso com outra pessoa e registrar os problemas encontrados e as correções.
- [x] Atualizar os status da documentação conforme as evidências, sem marcar como implementado o que existe apenas no protótipo.

**Entregáveis:** documentação revisada, pesquisa tecnológica, identidade visual com origem dos recursos, plano de negócios, requisitos priorizados, evidências de validação e link do protótipo navegável.

**Concluída quando:** outra pessoa entende o problema e a proposta sem explicação oral, percorre o fluxo principal e encontra evidência para as escolhas tecnológicas.

**Dependência para a próxima atividade:** escopo, regras da agenda e jornada principal suficientemente definidos para implementação.

## 4 Atividade 2 Primeira versão funcional

**Objetivo:** transformar o protótipo em um aplicativo funcional com Node + Express, HTML, CSS, JavaScript e Docker. O [plano detalhado da etapa 2](PLANEJAMENTO_ETAPA_2.md) contém as tarefas operacionais, os endpoints e os cenários de teste.

### Ordem de desenvolvimento

- [x] Preparar pastas, scripts, dependências travadas, `.gitignore`, `.env.example` e README inicial.
- [x] Implementar `GET /health`, servidor Express e entrega dos arquivos estáticos da interface.
- [x] Criar Dockerfile, `.dockerignore` e `compose.yaml` e validar a execução inicial.
- [x] Criar banco, relacionamentos, sessões, preparação de dados fictícios e volume persistente.
- [x] Definir e documentar o contrato HTTP/JSON para acesso, pets, serviços, disponibilidade, agendamentos e atendimento.
- [x] Implementar cadastro, login, logout, perfis e restrição dos dados ao respectivo tutor.
- [x] Implementar cadastro/listagem de pets e listagem dos serviços.
- [x] Implementar disponibilidade e confirmação, impedindo datas inválidas e conflitos, inclusive em requisições simultâneas.
- [x] Implementar agenda do funcionário, transições de status e aviso de pet pronto ao tutor.
- [x] Construir as telas com HTML semântico, CSS e JavaScript, consumindo a API por `fetch`.
- [x] Tratar validações no servidor, status HTTP, sessão expirada e estados carregando, vazio, sucesso e erro na interface.
- [x] Verificar responsividade, navegação por teclado, rótulos de campos e contraste.
- [x] Testar autenticação, permissões, agendamento, conflitos e persistência; registrar resultados.
- [x] Validar os comandos do README em checkout limpo, preparar evidências e identificar a versão da entrega no Git.

**Entregáveis:** código funcional, histórico Git compreensível, README, API, interface própria, configuração Docker, `.env.example`, estratégia de dados e evidências de execução.

**Concluída quando:** uma pessoa clona o repositório, executa os comandos documentados e realiza o fluxo principal sem corrigir arquivos manualmente.

**Dependência para a próxima atividade:** API e fluxo principal estáveis; versão da interface própria preservada para comparação.

## 5 Atividade 3 Interface com framework

**Objetivo:** reconstruir a interface em Next.js, conforme a escolha inicial do projeto, preservando a API Express e comparando as duas implementações.

### Preparação e implementação

- [x] Confirmar a escolha do Next.js com base na pesquisa e registrar o motivo aplicado ao Cuidado Pet.
- [x] Identificar a versão final da atividade 2 com tag e manter seu código acessível para comparação.
- [x] Manter `apps/web` como interface própria e criar `apps/web-next` para a nova interface; documentar como executar cada uma.
- [x] Configurar o projeto, versões, comandos de desenvolvimento/build, variáveis por ambiente e integração com Docker.
- [x] Planejar rotas navegáveis para login, cadastro, pets, serviços, agendamento, confirmação, meus agendamentos e agenda do funcionário.
- [x] Criar componentes reutilizáveis para estrutura de página, navegação, campos, botões, cards, avisos e indicadores de carregamento.
- [x] Implementar os formulários e a validação na interface, mantendo a validação da API como regra definitiva.
- [x] Centralizar o consumo da API Express e preservar endpoints, payloads, status HTTP e regras de negócio.
- [x] Integrar sessão, logout e acesso por perfil; manter a autorização efetiva no servidor.
- [x] Organizar o estado de usuário, pets, filtros e agendamento; adicionar dependências somente quando houver necessidade documentada.
- [x] Preservar todos os estados da interface e mensagens úteis diante de falha da API ou sessão expirada.
- [x] Reproduzir a identidade visual e verificar uso por teclado e em telas pequenas.

### Comparação e validação

- [x] Executar os mesmos cenários do fluxo principal nas interfaces própria e Next.js.
- [x] Testar abrir uma URL diretamente, recarregar rotas válidas e tratar página inexistente.
- [x] Comparar quantidade e organização do código, experiência de desenvolvimento, tamanho e processo de build, gerenciamento de estado, testabilidade e acessibilidade.
- [x] Registrar medições com os mesmos critérios e ambiente, junto com custos e benefícios observados no projeto.
- [x] Atualizar README, instruções Docker, capturas e identificação da versão de entrega.

**Entregáveis:** interface Next.js integrada à API Express, componentes e rotas, configuração por ambiente, testes e relatório comparativo com evidências.

**Concluída quando:** o mesmo fluxo funciona em Next.js, rotas válidas sobrevivem ao recarregamento, falhas recebem feedback útil e o relatório sustenta a decisão pelo framework.

**Dependência para a próxima atividade:** interface Next.js e API funcionando juntas; testes centrais disponíveis para verificar a reorganização do back-end.

## 6 Atividade 4 Segurança arquitetura e cloud

**Objetivo:** organizar o back-end por casos de uso, demonstrar os controles de segurança e publicar a aplicação em contêineres com HTTPS.

### Organização por casos de uso

Vertical Slice reúne em uma pasta o código necessário para atender um caso de uso. Autenticação compartilhada, conexão com banco, tratamento de erros e logs podem permanecer em módulos comuns.

- [x] Mapear os casos de uso e desenhar o caminho interface → API → validação → regra → banco → resposta.
- [x] Reorganizar funcionalidades como cadastrar pet, listar pets, consultar disponibilidade, criar agendamento, listar agenda e atualizar atendimento em pastas próprias.
- [x] Reunir em cada caso de uso rota, validação, handler e acesso aos dados necessários, com testes adequados.
- [x] Separar apenas os recursos transversais em módulos compartilhados e evitar dependências circulares entre funcionalidades.
- [x] Manter o contrato HTTP e executar testes de regressão após cada migração.
- [x] Atualizar o diagrama arquitetural e registrar decisões e limitações.

### Segurança e evidências

- [x] Registrar ameaças concretas: acesso a pets de outro tutor, alteração indevida de perfil/status, abuso de login e agendamento e exposição de informações.
- [x] Validar entradas por schema, limitar payloads e controlar campos aceitos nas alterações.
- [x] Conferir consultas ao banco, serialização das respostas, renderização de conteúdo recebido e mensagens sem detalhes internos.
- [x] Revisar autenticação, sessões, proteção das requisições de alteração e autorização por perfil e recurso.
- [x] Configurar HTTPS no ambiente publicado, headers, cookies e política de origem; restringir CORS às origens necessárias quando houver acesso entre origens.
- [x] Aplicar rate limiting nas rotas sensíveis, timeouts e limites/paginação nas consultas que possam crescer.
- [x] Manter credenciais fora do Git e das imagens; usar variáveis e gerenciamento de segredos da plataforma.
- [x] Revisar dependências, imagens e configurações usadas, corrigindo problemas aplicáveis ao projeto.
- [x] Criar logs estruturados com identificação de requisição, sem senhas, tokens ou dados pessoais desnecessários.
- [x] Testar acesso indevido, entrada inválida, transições proibidas, limites de requisições e proteção de dados; associar cada controle a teste ou demonstração reproduzível.

### Publicação e operação

- [x] Escolher uma plataforma compatível com contêineres, HTTPS e persistência; registrar custos vigentes, limites, armazenamento e condições de operação antes de contratar.
- [x] Definir a topologia da interface Next.js e da API Express, com rotas públicas, rede, portas e variáveis.
- [x] Confirmar se SQLite com volume atende à plataforma e à quantidade de instâncias; manter uma instância de escrita ou planejar migração de banco com testes antes de escalar.
- [x] Definir armazenamento de sessões compatível com reinícios e com a topologia escolhida.
- [x] Testar a estratégia de persistência, criar backup e demonstrar restauração dos dados.
- [x] Executar testes e builds; construir imagens versionadas e publicá-las em registry.
- [x] Configurar os serviços cloud, segredos, volumes, preparação do banco e health checks sem alterar a imagem manualmente.
- [x] Publicar e validar URL HTTPS, login, agendamento e atendimento no ambiente remoto.
- [ ] Verificar persistência após reinício/republicação e acesso a logs e métricas de saúde e erros.
- [x] Documentar nova publicação e rollback, incluindo compatibilidade com mudanças no banco; testar o procedimento de recuperação.
- [x] Consolidar evidências, configuração sem segredos e identificação da versão publicada.

**Entregáveis:** back-end organizado por casos de uso, diagrama, registro de ameaças e controles, resultados dos testes, imagens versionadas, URL HTTPS, instruções de deploy e recuperação, health check, logs e estratégia de persistência.

**Concluída quando:** o fluxo funciona por HTTPS, o serviço reinicia sem ajustes manuais na imagem, os dados permanecem disponíveis, os casos de uso são reconhecíveis e os controles têm evidência reproduzível.

**Dependência para a próxima atividade:** versão publicada e estável, evidências organizadas e forma de recuperar a demonstração em caso de falha.

## 7 Atividade 5 Apresentação final

**Objetivo:** demonstrar o produto e explicar como requisitos, telas, API, arquitetura, segurança e infraestrutura se relacionam.

### Preparação da narrativa e dos materiais

- [x] Montar roteiro ou slides na sequência: problema e público; pesquisa e protótipo; demonstração; arquitetura; qualidade e segurança; aprendizados.
- [x] Mostrar decisões e mudanças entre as atividades, incluindo comparação entre interface própria e Next.js.
- [x] Preparar uma demonstração completa de cadastro/login, pet, agendamento, atendimento e aviso de pronto.
- [x] Incluir ao menos um erro ou recuperação durante a demonstração, como tentativa de reservar horário ocupado.
- [x] Relacionar um requisito a uma tela, endpoint, caso de uso, banco, contêiner, controle de segurança e evidência.
- [x] Explicar resultados dos testes, acessibilidade, limitações e próximas evoluções, distinguindo o implementado do planejado.
- [ ] Dividir a participação entre integrantes e ensaiar conforme o tempo disponível, incluindo perguntas sobre decisões do projeto.

### Entrega e contingência

- [x] Reunir links do repositório, release/tag apresentada, Figma, aplicação publicada e documentação das atividades.
- [x] Anexar diagrama arquitetural, resultados dos testes e slides ou roteiro final.
- [x] Preparar usuários e dados fictícios exclusivos da demonstração; verificar login e disponibilidade dos horários antes de apresentar.
- [x] Gravar vídeo curto do fluxo e salvar capturas da aplicação publicada.
- [x] Manter uma versão estável e instruções de execução local como alternativa à demonstração online.
- [ ] Conferir permissões dos links, ausência de segredos nos materiais e correspondência entre a versão demonstrada e a tag entregue.

**Entregáveis:** slides ou roteiro, demonstração, links organizados, versão identificada, resultados dos testes e materiais de contingência.

**Concluída quando:** todos participam, o fluxo é demonstrado e a equipe consegue justificar decisões concretas e apontar evidências no projeto.

## 8 Sequência e acompanhamento

Executar na ordem: **revisar atividade 1 → construir atividade 2 → migrar a interface na atividade 3 → fortalecer e publicar na atividade 4 → apresentar na atividade 5**.

| Marco | Evidência para avançar |
|---|---|
| M1 Produto e protótipo validados | Documento revisado, pesquisa completa e fluxo navegável |
| M2 MVP local funcional | Fluxo completo, API e Docker reproduzíveis |
| M3 Interface Next.js concluída | Mesmo fluxo, rotas verificadas e comparação registrada |
| M4 Aplicação publicada | HTTPS, dados persistentes, controles testados e recuperação documentada |
| M5 Entrega final preparada | Versão estável, materiais, demonstração ensaiada e contingência |

Para cada tarefa, registrar **responsável**, **prazo**, **situação** e **evidência**. Usar as situações A fazer, Em andamento, Em validação e Concluída. Preencher datas conforme o calendário da disciplina e a disponibilidade da equipe; este plano define a ordem, sem assumir um prazo que ainda não foi informado.

Documentação, testes e organização das evidências acompanham cada atividade. A coleta de material e o roteiro da apresentação podem avançar desde a primeira entrega; a demonstração final depende da versão publicada.

## 9 Organização das evidências e controle de escopo

Criar `docs/atividade-1/` até `docs/atividade-5/` conforme as entregas forem produzidas. Preservar os arquivos atuais e incluir um índice no README para localizar pesquisa, decisões, relatórios, testes e materiais de apresentação.

| Risco | Ação planejada |
|---|---|
| Excesso de funcionalidades | Concluir o fluxo principal antes de incluir loja, adoção ou novos perfis |
| Migração quebra o comportamento | Preservar contrato HTTP e repetir os cenários centrais nas atividades 3 e 4 |
| Dados somem no deploy | Validar volume, reinício, backup e restauração antes da entrega |
| Ambiente funciona só em um computador | Conferir comandos em checkout limpo e execução por Docker |
| Falta de tempo no fim | Fechar cada marco com evidências e preparar apresentação ao longo do projeto |
| Falha na apresentação online | Preparar vídeo, capturas, dados fictícios e execução local |

**Próxima ação:** aplicar entrevistas e revisão com usuários reais, confirmar origem/licença da logo e acesso ao Figma, dividir a apresentação entre integrantes e ensaiar o roteiro. A consulta RailQL remota depende da habilitação desse recurso na conta.
