# Roteiro de apresentação do Cuidado Pet

Apresentar como o Cuidado Pet organiza a agenda de serviços e a comunicação de pet pronto. A demonstração usa somente dados fictícios. O escopo entregue é cadastro, pets, agendamento e atendimento; loja e adoção são próximas evoluções.

## Preparação

- Conferir o [estado da entrega](../../STATUS_ENTREGA.md), a versão e os links antes de apresentar.
- Abrir o aplicativo e a área do funcionário em sessões diferentes; preparar um tutor, um pet e um horário livre.
- Manter repositório, diagrama, relatório comparativo e resultados de testes abertos.
- Consultar credenciais somente no `.env` local ou no gerenciamento seguro do ambiente. Não projetar nem compartilhar senhas, cookies ou variáveis secretas.
- Se o deploy não estiver verificado, demonstrar a execução local por Docker e declarar a publicação como pendente.

## Sequência sugerida para dez minutos

| Parte | Tempo sugerido | O que mostrar e explicar |
|---|---|---|
| Problema e público | 1 minuto | Desorganização de horários e comunicação; tutores e funcionários; hipótese que ainda exige validação externa |
| Pesquisa e protótipo | 1 minuto | Pesquisa de 10 bibliotecas e 3 frameworks, identidade, proposta de valor, plano de negócios e fluxo navegável |
| Demonstração | 3 minutos | Pet, serviço, horário, revisão, confirmação, atendimento pelo funcionário e aviso de pronto |
| Arquitetura | 2 minutos | Interface, proxy, Express, sessão, schema, caso de uso, banco e volume |
| Qualidade e segurança | 2 minutos | Testes, conflito simultâneo, permissões, backup e recuperação de erro da API |
| Aprendizados e evolução | 1 minuto | Comparação das interfaces, custo do framework, limites e próximas melhorias |

Ajustar os tempos ao limite da disciplina. Distribuir as partes entre os integrantes reais e ensaiar transições; cada integrante deve explicar decisões e localizar evidências no código.

## Demonstração passo a passo

1. Entrar como tutor e mostrar Meus Pets. Se necessário, cadastrar Luna.
2. Escolher banho, selecionar Luna e uma data futura de segunda a sábado.
3. Escolher horário disponível; explicar que a API revalida o horário ao confirmar.
4. Revisar pet, serviço, data, hora e preço e confirmar. Mostrar o agendamento persistido.
5. Na sessão do funcionário, filtrar a mesma data e iniciar o atendimento.
6. Marcar como pronto. Voltar ao tutor e atualizar Meus Agendamentos; mostrar o aviso.
7. Explicar o erro de horário já reservado, demonstrado no teste concorrente, e a recuperação de falha da API registrada no vídeo.
8. Mostrar a adaptação mobile e navegar entre e-mail e senha por teclado.

O vídeo técnico em `evidencias/demonstracao.webm` percorre o aplicativo local com API e banco reais de teste, incluindo recuperação de erro. Ele é automatizado e sem narração; não representa entrevista nem ensaio humano. As capturas mostram desktop, mobile, agenda do funcionário e pet pronto.

## Um requisito acompanhado até a evidência

| Elemento | Exemplo RF10 realizar agendamento |
|---|---|
| Tela | Agendar serviço e revisão |
| Chamada | POST /api/appointments |
| Caso de uso | `apps/api/src/features/createAppointment/route.mjs` |
| Entrada | `schema.mjs` da mesma pasta |
| Regra | Pet do tutor, serviço válido, horário futuro e expediente permitido |
| Persistência | Tabela appointments, valor calculado no servidor e starts_at único |
| Segurança | Sessão, papel tutor, propriedade do pet e proteção de origem |
| Contêiner | Serviço api; banco no volume pet-data |
| Prova | Teste concorrente confirma uma reserva e devolve 409 para a outra |

## Evidências para apresentar

- [Pesquisa tecnológica](../atividade-1/PESQUISA.md) e [protótipo](../../design/prototipo.html).
- [Comparação das interfaces](../atividade-3/COMPARACAO.md).
- [Arquitetura e diagrama](../atividade-4/ARQUITETURA.md).
- [Controles de segurança](../atividade-4/SEGURANCA.md) e [resultados](../atividade-4/RESULTADOS.md).
- [Deploy e recuperação](../atividade-4/DEPLOY.md).
- [Repositório e commits](https://github.com/Luana-Fabrizia/Cuidado-Pet/tree/codex/atividades-integrador).

## Perguntas para o ensaio

Por que Express foi preservado ao migrar para Next.js? Onde a API impede acesso a pets de outro tutor? O que acontece se duas pessoas confirmarem o mesmo horário? Como o tutor recebe o aviso? O que permanece após recriar o contêiner? Qual é o limite de usar SQLite e rate limiting em uma instância? Como restaurar um backup e quando um rollback de imagem é insuficiente?

## Contingência e pendências humanas

Se a rede falhar, abrir o vídeo e as capturas, ou executar `docker compose up -d` com imagens já construídas. Não depender de download durante a apresentação. Antes do ensaio, testar as contas e preparar outro horário livre.

Entrevistas com tutores/estabelecimentos, teste externo do protótipo, confirmação de origem/licença da logo e apresentação pela equipe ainda exigem pessoas responsáveis. Registrar resultados reais quando ocorrerem; não apresentar essas ações como já realizadas.
