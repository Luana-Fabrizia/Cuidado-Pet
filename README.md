# Cuidado Pet

Agendamento de banho, tosa e consulta com cadastro de pets, área do funcionário e acompanhamento até o aviso de pronto para retirada. Dados e preços de demonstração são fictícios.

**Aplicação publicada:** [abrir Cuidado Pet](https://web-production-49392ed8.up.railway.app). Consulte o [estado da entrega](STATUS_ENTREGA.md) para evidências e pendências de cada atividade.

## Interface Next.js da atividade 3

A interface própria permanece em `apps/web`; a interface com componentes e URLs navegáveis fica em `apps/web-next`. Ambas consomem a mesma API Express. Em um terminal execute `pnpm start` (API e interface própria em 3001); em outro:

```sh
pnpm dev:web
```

Abrir [interface Next.js](http://localhost:3000). Para produção local: `pnpm build:web` e `pnpm start:web`. `API_ORIGIN` aponta o proxy Next à API; `WEB_ORIGIN` informa à API a origem permitida da interface. Os padrões são `http://127.0.0.1:3001` e `http://localhost:3000`. Não são segredos. Use a URL localhost indicada ao testar manualmente.

`docker compose up --build -d` executa as duas interfaces e a API: Next.js em 3000 e interface própria/API em 3001. Os dados são compartilhados. Para testar a versão Next com fixture isolada, liberar as portas 3000/3001, compilar e executar `pnpm test:next`. Por exemplo, parar o Compose com `docker compose stop` antes do teste.

## Execução local

Pré-requisitos: Node.js 24 ou superior e pnpm 11.25.0. Com uma instalação padrão de Node que inclua npm, instale o gerenciador com `npm install -g pnpm@11.25.0`.

```sh
pnpm install --frozen-lockfile
pnpm start
```

Abrir [Cuidado Pet local](http://localhost:3001). O banco SQLite e os três serviços são criados automaticamente. O tutor pode criar sua própria conta na interface. Senhas têm entre 12 e 128 caracteres.

Para preparar contas fictícias de funcionário e tutor, copie `.env.example` para `.env` e preencha `DEMO_STAFF_PASSWORD` e, opcionalmente, `DEMO_TUTOR_PASSWORD` com senhas locais próprias. Em PowerShell: `Copy-Item .env.example .env`. Em seguida:

```sh
pnpm seed
pnpm start
```

O seed preserva contas existentes e cria Luna para o tutor de demonstração. Os e-mails padrão são `funcionario@cuidado.pet` e `tutor@cuidado.pet`. O arquivo `.env` é ignorado pelo Git. A senha do funcionário nunca é cadastrada pela interface pública.

## Execução com Docker

Pré-requisitos: Docker Engine/Desktop em funcionamento, Compose e acesso ao registro de imagens e dependências durante o primeiro build.

```sh
docker compose up --build -d
docker compose exec api node apps/api/src/seed.mjs
```

Preencha a senha do funcionário no `.env` antes do seed. A interface própria fica em [localhost:3001](http://localhost:3001) e o health check em [localhost:3001/health](http://localhost:3001/health). A porta é publicada somente no loopback. O Compose local usa cookies sem `Secure` para HTTP; produção exige HTTPS e configuração própria.

`docker compose down` para os serviços e mantém os dados. `docker compose up -d` volta a usar o volume `pet-data`. **Remover o volume apaga os dados**; não use `down -v` para reiniciar preservando registros.

## Fluxo de demonstração

1. Criar conta de tutor ou entrar com uma conta preparada pelo seed.
2. Cadastrar pet e escolher um serviço.
3. Selecionar data futura e horário livre, revisar e confirmar.
4. Entrar como funcionário em outro navegador/contexto, selecionar a data e iniciar o atendimento.
5. Marcar como pronto e consultar o aviso em Meus Agendamentos do tutor.

O expediente é segunda a sábado, com horários de 09h a 16h e duração de 60 minutos; uma agenda atende um pet por horário. A referência é America/Sao_Paulo, e reservas são permitidas nos próximos 90 dias. O servidor valida a disponibilidade e uma restrição única no banco impede reserva duplicada. Cancelamento, loja e adoção não fazem parte deste MVP.

## Verificação

```sh
pnpm test
pnpm test:contrast
pnpm exec playwright install chromium
pnpm test:prototype
pnpm test:ui
```

Os testes de API criam bancos isolados em `artifacts/local/`. Testes de navegador usam Chromium; para Edge instalado no Windows, definir `$env:BROWSER_CHANNEL='msedge'`. O teste da interface inicia seu próprio servidor e usa apenas dados fictícios.

## Documentação

- [Planejamento geral](PLANEJAMENTO_GERAL.md) e [etapa 2 detalhada](PLANEJAMENTO_ETAPA_2.md).
- [Produto e requisitos](DOCUMENTACAO_CUIDADO_PET.md).
- [Pesquisa tecnológica](docs/atividade-1/PESQUISA.md), [identidade](docs/atividade-1/IDENTIDADE.md) e [validação pendente com usuários](docs/atividade-1/VALIDACAO.md).
- [Protótipo HTML](design/prototipo.html) e [Figma original](https://www.figma.com/design/xYH8PBnOlPpn6YOKzXcxWI/Cuidado-Pet---Prot%C3%B3tipo?node-id=2-284).
- [Contrato da API](docs/atividade-2/API.md).
- [Comparação das interfaces](docs/atividade-3/COMPARACAO.md).
- [Arquitetura](docs/atividade-4/ARQUITETURA.md), [segurança](docs/atividade-4/SEGURANCA.md) e [publicação/recuperação](docs/atividade-4/DEPLOY.md).
- [Roteiro final](docs/atividade-5/ROTEIRO_APRESENTACAO.md), [vídeo](docs/atividade-5/evidencias/demonstracao.webm) e [captura do fluxo publicado](docs/atividade-5/evidencias/cloud-pet-pronto.png).

Para reproduzir o vídeo local: liberar portas 3000/3001, executar `pnpm exec playwright install ffmpeg`, compilar com `pnpm build:web` e rodar `pnpm test:next` com `RECORD_VIDEO=1` e `UI_EVIDENCE_DIR=docs/atividade-5/evidencias`. Em PowerShell, definir essas variáveis com `$env:NOME='valor'`. O vídeo usa dados isolados de teste e não grava a área de trabalho do usuário. Para verificar o ambiente remoto: `node scripts/check-remote.mjs`, com as credenciais fictícias locais configuradas. Esse comando cria dados de demonstração na aplicação publicada.

Para gerar credenciais fictícias próprias sem sobrescrever um `.env` existente: `node scripts/create-demo-env.mjs`. Consulte o arquivo local para entrar como funcionário ou tutor de demonstração. Os valores não são incluídos no Git. Backup: `pnpm backup`; teste de restauração isolada: `pnpm test:backup`.

As licenças de dependências são as declaradas por seus respectivos projetos. A autoria e as condições de uso da logo recebida ainda devem ser confirmadas. O código desta entrega não atribui licença à logo.
