# Verificação da etapa 2

## API

`pnpm test`: 10 cenários passaram. Cobertura funcional: health, autenticação, cadastro inválido e duplicado, bloqueio de elevação de perfil, isolamento de pets e agendamentos, datas e horários, reserva concorrente, transições do atendimento, proteção de origem, persistência e logout. O teste concorrente confirma uma resposta 201 e uma 409 para o mesmo horário.

## Interface

`pnpm test:ui`, com Edge headless: cadastro, login, pet, reserva, funcionário, aviso ao tutor, erro simulado da API e recuperação, sessão após recarregar e layout mobile sem transbordamento. Resultados e capturas estão em `evidencias/`. Dados de teste são isolados em bancos ignorados pelo Git.

## Contêiner

A imagem foi construída com `docker compose build`, instalando dependências a partir do lockfile, sem usar o `node_modules` do computador. `pnpm test:docker` verifica HTTP, autenticação e persistência de pet e sessão após recriar o contêiner preservando o volume. Resultado registrado em `evidencias/docker.json` quando o comando conclui.

## Limites

O aviso é exibido no próprio sistema, com atualização periódica ou pelo botão Atualizar. Não há envio de WhatsApp/e-mail. A agenda é única e os preços são fictícios. A avaliação humana de usabilidade e validação comercial permanecem pendentes na atividade 1. Os controles adicionais e o deploy HTTPS são objeto da atividade 4.
