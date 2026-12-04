# Planejamento da etapa 2 do Cuidado Pet

Entregar a primeira versão funcional do Cuidado Pet: o tutor cadastra seu pet, agenda um serviço e acompanha o atendimento; o funcionário consulta a agenda e informa quando o pet está pronto.

Este planejamento organiza o trabalho a executar. A implementação ainda não foi iniciada. O repositório Git, a documentação do produto, a logo e o protótipo são o ponto de partida.

Para acompanhar as cinco atividades e suas dependências, consulte o [planejamento geral de desenvolvimento](PLANEJAMENTO_GERAL.md).

## 1 Objetivo e limites da entrega

O [enunciado da atividade 2](https://mateusvalente.github.io/programacao-para-internet/pages/atividades/atividades-projeto-integrador.html#atividade-2) exige Node + Express, interface própria com HTML semântico, CSS e JavaScript, integração por `fetch`, Git e Docker. Também exige validação no servidor, status HTTP coerentes, feedback na interface, persistência ou estratégia explicada e execução documentada.

| Incluído nesta etapa | Reservado para evoluções futuras |
|---|---|
| Cadastro e login de tutor | Catálogo, carrinho, checkout e pagamentos |
| Cadastro e listagem dos próprios pets | Adoção e envio de documentos |
| Listagem de banho, tosa e consulta | Gráficos e administração avançada |
| Consulta de horários e criação de agendamento | Integrações com WhatsApp, SMS e e-mail |
| Consulta dos próprios agendamentos e aviso de pet pronto | Interface em React ou Next.js, prevista na etapa 3 |
| Agenda do funcionário e atualização do atendimento | Publicação em cloud e arquitetura da etapa 4 |

Fluxo de aceite: **cadastro/login → cadastrar pet → escolher serviço → escolher pet → escolher data e horário → revisar → confirmar → funcionário inicia e finaliza o atendimento → tutor recebe aviso no sistema**.

## 2 Decisões propostas para manter a implementação simples

Estas escolhas orientam o planejamento e devem ser registradas no README durante a implementação.

| Tema | Proposta inicial |
|---|---|
| Interface | HTML, CSS e JavaScript do navegador, seguindo a identidade do Figma |
| Servidor | Express entrega a API e os arquivos estáticos da interface na mesma origem |
| Dados | SQLite, com banco em volume Docker para preservar os dados ao recriar o contêiner |
| Perfis | Tutor e funcionário; criação pública de contas somente para tutores |
| Funcionário | Conta de demonstração criada por comando de preparação, sem cadastro público desse perfil |
| Agenda | Uma agenda compartilhada, capacidade de um atendimento por horário e blocos de 60 minutos |
| Expediente inicial | Segunda a sábado, das 09h às 17h, com início do último atendimento às 16h |
| Datas | Referência de horário do estabelecimento: America/Sao_Paulo; conversão consistente entre interface e servidor |
| Serviços | Banho, tosa e consulta cadastrados por preparação inicial; preços fictícios para demonstração |
| Atendimento | Estados: agendado → em atendimento → pronto para retirada |
| Aviso | Mensagem destacada em Meus Agendamentos, atualizada por consulta à API; sem serviço externo de mensagens |
| Autenticação | Sessão no servidor, cookie de sessão e senhas armazenadas com hash adequado |

O horário, a capacidade e a duração são simplificações do MVP. Confirmá-los no primeiro bloco de trabalho antes de construir a disponibilidade.

## 3 Organização dos arquivos

Estrutura proposta, preservando os arquivos existentes:

```text
Cuidado-Pet/
├─ apps/
│  ├─ api/
│  │  ├─ src/          # servidor, rotas, validações e acesso aos dados
│  │  ├─ tests/        # integração da API e regras principais
│  │  ├─ package.json
│  │  ├─ package-lock.json
│  │  ├─ Dockerfile
│  │  └─ .dockerignore
│  └─ web/
│     ├─ index.html
│     ├─ css/
│     ├─ js/
│     └─ assets/
├─ docs/               # contrato da API, decisões e roteiro de testes
├─ compose.yaml
├─ .env.example
├─ .gitignore
├─ README.md
├─ DOCUMENTACAO_CUIDADO_PET.md
├─ PLANEJAMENTO_ETAPA_2.md
└─ LogoCuidadoPet.png
```

O build Docker deverá incluir a API e os arquivos de `apps/web`. O banco ficará em diretório de dados ignorado pelo Git e montado como volume no Compose.

## 4 Tarefas na ordem de execução

### Bloco 1 Preparar a base

- [ ] Confirmar as regras da agenda e os limites do MVP descritos acima.
- [ ] Conferir Node, npm, Git e Docker disponíveis para desenvolvimento; registrar versões utilizadas.
- [ ] Criar a estrutura de pastas, configuração do projeto e scripts de execução.
- [ ] Configurar `.gitignore`, `.env.example` e instalação reproduzível pelo arquivo de dependências travadas.
- [ ] Criar a base do README e iniciar commits pequenos, com mensagens que descrevam cada entrega.
- [ ] Criar `GET /health` e servir uma página inicial pelo Express.
- [ ] Criar Dockerfile, `.dockerignore` e `compose.yaml` básicos desde este bloco.

**Pronto quando:** a página abre e `/health` responde, tanto na execução local documentada quanto pelo Compose.

### Bloco 2 Preparar dados e contrato da API

- [ ] Criar tabelas de usuários, sessões, pets, serviços e agendamentos.
- [ ] Relacionar cada pet ao seu tutor e cada agendamento ao pet, serviço e horário.
- [ ] Salvar no agendamento o valor aplicado na confirmação e seu status.
- [ ] Criar inicialização do banco e comando idempotente para dados fictícios de demonstração.
- [ ] Preparar a conta de funcionário sem gravar senha real no código ou no Git.
- [ ] Definir os formatos JSON de requisições, respostas e erros em `docs/`.
- [ ] Garantir reserva atômica do horário no banco, inclusive para duas solicitações simultâneas.
- [ ] Configurar o volume persistente e explicar como criar, manter e reiniciar o ambiente de demonstração.

**Pronto quando:** os dados de demonstração são preparados por comando documentado e permanecem após reiniciar a aplicação.

### Bloco 3 Implementar acesso e pets

- [ ] Implementar cadastro, login, consulta da sessão e logout.
- [ ] Validar nome, e-mail, senha e duplicidade de e-mail no servidor.
- [ ] Armazenar hash da senha e impedir que credenciais apareçam nas respostas e nos logs.
- [ ] Aplicar proteção de sessão e de requisições que alteram dados conforme o mecanismo adotado.
- [ ] Implementar cadastro e listagem de pets com nome, espécie, porte e tutor responsável.
- [ ] Restringir cada tutor aos próprios dados e impedir que altere seu perfil para funcionário.
- [ ] Construir telas de cadastro, login e Meus Pets, incluindo formulário para novo pet.

**Pronto quando:** o tutor entra, cadastra um pet, sai e volta a acessar seus dados; outro tutor não consegue consultá-los.

### Bloco 4 Implementar agendamento completo

- [ ] Listar serviços com descrição, duração e preço.
- [ ] Calcular horários disponíveis a partir das regras de expediente e das reservas existentes.
- [ ] Validar pet pertencente ao tutor, serviço existente, data futura e horário permitido.
- [ ] Revalidar a disponibilidade no momento da confirmação e bloquear reserva duplicada.
- [ ] Construir Home, Serviços, escolha do pet, escolha de data/horário, revisão e confirmação.
- [ ] Mostrar sucesso e listar os agendamentos do tutor com dados e status.
- [ ] Desabilitar o envio durante a confirmação e tratar o caso de horário ocupado por outra pessoa.

**Pronto quando:** um agendamento criado pela interface aparece na API e na lista do tutor; o mesmo horário não pode ser reservado novamente.

### Bloco 5 Implementar atendimento e aviso

- [ ] Criar a tela do funcionário com os serviços do dia e identificação do pet e tutor.
- [ ] Permitir iniciar um atendimento e depois marcá-lo como pronto para retirada.
- [ ] Validar as transições de status no servidor e impedir alterações por tutores.
- [ ] Consultar atualizações na tela do tutor, sem exigir uma nova sessão de login.
- [ ] Exibir aviso visível quando o pet estiver pronto, acompanhado de texto explicativo.

**Pronto quando:** a alteração feita pelo funcionário aparece para o tutor, e um tutor não consegue usar os endpoints do funcionário.

### Bloco 6 Concluir integração e experiência de uso

- [ ] Centralizar chamadas com `fetch`, tratamento de respostas e erros de rede.
- [ ] Implementar estados carregando, vazio, erro e sucesso nas consultas e formulários.
- [ ] Tratar sessão expirada e oferecer mensagens compreensíveis, sem detalhes internos do servidor.
- [ ] Aplicar logo, cores, tipografia e layout do protótipo em desktop e mobile.
- [ ] Conferir rótulos de campos, foco visível, teclado, contraste e mensagens que não dependam apenas de cor.
- [ ] Definir limites de entrada e respostas para dados inválidos, acesso negado e recursos inexistentes.

**Pronto quando:** o fluxo pode ser usado em tela pequena e por teclado, e falhas da API geram orientação útil.

### Bloco 7 Validar e preparar a entrega

- [ ] Executar os cenários de teste da seção 6 e registrar resultados.
- [ ] Completar o README com pré-requisitos, variáveis, instalação, preparação dos dados, execução, testes e decisões.
- [ ] Documentar `docker compose up --build` e qualquer preparação necessária em comandos copiáveis.
- [ ] Conferir caminhos de build, portas, volume, configuração e health check no Docker.
- [ ] Testar um checkout limpo seguindo somente o README, sem corrigir arquivos manualmente.
- [ ] Atualizar a documentação do produto para distinguir o que foi implementado do que continua planejado.
- [ ] Preparar capturas do fluxo, exemplo de chamada à API e uma identificação da versão de entrega.
- [ ] Versionar e enviar as alterações ao GitHub, conferindo os arquivos publicados e a ausência de segredos.

**Pronto quando:** outra pessoa consegue clonar, iniciar e executar o fluxo completo usando apenas a documentação.

## 5 Endpoints planejados

Os nomes abaixo são uma proposta de contrato; registrá-los antes de integrar as telas.

| Método e rota | Finalidade | Acesso |
|---|---|---|
| `GET /health` | Verificar funcionamento do serviço | Público |
| `POST /api/auth/register` | Cadastrar tutor | Público |
| `POST /api/auth/login` | Iniciar sessão | Público |
| `GET /api/auth/me` | Consultar usuário autenticado | Autenticado |
| `POST /api/auth/logout` | Encerrar sessão | Autenticado |
| `GET /api/pets` | Listar os próprios pets | Tutor |
| `POST /api/pets` | Cadastrar pet | Tutor |
| `GET /api/services` | Listar serviços | Autenticado |
| `GET /api/availability?date=...&serviceId=...` | Consultar horários livres | Tutor |
| `POST /api/appointments` | Confirmar agendamento | Tutor |
| `GET /api/appointments` | Listar os próprios agendamentos | Tutor |
| `GET /api/staff/appointments?date=...` | Consultar agenda por dia | Funcionário |
| `PATCH /api/staff/appointments/:id/status` | Atualizar status do atendimento | Funcionário |

Padronizar respostas: `200` para consultas e atualizações com resposta, `201` para criação, `204` para logout sem corpo, `400` para entrada inválida, `401` para sessão ausente, `403` para função não permitida, `404` para recurso inexistente ou não acessível ao usuário, `409` para conflito e `500` para falha interna sem exposição de detalhes.

## 6 Cenários de teste e evidências

Automatizar as regras centrais e a integração da API; verificar visualmente a interface e a execução completa no Docker.

| Cenário | Resultado esperado |
|---|---|
| Cadastro válido e login/logout | Conta criada, sessão funcional e encerrada corretamente |
| E-mail repetido ou dados inválidos | Operação recusada com mensagem e status adequados |
| Usuário sem sessão ou com perfil incorreto | Acesso bloqueado pelo servidor |
| Tutor tenta usar pet ou agendamento de outro tutor | Dados não expostos e operação bloqueada |
| Agendamento válido | Registro persistido com pet, serviço, preço, horário e status corretos |
| Data passada ou horário fora do expediente | Reserva recusada |
| Duas reservas simultâneas para o mesmo horário | Apenas uma confirmada; a outra recebe conflito |
| Atualização de status válida e inválida | Sequência permitida funciona; salto ou regressão indevida é recusado |
| Funcionário finaliza atendimento | Tutor visualiza o aviso de pronto para retirada |
| Lista sem pets, sem agenda ou sem horários | Estado vazio orienta o próximo passo |
| API indisponível e erro de validação | Interface encerra carregamento, mostra erro e permite tentar novamente |
| Reinício/recriação do contêiner com volume mantido | Pets e agendamentos permanecem salvos |
| Checkout limpo e preparação dos dados repetida | Execução documentada funciona e não duplica dados iniciais |
| Mobile e navegação por teclado | Fluxo principal acessível, sem controles cortados ou inacessíveis |

Registrar comandos executados e resultados, capturas das telas principais, resposta de `/health` e demonstração da persistência. Usar somente dados fictícios nas evidências.

## 7 Checklist final da etapa 2

- [ ] Histórico Git com commits compreensíveis e versão de entrega identificada.
- [ ] README com instalação, execução completa e decisões.
- [ ] API Express com `/health`, recursos do domínio e validação no servidor.
- [ ] Interface própria em HTML, CSS e JavaScript consumindo a API com `fetch`.
- [ ] Fluxo completo de agendamento, atendimento e aviso de pet pronto.
- [ ] Status HTTP coerentes e estados de carregamento, sucesso, vazio e erro.
- [ ] Dados persistidos e estratégia documentada.
- [ ] Dockerfile, `.dockerignore`, `compose.yaml` e volume funcional.
- [ ] `.env.example` com exemplos sem segredos reais; configuração local ignorada pelo Git.
- [ ] Testes e evidências registrados; execução validada a partir de checkout limpo.

## 8 Como acompanhar o trabalho

Executar os blocos na ordem apresentada. Para cada tarefa, registrar responsável e situação: **A fazer**, **Em andamento**, **Em validação** ou **Concluída**. Marcar a caixa apenas depois de verificar o resultado.

Os blocos 3 a 5 dependem do modelo de dados e do contrato da API. O refinamento visual pode avançar após a definição das telas; os testes, o Docker e a documentação devem acompanhar cada bloco. Datas e divisão entre integrantes podem ser preenchidas conforme o prazo da disciplina e a disponibilidade da equipe.
