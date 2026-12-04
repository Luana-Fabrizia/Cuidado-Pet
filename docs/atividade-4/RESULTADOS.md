# Verificação da etapa 4

- API e segurança: 15 cenários passaram com `pnpm test` após a atualização das dependências.
- Interface própria e Next.js: o fluxo completo de tutor/funcionário, erro e recuperação, sessão e mobile passou novamente após a refatoração.
- Build de produção Next: concluído com política CSP por nonce.
- Backup: cópia online, integridade e leitura independente do registro preservado verificadas.
- Usuário do processo: UID/GID 1000, mesmo após preparação de mount com inicialização UID 0; prova salva em `evidencias/usuario-processo.json`.
- Auditoria npm de produção: zero alertas conhecidos no resultado em `evidencias/auditoria-dependencias.json`. Isso não substitui avaliação independente nem cobre o sistema operacional da imagem.
- Docker: imagens API e Next construídas a partir do lockfile. Verificações de proxy, sessão e persistência são reproduzíveis pelos scripts descritos no README.

A publicação remota foi verificada pelo fluxo descrito a seguir; a evidência inclui os resultados HTTPS e os IDs das implantações.

## Verificação após publicação

O endereço HTTPS passou pelo fluxo real de cadastro, login, pet, agendamento, atendimento do funcionário e aviso ao tutor. Cookies Secure/HttpOnly e CSP por nonce foram conferidos. Depois da republicação da API, a sessão preparada continuou válida e o pet permaneceu no volume. Os arquivos `publicacao.json`, `persistencia-cloud.json` e `infraestrutura.json` registram os resultados e as versões.

O GitHub Actions passou pela verificação completa em Ubuntu 24.04 e publicou as duas imagens versionadas. A consulta RailQL não está habilitada na conta; a prova de emissão de logs e métricas em modo de produção é local, com essa distinção registrada no arquivo correspondente.
