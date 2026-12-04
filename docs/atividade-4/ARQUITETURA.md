# Arquitetura e decisões

## Caminho de uma requisição

```mermaid
flowchart LR
  Tutor["Navegador do tutor ou funcionário"] -->|HTTPS| Web["Next.js em contêiner"]
  Web -->|"Proxy HTTP /api · rede privada"| API["Express em contêiner"]
  API --> Seg["Sessão · perfil · schema · limites"]
  Seg --> Caso["Caso de uso em features"]
  Caso --> DB[("SQLite em volume persistente")]
  API --> Logs["Logs JSON e health check"]
```

O Express continua responsável por regras e dados. Next.js recebe a navegação e encaminha `/api` e `/assets` para a API. A interface própria é preservada no Express para comparação. A API cloud permanece na rede privada; apenas a interface recebe domínio público.

## Casos de uso

`apps/api/src/features/` contém 12 funcionalidades: register, login, me, logout, listPets, createPet, listServices, listAvailability, createAppointment, listAppointments, staffAppointments e updateStatus. Cada pasta reúne `route.mjs`, com handler e consultas, e `schema.mjs`, com validação de entrada. O índice registra as rotas. Recursos transversais de segurança e validação ficam em `shared/`; banco e utilitários de domínio são compartilhados explicitamente.

Criar um agendamento: a sessão identifica o tutor; o schema valida campos; o handler verifica se o pet pertence ao tutor e busca o serviço; a agenda verifica expediente e futuro; o preço é obtido do servidor; uma restrição única em `starts_at` impede duas confirmações para o mesmo horário; a API retorna 201 ou 409 em conflito.

## Dados e operação

SQLite usa chaves estrangeiras, WAL, busy timeout e consultas parametrizadas. Usuários, hashes de sessão, pets, serviços e agendamentos persistem juntos. Sessões duram 12 horas e sobrevivem a reinício. O volume é montado em `/app/data`; o banco não está na imagem nem no Git. A API tem uma única instância de escrita; escalar réplicas exige rever banco, sessões e armazenamento de rate limiting.

O backup usa a API online SQLite, sem copiar somente o arquivo principal enquanto WAL está ativo. O teste abre o backup em outra conexão, verifica integridade e a presença do registro. Uma cópia armazenada apenas no mesmo volume não substitui um backup externo.

## Decisões e limites

- Agenda única e blocos de 60 minutos reduzem conflitos e permitem demonstrar atomicidade por restrição de banco.
- O aviso de pronto é exibido no aplicativo; canais externos ficaram fora do MVP.
- Rate limiting usa memória por processo, adequado à instância única de demonstração; reinícios zeram contadores.
- Campos desconhecidos são descartados pelo schema; papel e preço são decididos no servidor.
- O código não define um preço de hospedagem fixo: limites e cobrança devem ser acompanhados na conta Railway. Não foi solicitada mudança de plano.

Referências: [enunciado da atividade 4](https://mateusvalente.github.io/programacao-para-internet/pages/atividades/atividades-projeto-integrador.html#atividade-4), [SQLite Node](https://nodejs.org/api/sqlite.html) e [volumes Railway](https://docs.railway.com/volumes).
