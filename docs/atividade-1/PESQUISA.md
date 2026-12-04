# Pesquisa tecnológica revisada

Consulta registrada em 03/12/2026 (America/Sao_Paulo). Metadados reproduzíveis em `registro-pacotes.json`, coletados por `node scripts/research.mjs` no registro público npm. O campo de tamanho mede o pacote descompactado publicado, não download do navegador nem bundle final. Dependências transitivas, plugins e tree-shaking alteram o impacto.

## Bibliotecas e frameworks

### react

- Tipo: biblioteca.
- Finalidade e vantagem: Componentes reutilizáveis.
- Limitação: Exige decisões de roteamento e dados.
- Licença declarada: MIT; versão consultada: 19.3.1.
- Manutenção observável: publicação da versão consultada em 2026-10-14T16:47:15.290Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Documentação Learn/API e discussões no repositório. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 178.663 bytes. Impacto: Runtime da interface; medir junto a react-dom.
- Fontes: [documentação oficial](https://react.dev/), [metadados npm](https://registry.npmjs.org/react), [repositório](https://github.com/react/react).

### react-hook-form

- Tipo: biblioteca.
- Finalidade e vantagem: Controle de formulários com menos código.
- Limitação: Acoplada ao React; formulários simples podem usar estado local.
- Licença declarada: MIT; versão consultada: 7.92.0.
- Manutenção observável: publicação da versão consultada em 2026-11-11T10:45:48.202Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: API, exemplos, releases e issues. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 1.676.510 bytes. Impacto: Código de formulários no cliente.
- Fontes: [documentação oficial](https://react-hook-form.com/), [metadados npm](https://registry.npmjs.org/react-hook-form), [repositório](https://github.com/react-hook-form/react-hook-form).

### zod

- Tipo: biblioteca.
- Finalidade e vantagem: Schemas de entrada reutilizáveis.
- Limitação: Validação de negócio e autorização continuam necessárias.
- Licença declarada: MIT; versão consultada: 4.6.7.
- Manutenção observável: publicação da versão consultada em 2026-10-12T16:29:37.778Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Documentação, migração e Discord. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 6.148.944 bytes. Impacto: Dependência de validação; pacote publicado não representa bundle.
- Fontes: [documentação oficial](https://zod.dev/), [metadados npm](https://registry.npmjs.org/zod), [repositório](https://github.com/colinhacks/zod).

### @tanstack/react-query

- Tipo: biblioteca.
- Finalidade e vantagem: Cache e sincronização de dados remotos.
- Limitação: Mais conceitos e invalidação de cache.
- Licença declarada: MIT; versão consultada: 5.108.4.
- Manutenção observável: publicação da versão consultada em 2026-11-23T13:20:10.775Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Guias, referências, GitHub e Discord. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 1.804.006 bytes. Impacto: Estado remoto no cliente; evitar quando fetch simples basta.
- Fontes: [documentação oficial](https://tanstack.com/query/latest), [metadados npm](https://registry.npmjs.org/%40tanstack%2Freact-query), [repositório](https://github.com/TanStack/query).

### axios

- Tipo: biblioteca.
- Finalidade e vantagem: Cliente HTTP com interceptadores.
- Limitação: fetch já atende o MVP e é exigido na etapa 2.
- Licença declarada: MIT; versão consultada: 1.22.0.
- Manutenção observável: publicação da versão consultada em 2026-12-02T19:09:08.591Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Guia, API e repositório. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 2.301.821 bytes. Impacto: Dependência adicional de HTTP.
- Fontes: [documentação oficial](https://axios.rest/), [metadados npm](https://registry.npmjs.org/axios), [repositório](https://github.com/axios/axios).

### @fullcalendar/core

- Tipo: biblioteca.
- Finalidade e vantagem: Calendário visual e navegação de agenda.
- Limitação: Plugins e recursos Premium precisam de avaliação separada.
- Licença declarada: MIT; versão consultada: 7.1.5.
- Manutenção observável: publicação da versão consultada em 2026-11-12T18:26:49.634Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Demos, documentação e repositório. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 6.546 bytes. Impacto: Core não inclui toda a interface/plugins; medir conjunto.
- Fontes: [documentação oficial](https://fullcalendar.io/docs), [metadados npm](https://registry.npmjs.org/%40fullcalendar%2Fcore), [repositório](https://github.com/fullcalendar/fullcalendar).

### date-fns

- Tipo: biblioteca.
- Finalidade e vantagem: Operações e formatação de datas.
- Limitação: Definir fuso e formato continua necessário.
- Licença declarada: MIT; versão consultada: 4.4.0.
- Manutenção observável: publicação da versão consultada em 2026-05-29T23:23:42.628Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Documentação por função, GitHub e exemplos. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 10.902.084 bytes. Impacto: Pacote inclui muitos módulos; importar só funções usadas.
- Fontes: [documentação oficial](https://date-fns.org/), [metadados npm](https://registry.npmjs.org/date-fns), [repositório](https://github.com/date-fns/date-fns).

### chart.js

- Tipo: biblioteca.
- Finalidade e vantagem: Gráficos para indicadores.
- Limitação: Fora do fluxo obrigatório do MVP.
- Licença declarada: MIT; versão consultada: 4.6.2.
- Manutenção observável: publicação da versão consultada em 2026-11-23T19:22:58.868Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Guias, API, Discord e repositório. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 6.216.034 bytes. Impacto: Gráficos aumentam JavaScript; adiar no MVP.
- Fontes: [documentação oficial](https://www.chartjs.org/docs/latest/), [metadados npm](https://registry.npmjs.org/chart.js), [repositório](https://github.com/chartjs/Chart.js).

### lucide

- Tipo: biblioteca.
- Finalidade e vantagem: Ícones consistentes em SVG.
- Limitação: Somente apresentação; acessibilidade exige rótulos.
- Licença declarada: ISC; versão consultada: 1.87.0.
- Manutenção observável: publicação da versão consultada em 2026-12-03T06:13:16.169Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Catálogo, guia, licença e contribuidores. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 25.482.041 bytes. Impacto: Pacote completo é amplo; escolher ícones usados.
- Fontes: [documentação oficial](https://lucide.dev/), [metadados npm](https://registry.npmjs.org/lucide), [repositório](https://github.com/lucide-icons/lucide).

### zustand

- Tipo: biblioteca.
- Finalidade e vantagem: Estado compartilhado simples.
- Limitação: Desnecessária para estado local pequeno.
- Licença declarada: MIT; versão consultada: 5.1.0.
- Manutenção observável: publicação da versão consultada em 2026-11-06T14:07:48.019Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Guias, API e discussões. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 111.698 bytes. Impacto: Store leve; incluir só se estado justificar.
- Fontes: [documentação oficial](https://zustand.docs.pmnd.rs/), [metadados npm](https://registry.npmjs.org/zustand), [repositório](https://github.com/pmndrs/zustand).

### next

- Tipo: framework (Angular representado pelo pacote core).
- Finalidade e vantagem: Rotas, componentes e build integrado.
- Limitação: Mais convenções e custo de build.
- Licença declarada: MIT; versão consultada: 16.5.0.
- Manutenção observável: publicação da versão consultada em 2026-12-02T16:09:24.187Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Documentação, releases e repositório Vercel. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 198.499.622 bytes. Impacto: Framework e ferramentas; medir saída cliente e servidor separadamente.
- Fontes: [documentação oficial](https://nextjs.org/docs), [metadados npm](https://registry.npmjs.org/next), [repositório](https://github.com/vercel/next.js).

### @angular/core

- Tipo: framework (Angular representado pelo pacote core).
- Finalidade e vantagem: Estrutura integrada e convenções.
- Limitação: Curva de aprendizado e estrutura maior para o MVP.
- Licença declarada: MIT; versão consultada: 22.3.2.
- Manutenção observável: publicação da versão consultada em 2026-12-01T22:08:36.402Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Guias, tutoriais, API e repositório Angular. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 7.089.598 bytes. Impacto: Core é apenas parte do framework; incluir CLI, router e forms na medição.
- Fontes: [documentação oficial](https://angular.dev/), [metadados npm](https://registry.npmjs.org/%40angular%2Fcore), [repositório](https://github.com/angular/angular).

### vue

- Tipo: framework (Angular representado pelo pacote core).
- Finalidade e vantagem: Componentes e adoção progressiva.
- Limitação: Requer escolhas de roteamento e integração.
- Licença declarada: MIT; versão consultada: 3.5.47.
- Manutenção observável: publicação da versão consultada em 2026-12-03T07:11:49.610Z; conferir changelog e compatibilidade antes de atualizar.
- Documentação e comunidade: Guia, tutorial, API e comunidade oficial. A existência de canais não comprova tempo de resposta nem participação quantitativa.
- Tamanho publicado: 2.650.714 bytes. Impacto: Runtime e ferramentas variam conforme configuração.
- Fontes: [documentação oficial](https://vuejs.org/), [metadados npm](https://registry.npmjs.org/vue), [repositório](https://github.com/vuejs/core).

## Escolha para o Cuidado Pet

A atividade 2 usa Express e APIs nativas do navegador, com fetch, campos de data e selects de horário. Não é necessário adotar todas as bibliotecas pesquisadas. Na atividade 3, Next.js e React permitem componentes e rotas mantendo a API Express. A versão migrada será comparada à interface própria. Zod é adequado para schemas no servidor na etapa de fortalecimento. React Hook Form, Query, Axios, FullCalendar, date-fns, Chart.js, Lucide e Zustand permanecem candidatas; seu uso depende de necessidade observada, custo medido e licença.

Os tamanhos de build e a experiência real serão registrados na atividade 3. A pesquisa não presume que tamanho do pacote npm seja tamanho de produção.
