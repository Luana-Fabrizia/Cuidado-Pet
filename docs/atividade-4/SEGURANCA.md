# Controles de segurança e evidências

| Ameaça | Controle implementado | Verificação |
|---|---|---|
| Consultar ou agendar com pet de outro tutor | Consultas filtradas por tutor da sessão; pet não acessível retorna 404 | Testes API de isolamento |
| Tornar-se funcionário pelo cadastro | Cadastro público fixa papel tutor; campos extras são descartados | Teste de elevação de perfil |
| Tutor alterar status | Middleware exige funcionário; handler valida sequência e atualização condicional | Teste de permissões e transições |
| Dupla reserva | Restrição única no banco; conflito convertido em 409 | Duas requisições simultâneas |
| Senha exposta | Salt e scrypt; nenhuma senha/hash nas respostas | Teste de armazenamento e resposta |
| Token de sessão exposto | Cookie HttpOnly, SameSite=Lax e Secure em produção; somente hash do token no banco | Teste de cookie de produção |
| Requisição de alteração de outra origem | JSON e header customizado obrigatórios; origem explícita permitida; CORS não é aberto | Testes de origem e header |
| Entrada inválida ou custo excessivo | Schemas Zod, payload de 16 KB, paginação de 200 e datas limitadas a 90 dias | Testes de schema, payload e página |
| Abuso de login | Limite de falhas por IP: 30 em 15 minutos; limite geral 300/minuto | Teste com limite reduzido produz 429 e Retry-After |
| SQL injetado | Parâmetros vinculados às consultas; sem concatenação de valores do usuário | Nome com marcação preservado como dado nos testes |
| Scripts injetados na interface | React escapa dados; templates próprios escapam conteúdo; CSP com nonce no Next | Fluxos no navegador e política no HTML |
| Exposição de erros ou segredos em logs | Respostas genéricas para 500; identificador de requisição; logs sem corpo/cookies/query | Inspeção dos logs JSON e testes de identificador |
| Interceptação ou embedding indevido | HTTPS na hospedagem, cookies Secure, Helmet, CSP, nosniff e bloqueio de frames | Headers e teste remoto após publicação |
| Perda de dados ao publicar | Volume separado da imagem e backup online | Testes de recriação do contêiner e restauração |

## Configuração

`NODE_ENV=production` ativa cookies Secure e logs estruturados. `WEB_ORIGIN` deve ser o domínio HTTPS exato da interface; `TRUST_PROXY` depende da topologia real de proxies. A API fica privada no Railway, reduzindo caminhos alternativos de entrada. O limite em memória é por instância e exige um armazenamento compartilhado se a aplicação ganhar réplicas.

O Next usa nonce por requisição para scripts de hidratação e mantém as páginas dinâmicas; estilos inline são permitidos para os estilos da interface. O serviço não recebe permissão para câmera, microfone ou geolocalização. No ambiente de desenvolvimento, os ajustes necessários de depuração não devem ser interpretados como configuração de produção.

Credenciais fictícias de demonstração são geradas em `.env`, ignorado pelo Git, e configuradas no ambiente da API. Não incluir `.env`, cookies, banco ou backups no material público. A conta pública de tutor pode ser criada por cada usuário; não há cadastro público de funcionário.

## Limites da avaliação

Os testes cobrem ameaças específicas do MVP e não equivalem a uma auditoria independente. Entrevistas, testes com tecnologias assistivas e confirmação da licença da logo ainda dependem de validação externa. Backups e restauração devem ser exercitados novamente após mudanças de infraestrutura.

Fontes: [segurança Express](https://expressjs.com/en/advanced/best-practice-security/), [Helmet](https://helmet.js.org/), [express-rate-limit](https://express-rate-limit.mintlify.app/reference/configuration) e [CSP Next.js](https://nextjs.org/docs/app/guides/content-security-policy).
