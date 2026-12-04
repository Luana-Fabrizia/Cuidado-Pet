# Publicação e recuperação no Railway

## Configuração preparada

Projeto Cuidado Pet, ambiente production, dois serviços em contêineres e volume `pet-data` de 500 MB. O serviço `api` usa `apps/api/Dockerfile`; o `web` usa `apps/web-next/Dockerfile`. Ambos têm health check em `/health`. O repositório fica na raiz do contexto de build.

A interface está publicada em `https://web-production-49392ed8.up.railway.app`, com teste HTTPS registrado em `evidencias/publicacao.json`.

## Publicação realizada

A implantação foi concluída com imagens públicas do GHCR fixadas por digest, geradas pelo workflow do commit `976838081bdd2260e99dc90c7eace0435d893976`. A opção por imagem reutiliza os contêineres verificados; os serviços em produção não fazem build automático ao receber um novo commit no repositório. Para atualizar, publicar outra imagem e alterar o digest no Railway, ou conectar a fonte GitHub com configuração de build adequada.

O teste HTTPS completo e a persistência de pet e sessão após republicar a API passaram. Consulte `evidencias/publicacao.json`, `persistencia-cloud.json` e `infraestrutura.json`. API e interface estão online, sem falhas recentes no status coletado. A conta não tem RailQL habilitado e o painel requer sessão própria; não foi feita alteração de plano para consultar logs/métricas. O formato de logs e um snapshot de métricas foram verificados em contêiner local de produção, identificados em `observabilidade-local.json`.

| Serviço | Variáveis principais sem segredos |
|---|---|
| API | NODE_ENV=production, HOST=::, PORT=3001, DATABASE_PATH=/app/data/cuidado-pet.sqlite, WEB_ORIGIN=URL HTTPS da interface, TRUST_PROXY=1 |
| Web | NODE_ENV=production, PORT=3000, HOSTNAME=0.0.0.0, API_ORIGIN=http://api.railway.internal:3001, NEXT_TELEMETRY_DISABLED=1 |

A API não recebe domínio público. O Express escuta em IPv6/dual stack para a rede privada. `API_ORIGIN` é usado no build Next para configurar o proxy. Ao mudar a origem, reconstruir a imagem da interface.

O volume Railway é montado como root. `RAILWAY_RUN_UID=0` permite executar o entrypoint de preparação: ele ajusta somente a pasta de dados e usa `su-exec node` antes de iniciar Node. A API não permanece como root. `scripts/check-uid.mjs` comprovou UID/GID 1000 e escrita em mount inicialmente root-owned; evidência em `evidencias/usuario-processo.json`.

`BOOTSTRAP_DEMO=1` prepara contas fictícias no início, usando credenciais configuradas apenas no ambiente. As senhas estão no `.env` local ignorado pelo Git e não entram no relatório. O seed é idempotente e não redefine contas já existentes. Não usar pre-deploy para escrever no volume: ele só está montado durante a execução do contêiner.

## Publicação de uma versão

1. Executar testes de API/segurança, backup, build e testes de navegador.
2. Fazer o commit da etapa e enviar a branch ao GitHub.
3. Configurar os dois serviços Railway com o repositório e o SHA desse commit, mantendo Dockerfiles, variáveis, volume e uma réplica da API.
4. Aplicar as configurações e acompanhar build, deploy, logs e health checks até o estado final.
5. Verificar HTTPS, sessão, permissões e o fluxo principal no domínio público.
6. Registrar IDs das implantações, SHA, URL, resultado e limitações em `evidencias/`.

Os workflows em `.github/workflows` verificam o projeto e publicam imagens no GHCR por SHA nas atualizações da branch de entrega e ao enviar as tags `etapa-4` e `etapa-5`. O Railway constrói a partir do repositório; o registry guarda outra evidência versionada. Permissões de visibilidade do pacote GHCR permanecem as definidas pela conta. O runner de teste é fixado em Ubuntu 24.04 para compatibilidade com o navegador Playwright desta versão.

## Backup e restauração

Local: `pnpm backup` cria uma cópia online em `artifacts/local/backups`. No contêiner, executar `node scripts/backup.mjs /app/data/backups/arquivo-novo.sqlite` e baixar a cópia por um canal autenticado do serviço/volume. Usar nome novo em cada backup. Manter cópia externa protegida e verificar retenção e espaço do volume.

Para restaurar: parar a API, preservar o banco atual em um arquivo separado, validar `PRAGMA integrity_check` no backup, substituir o banco pelo backup com a aplicação parada e remover arquivos WAL/SHM antigos somente após preservar o estado anterior. Ajustar propriedade ao usuário node, iniciar a API e conferir login, pets e agenda. Não executar substituição em banco aberto. O teste `pnpm test:backup` demonstra a abertura independente e a integridade da cópia em ambiente isolado.

## Nova publicação e rollback

Usar o mesmo processo de build/deploy para publicar outro SHA. Para rollback, selecionar uma implantação anterior bem-sucedida de cada serviço no Railway e reutilizar sua imagem. Preservar o volume e verificar se o schema do banco continua compatível. Se houver migração incompatível, usar o backup correspondente com a API parada; não presumir que rollback de imagem restaura dados. Nenhuma migração destrutiva está incluída nesta versão.

## Custos e limites

A configuração limita a API a 0,25 GB/0,5 vCPU e a interface a 0,5 GB/0,5 vCPU, com uma réplica por serviço. O volume tem 500 MB. Estes limites não são uma garantia de custo mensal: acompanhar crédito e consumo na conta. Não foi efetuada contratação ou mudança de plano. Os recursos disponíveis e preços devem ser confirmados na [documentação de planos](https://docs.railway.com/pricing/plans).

Fontes: [volumes e permissões](https://docs.railway.com/volumes), [variáveis](https://docs.railway.com/reference/variables) e [monorepos](https://docs.railway.com/deployments/monorepo).
