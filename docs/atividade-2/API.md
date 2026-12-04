# Contrato da API

API Express com JSON na mesma origem da interface. Toda alteração exige `Content-Type: application/json` e `X-Requested-With: CuidadoPet`. Sessão em cookie HttpOnly com expiração de 12 horas, token aleatório e hash no banco. Senhas são armazenadas com salt e scrypt. Nenhuma resposta inclui hash de senha ou token de sessão no corpo.

| Método e rota | Entrada | Acesso e saída |
|---|---|---|
| GET /health | — | Público; `{status,service}` |
| POST /api/auth/register | name, email, password | Público; 201 `{user}` tutor |
| POST /api/auth/login | email, password | Público; `{user}` e cookie |
| GET /api/auth/me | — | Sessão; `{user}` |
| POST /api/auth/logout | `{}` | Sessão; 204 |
| GET /api/pets | — | Tutor; `{pets}` próprios |
| POST /api/pets | name, species, size | Tutor; 201 `{pet}` |
| GET /api/services | — | Sessão; `{services}` com preço em centavos |
| GET /api/availability | date=YYYY-MM-DD, serviceId | Tutor; `{date,timeZone,times}` |
| POST /api/appointments | petId, serviceId, date, time=HH:mm | Tutor; 201 `{appointment}` |
| GET /api/appointments | — | Tutor; `{appointments}` próprios, até 200 registros |
| GET /api/staff/appointments | date=YYYY-MM-DD | Funcionário; `{appointments}` do dia, até 200 registros |
| PATCH /api/staff/appointments/:id/status | status | Funcionário; `{appointment}` |

Espécies: `dog`, `cat`, `other`; portes: `small`, `medium`, `large`. Serviços: `banho`, `tosa`, `consulta`. Transições: `scheduled → in_progress → ready`. Datas de início são retornadas em ISO UTC, exibidas em America/Sao_Paulo. Preço é copiado do serviço pelo servidor, ignorando valores enviados pelo cliente.

Erros: `{error:{message}}`. Códigos: 400 entrada inválida, 401 sem sessão, 403 ação/origem não permitida, 404 recurso inexistente ou não acessível, 409 duplicidade/conflito, 413 payload grande e 500 falha interna sem detalhes. Recursos de outros tutores não são disponibilizados.

## Exemplo com cliente HTTP

```sh
curl -c cookies.txt -H 'Content-Type: application/json' -H 'X-Requested-With: CuidadoPet' -d '{"email":"tutor@cuidado.pet","password":"SUA_SENHA_LOCAL"}' http://localhost:3001/api/auth/login
curl -b cookies.txt http://localhost:3001/api/pets
```

O arquivo de cookies é uma credencial temporária: mantenha-o fora do Git e remova-o após o uso.
