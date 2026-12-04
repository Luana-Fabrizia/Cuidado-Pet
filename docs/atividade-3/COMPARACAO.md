# Comparação entre interface própria e Next.js

As duas interfaces implementam o mesmo MVP, usam a mesma API Express e preservam regras de autenticação, propriedade de pets, horários e transições. A versão própria está em `apps/web`; a nova está em `apps/web-next`. A tag `etapa-2` preserva a entrega anterior.

| Critério | HTML CSS JavaScript | Next.js React |
|---|---|---|
| Organização | Renderização por template e listeners centralizados | Componentes de campos, formulários, cards, mensagens e agendamentos |
| Navegação | Fragmentos `#pets`, `#booking` | URLs `/pets`, `/booking`, `/appointments`; página inexistente retorna 404 |
| Desenvolvimento | Sem compilação da interface; servidor estático Express | Desenvolvimento assistido pelo framework e build antes da execução de produção |
| Formulários | DOM, FormData e atualização manual de estado | Componentes de formulário com estado, propriedades e callbacks |
| Estado | Variáveis do módulo e controle de renderização | useState/useEffect; estado comum preservado no layout e rascunho de reserva no componente raiz |
| Dados | fetch e tratamento centralizado | fetch centralizado, abort de consultas substituídas e atualização de status |
| Testabilidade | Testes HTTP e teste de fluxo por seletores acessíveis | Mesmos cenários de fluxo, além de navegação direta, recarregamento e 404 |
| Acessibilidade | Rótulos, status, foco e navegação por teclado | Mesmos recursos, sem atribuir acessibilidade automática ao framework |
| Custo | Menos ferramentas e dependências para um MVP pequeno | Mais runtime e build; componentes facilitam manutenção e expansão da interface |

## Medições e reprodução

Executar `pnpm build:web`, `node scripts/measure-frontends.mjs` e consultar `medicoes.json`. A medição soma todos os arquivos JS/CSS publicados, incluindo chunks compartilhados do Next, com tamanho bruto e gzip por arquivo. Não representa o download de uma rota: cache, divisão por rota e compressão HTTP alteram o tráfego observado. A logo é comum e foi excluída.

Os testes reais de navegador e capturas ficam em `evidencias/`. O comando `pnpm test:next` usa uma API de teste isolada, com banco e contas fictícias, nas portas 3000/3001. Não executar junto ao Compose nessas mesmas portas.

Na medição desta entrega, a interface própria tem 18.542 bytes de JS/CSS (6.641 bytes gzip), e a soma dos 23 arquivos estáticos JS/CSS Next tem 963.263 bytes (299.348 bytes gzip). A saída Next inclui runtime e chunks; estes totais não devem ser apresentados como tráfego de uma única navegação. A compilação de produção, o fluxo de navegador e a regressão dos 10 cenários da API passaram. A verificação de rotas confirmou HTTP 404 para endereço inexistente.

## Decisão

Next.js é mantido nesta etapa para demonstrar organização por componentes e navegação com URLs. O fluxo pequeno também é viável sem framework, e a complexidade de build é um custo observado. A migração mantém regras e persistência no Express, sem duplicá-las em rotas Next. Não houve necessidade de Zustand, Query ou outra camada de estado global para esta versão.

Fontes técnicas: [App Router](https://nextjs.org/docs/app), [rotas dinâmicas](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes), [rewrites](https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites), [navegação](https://nextjs.org/docs/app/api-reference/functions/use-router) e [React](https://react.dev/).
