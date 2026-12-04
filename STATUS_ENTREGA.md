# Estado da entrega do Cuidado Pet

Implementação técnica e materiais das cinco atividades preparados. Aplicação publicada em [Cuidado Pet](https://web-production-49392ed8.up.railway.app), com API Express privada, interface Next.js e banco em volume persistente Railway.

| Atividade | Entrega realizada | O que ainda exige acompanhamento |
|---|---|---|
| 1 Descoberta e protótipo | Pesquisa revisada, conceito e negócio documentados, identidade preservada, protótipo HTML desktop/mobile testado | Entrevistas reais, teste com público externo, confirmação da origem/licença da logo e permissão do Figma para visitantes |
| 2 MVP funcional | Interface própria, Express, autenticação, pets, serviços, agenda, atendimento, aviso, SQLite e Docker | Evoluções de loja/adoção permanecem fora do MVP |
| 3 Framework | Next.js com componentes e URLs, API preservada e comparação com medições | Medições são de arquivos totais e não representam tráfego de uma rota |
| 4 Segurança e cloud | 12 casos de uso, schemas, controles, testes, backup, imagens GHCR, HTTPS e persistência após republicação | RailQL não habilitado na conta; consulta remota detalhada de logs/CPU/memória não foi capturada |
| 5 Apresentação | Roteiro, vídeo técnico, capturas, rastreabilidade e instruções de contingência | Divisão entre integrantes, ensaio e apresentação pela equipe |

## Evidências principais

- API/segurança: **15 testes aprovados** localmente e no GitHub Actions.
- Interfaces própria e Next: fluxo completo, erro e recuperação, mobile, sessão e navegação de campos por teclado.
- Docker: dois contêineres saudáveis; sessão e pet preservados após recriação.
- Produção: teste HTTPS real com cadastro/login, cookie Secure/HttpOnly, pet, reserva, atendimento e aviso de pronto.
- Persistência remota: sessão existente e pet preservados após republicar a API no Railway.
- Backup: cópia online SQLite, integridade e leitura independente verificadas.
- Dependências de produção: zero alertas conhecidos na consulta registrada.
- GitHub Actions: verificação completa e publicação das duas imagens concluídas com sucesso na versão técnica da etapa 4.

[Verificação completa no GitHub Actions](https://github.com/Luana-Fabrizia/Cuidado-Pet/actions/runs/47324105324) · [Publicação das imagens versionadas](https://github.com/Luana-Fabrizia/Cuidado-Pet/actions/runs/47324105318).

[Resultados e arquivos de verificação](docs/atividade-4/evidencias/) · [Roteiro de apresentação](docs/atividade-5/ROTEIRO_APRESENTACAO.md) · [Vídeo técnico](docs/atividade-5/evidencias/demonstracao.webm).

## Código e operação

O código está na branch [codex/atividades-integrador](https://github.com/Luana-Fabrizia/Cuidado-Pet/tree/codex/atividades-integrador), com uma entrega por commit. A branch principal original foi preservada.

As imagens em produção correspondem ao commit técnico `976838081bdd2260e99dc90c7eace0435d893976`. Os digests, IDs de implantação, réplicas e verificação HTTPS estão em `docs/atividade-4/evidencias/infraestrutura.json` e `publicacao.json`.

As senhas fictícias de funcionário e tutor estão no `.env` local, ignorado pelo Git. O público também pode criar uma conta de tutor. A conta de funcionário não pode ser criada pelo cadastro público.

Os logs são emitidos em JSON sem corpo, cookie ou senha. O snapshot de observabilidade local em modo de produção está identificado como local; não é apresentado como uma consulta RailQL remota. O status Railway confirmou os dois serviços online, sem falhas recentes, e as réplicas saudáveis. Não houve mudança de plano de hospedagem.

Para a apresentação, usar somente dados fictícios e informar as pendências humanas com clareza. O protótipo e os testes técnicos não são entrevistas nem validação comercial.
