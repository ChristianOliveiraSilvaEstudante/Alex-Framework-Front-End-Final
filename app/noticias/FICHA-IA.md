# FICHA DE AUDITORIA E DECLARAÇÃO DE USO DE IA GENERATIVA

**Unidade Curricular:** Frameworks Front-End — IFMS Campus Três Lagoas
**Atividade Prática Correspondente:** Atividade nº [ 6 ] — Feed de Notícias com Infinite Scrolling Híbrido e Route Handler
**Estudante:** Christian de Oliveira Silva
**R.A.:** 13676 **Data de Conclusão:** 18/12/2026

**Ferramenta(s) de IA Utilizada(s):**

- [ ] ChatGPT (OpenAI)
- [ ] GitHub Copilot
- [x] Claude (Anthropic)
- [ ] Gemini (Google)
- [x] Cursor AI
- [ ] Outra: _______________________

**Versão/Modelo Específico do Sistema:** Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 6)

## 1. HISTÓRICO CRONOLÓGICO DE PROMPTS UTILIZADOS

(Transcrição literal de todos os comandos, instruções de sistema e réplicas fornecidos à ferramenta)

- **Prompt 1 (Contextualização inicial):** enviado pelo estudante ao agente coordenador, com o PDF `lista-atividades-praticas-frameworks-frontend.pdf` anexado — na época esse PDF estava na raiz do projeto; depois foi movido para `docs/enunciado.pdf`:

  "@lista-atividades-praticas-frameworks-frontend.pdf  leia a atividade, entenda o que é pra ser feita e faça um planejamento pensando no modelo de respostas de IA q o professor pediu, enquanto isso eu vou criando o repo e passar para vc inserir no rmeote do git local"

- **Prompt 2 (Geração de lógica de código):** prompts 3 e 4 do estudante ao agente coordenador:

  "perfeito, faça"

  "eu fiz melhor, coloquei em modo multitask, pense em o que vc pode executar em paralelo, cada atividade poderia ser um agente? se sim, faça."

  Em seguida, o agente coordenador delegou a atividade a um subagente com a instrução abaixo (**instrução delegada pelo agente coordenador ao subagente**, transcrição literal e completa). Este é também o prompt que gerou o hook com `IntersectionObserver` (ver a seção "Exigência específica"):

  ````text
  Você implementa a ATIVIDADE 6 de um caderno de atividades de Next.js (disciplina Frameworks Front-End, IFMS). Outros 9 agentes estão trabalhando EM PARALELO no mesmo diretório, cada um numa atividade diferente.

  ## Projeto (já configurado)
  - Caminho: C:\Users\Pichau\Downloads\alex-final (shell bash no Windows; use /c/Users/Pichau/Downloads/alex-final no bash).
  - Next.js 15.5.31 (App Router), React 19.1, JavaScript (sem TypeScript), Tailwind v4, alias `@/*` para a raiz.
  - `app/layout.js` já tem navegação e `<main>`; `app/globals.css` define `:focus-visible` e as classes `.btn`, `.btn-primario`, `.campo` (com estilo para `[aria-invalid="true"]`) e `.cartao`. Use essas classes + Tailwind.
  - Enunciado completo em docs/enunciado.pdf. Modelo da ficha em docs/FICHA-IA-MODELO.md. Prompts literais do estudante em docs/PROMPTS-DO-ESTUDANTE.md.

  ## Regras de convivência (obrigatórias)
  - Crie/edite SOMENTE os arquivos da sua atividade (listados abaixo). NÃO edite package.json, package-lock.json, app/layout.js, app/globals.css, app/page.js, lib/atividades.js, next.config.mjs, eslint/jest configs nem arquivos de outras atividades. Não instale pacotes.
  - NÃO rode comandos git que alterem estado (add, commit, stash, checkout, reset). Um agente de integração fará os commits depois.
  - NÃO rode `next build` nem `next dev` (há agentes em paralelo usando a mesma pasta .next). Verifique com `npx eslint <seus arquivos>` e com scripts Node para lógica pura (Node 22 detecta ESM; scripts temporários devem ficar FORA do repositório, ex.: no diretório temporário do sistema, e ser apagados).
  - Textos da interface em português do Brasil. Identificadores em português, coerentes com o enunciado. Comentários só quando necessários.

  ## Requisitos da Atividade 6 — Feed de Notícias com Infinite Scrolling Híbrido e Route Handler
  Local: `app/noticias/page.js` com endpoint em `app/api/noticias/route.js` (+ `app/noticias/loading.js`, `app/noticias/error.js`, componente cliente `app/noticias/FeedInfinito.jsx`, hook `app/noticias/useInfiniteScroll.js`, dados em `lib/noticias.js`).
  - Route Handler GET: recebe query params `page` e `limit` (ex.: /api/noticias?page=2&limit=5), valida (inteiros positivos, limit com teto ex. 20; inválido → 400 com JSON de erro), simula latência de 800ms e retorna `{ noticias, page, limit, total, hasMore }`. `export const dynamic = 'force-dynamic'`.
  - Dados: ~40-50 notícias geradas de forma determinística em lib/noticias.js com uma função pura `paginarNoticias(page, limit)` reutilizada pelo route handler e pela page.
  - Primeira página obtida e renderizada no Server Component (page.js chama a função compartilhada diretamente — é a prática recomendada do Next, evita fetch HTTP para a própria API no servidor; documente essa escolha na ficha). Páginas seguintes buscadas no cliente via fetch('/api/noticias?page=N&limit=L') disparado por IntersectionObserver vinculado a um elemento sentinela no fim do feed.
  - Indicador de carregamento discreto (role="status"/aria-live) durante a busca; desativar o observador quando hasMore for false (mensagem de fim do feed); tratar erro de rede com botão "Tentar novamente". O useEffect do hook DEVE retornar cleanup com `observer.disconnect()`; evite requisições duplicadas (flag/ref de carregando) e setState após desmontar (AbortController).

  ## Ficha de IA (obrigatória — sem ela a atividade vale zero)
  Crie `app/noticias/FICHA-IA.md` seguindo EXATAMENTE as seções de docs/FICHA-IA-MODELO.md:
  - Nome, R.A., data e assinatura ficam em branco (____). Ferramentas: Claude (Anthropic) e Cursor AI marcados. Modelo: "Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 6)".
  - Seção 1: Prompt 1 = transcrição literal do prompt 1 de docs/PROMPTS-DO-ESTUDANTE.md. Prompt 2 = transcrição literal dos prompts 3 e 4 do estudante + transcrição LITERAL e COMPLETA deste texto que você recebeu (em bloco de código), identificado como "instrução delegada pelo agente coordenador ao subagente". Prompt 3 = refinamentos/depurações que REALMENTE aconteceram (ex.: erro do eslint com a mensagem literal e o que foi corrigido). Se não houve, diga isso com honestidade. Não invente prompts nem erros.
  - Seção 2: intervalos de linhas REAIS dos arquivos finais. A tabela de autoria manual do estudante fica para ele preencher.
  - Seção 3a/3b: só o que realmente aconteceu e foi verificado (comandos executados e resultados). O que depender de navegador ou servidor rodando (ex.: curl no endpoint medindo os 800ms, rolagem até o fim), marque como "pendente: verificação pelo agente de integração".
  - Exigência específica desta atividade: incluir os prompts usados para criar o hook com IntersectionObserver e destacar se a implementação fez corretamente o cleanup (disconnect) para evitar vazamento de memória — aponte as linhas exatas do cleanup. Valide `paginarNoticias` com script Node (page 1/2/última, hasMore false no fim, total correto). Cole comandos e saídas na ficha.

  ## Retorno
  Responda com: arquivos criados, verificações executadas e resultados, e pendências para o agente de integração.
  ````

- **Prompt 3 (Depuração de erro / Refinamento):** não houve novo prompt do estudante nem do coordenador para esta atividade depois da instrução delegada. Também **não houve erro de ESLint**: a primeira execução já terminou sem avisos (saída na seção 3b). Os ajustes que realmente ocorreram foram feitos pelo próprio subagente, sem prompt adicional:
  1. A instrução cita `docs/enunciado.pdf`, mas esse arquivo não existia. O subagente leu o enunciado em `lista-atividades-praticas-frameworks-frontend.pdf` (raiz do projeto). (Nota do agente de integração: o enunciado foi depois movido para `docs/enunciado.pdf`, que é o caminho atual no repositório.)
  2. Antes de qualquer teste, o subagente revisou `FeedInfinito.jsx` e passou a converter a falha de rede do `fetch` (que no navegador chega como `TypeError: Failed to fetch`, em inglês) na mensagem "Verifique sua conexão de rede.", sem converter o `AbortError` (linhas 10 a 19).
  3. No teste temporário do `FeedInfinito` (fora do repositório), o subagente percebeu que a última asserção escrita por ele não verificava nada e que a resposta simulada ainda tinha `hasMore: true`. Ele trocou por uma resposta com `hasMore: false` e pela verificação da mensagem de fim do feed **antes** da primeira execução. Todos os testes passaram já na primeira execução.

- **Prompt complementar — dados pessoais do estudante:** enviado pelo estudante ao agente coordenador depois que os subagentes terminaram (prompt 5 de `docs/PROMPTS-DO-ESTUDANTE.md`), transcrição literal:

  ```text
  Já paute minhas informações:

  Nome, R.A., data
  Christian de Oliveira Silva, 13676, 18/12/2026
  ```

  Com esses dados o agente de integração preencheu Estudante, R.A. e Data de Conclusão no cabeçalho. A assinatura e a tabela de autoria exclusiva e manual continuam em branco para o estudante.

- **Instrução do agente coordenador ao agente de integração:** a transcrição literal e completa está em `docs/PROMPTS-INTEGRACAO.md`. O agente de integração rodou lint, testes e build no projeto inteiro, verificou as rotas com `next start` e no navegador, completou esta ficha e fez os commits. Trechos literais relevantes para esta atividade:

  ```text
  2. Lint: `npx eslint .` (agora inclui .jsx). Corrija o que aparecer. Toda correção de código vai para o Prompt 3 / item 3a da ficha da atividade correspondente, com a mensagem literal do erro.
  3. Testes: `npm test` (o teste da Atividade 8 deve passar 6/6).
  4. Build: `npm run build`. Corrija erros. Confirme que não há aviso de Node API no Edge para middleware.js. Registre na ficha correspondente qualquer correção.
  ...
     - curl: `/` e as 10 rotas devolvem 200 (/admin/dashboard sem cookie → 307 para /login?redirect=/admin/dashboard); `/biblioteca/exatas/computacao/livros` 200 e `/biblioteca/inexistente` 404; `/api/noticias?page=2&limit=5` ~0,8 s com `{ total, hasMore }`, `?page=0` → 400.
  ...
     - Navegador: use as ferramentas MCP de navegador disponíveis (descubra com GetDynamicTools, ex. namespace `cursor-ide-browser` ou `user-playwright-mcp-server`). Para cada atividade, faça o roteiro que está marcado como "pendente" na ficha. Pontos obrigatórios:
       A6 rolar até o fim do feed (hasMore false) sem requisições duplicadas;
  ...
  6. Atualize as 10 fichas:
     - Cabeçalho: Estudante "Christian de Oliveira Silva", R.A. "13676", Data de Conclusão "18/12/2026". Assinatura e a tabela de autoria EXCLUSIVA e MANUAL do estudante continuam em branco para ele.
     - Seção 1: acrescente, mantendo a ordem cronológica, o prompt 5 literal do estudante (dados pessoais) e uma entrada "Instrução do agente coordenador ao agente de integração" apontando para docs/PROMPTS-INTEGRACAO.md com o trecho literal relevante.
     - Seção 3b: substitua cada "pendente: verificação ... pelo agente de integração" pelos resultados REAIS (comando/ação + resultado observado). O que não puder ser verificado continua marcado como pendente para o estudante, com o motivo. Não invente resultados.
     - Seção 2: se você alterou código, recalcule os intervalos de linhas afetados.
  ```

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE ENTREGUE

**Blocos/Funções gerados predominantemente pela IA (com ou sem pequenos ajustes):**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| `lib/noticias.js` | 1 a 48 | Constantes (`TOTAL_NOTICIAS = 45`, `LIMITE_PADRAO = 5`, `LIMITE_MAXIMO = 20`) e geração determinística e congelada (`Object.freeze`) das 45 notícias |
| `lib/noticias.js` | 50 a 65 | Função pura `paginarNoticias(page, limit)` → `{ noticias, page, limit, total, hasMore }`, compartilhada entre a page e o Route Handler |
| `lib/noticias.js` | 67 a 86 | `validarParametrosPaginacao`: inteiros positivos, `limit` com teto 20, valores padrão quando ausentes |
| `lib/noticias.js` | 88 a 96 | `formatarDataPublicacao` com `Intl.DateTimeFormat` pt-BR e fuso fixo `America/Campo_Grande` |
| `app/api/noticias/route.js` | 1 a 26 | Route Handler `GET` com `dynamic = "force-dynamic"`, 400 com JSON de erro (linhas 16 a 21) e latência simulada de 800 ms (linhas 6 e 23) |
| `app/noticias/useInfiniteScroll.js` | 1 a 76 | Hook com estado, refs de controle, `carregarMais` (linhas 22 a 45), `useEffect` do `IntersectionObserver` com cleanup `disconnect()` (linhas 52 a 67) e `abort()` ao desmontar (linhas 69 a 73) |
| `app/noticias/FeedInfinito.jsx` | 1 a 80 | Componente cliente: `fetch` para `/api/noticias` (linhas 8 a 27), lista `<ol>` com a 1ª página do servidor recebida como `children` (linhas 39 a 46), sentinela (linha 48), região `role="status"`/`aria-live` (linhas 50 a 68), erro com "Tentar novamente" (linhas 70 a 77) |
| `app/noticias/page.js` | 1 a 36 | Server Component: chama `paginarNoticias(1, LIMITE_PADRAO)` diretamente (linha 10) e renderiza os cartões da 1ª página no servidor (linhas 22 a 33) |
| `app/noticias/CartaoNoticia.jsx` | 1 a 17 | Cartão `<article>` com `<h2>` e `<time dateTime>`, sem hooks, usado tanto pelo servidor quanto pelo cliente |
| `app/noticias/loading.js` | 1 a 19 | Skeleton com `role="status"`, `aria-busy` e `motion-reduce` |
| `app/noticias/error.js` | 1 a 19 | Error boundary cliente (`error`, `reset`) com `role="alert"` e botão "Tentar novamente" |

**Blocos/Funções de autoria EXCLUSIVA e MANUAL do estudante:**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| — | — | Nenhum bloco de autoria exclusivamente manual; todo o código foi gerado pela IA e revisado pelo estudante. |

## 3. RELATÓRIO DE AUDITORIA E VALIDAÇÃO TÉCNICA DO ESTUDANTE

**a) A ferramenta de IA sugeriu algum código defasado, com erros de sintaxe ou baseado na biblioteca antiga (Page Router em vez de App Router)?**

- [ ] Sim
- [x] Não

Caso afirmativo, qual foi o erro gerado e como você realizou a correção manual?

> Nesta execução não houve código de Pages Router: não foram usados `pages/api` com `(req, res)`, `getServerSideProps` nem `getStaticProps`. O endpoint usa a convenção `app/api/noticias/route.js` com `export async function GET(request)` e `NextResponse.json`. A página é um Server Component do App Router, e os arquivos reservados são `loading.js` e `error.js` (este último com `"use client"`, como exige o Next). O ESLint (`next/core-web-vitals`) não apontou erros nem avisos.
>
> **Decisão de arquitetura documentada:** a primeira página **não** é obtida por `fetch("http://localhost/api/noticias")` dentro do Server Component. A `page.js` chama diretamente a mesma função pura `paginarNoticias` usada pelo Route Handler (`page.js`, linha 10). Essa é a prática recomendada pelo Next.js: um Server Component não deve fazer uma requisição HTTP para um Route Handler da própria aplicação, porque isso adiciona uma ida e volta de rede desnecessária e depende de URL absoluta. Durante o build, o servidor HTTP nem existe ainda. Assim, a lógica de paginação fica em um só lugar (`lib/noticias.js`) e as duas pontas usam essa mesma lógica. No cliente, as páginas 2 em diante passam pelo endpoint HTTP com a latência de 800 ms. Os cartões da 1ª página são renderizados no servidor e entram no componente cliente `FeedInfinito` como `children` (composição Server → Client). Por isso eles não são re-renderizados nem hidratados como componentes cliente.

**b) Como você verificou empiricamente que o código gerado atende a todos os requisitos técnicos e de acessibilidade solicitados na atividade?**

> Verificações **executadas** pelo subagente. Os scripts temporários ficaram em `C:\Users\Pichau\AppData\Local\Temp\atv6\`, fora do repositório, e foram apagados ao final.
>
> **1. ESLint nos arquivos da atividade**
>
> ```text
> $ npx eslint lib/noticias.js app/api/noticias/route.js app/noticias/ ; echo "exit=$?"
> exit=0
> ```
>
> **2. Validação de `paginarNoticias` e `validarParametrosPaginacao` (script Node com `node:assert/strict`).** O script verifica as páginas 1, 2 e 9 (última) com `limit=5`, a página 3 com `limit=20` (parcial), a página 10 (além do fim), a varredura completa com `limit=7` (45 itens sem repetição), o determinismo, a imutabilidade e o `RangeError` para argumentos inválidos:
>
> ```text
> $ node validar-paginacao.mjs; echo "exit=$?"
> page 1: { ids: [ 1, 2, 3, 4, 5 ], page: 1, limit: 5, total: 45, hasMore: true }
> page 2: { ids: [ 6, 7, 8, 9, 10 ], hasMore: true }
> page 9 (última): { ids: [ 41, 42, 43, 44, 45 ], hasMore: false }
> page 3, limit 20: { quantidade: 5, hasMore: false }
> page 10 (além do fim): { quantidade: 0, hasMore: false }
> percorrendo com limit 7: { recebidas: 45, unicas: 45, total: 45 }
> determinística e imutável: ok
> paginarNoticias rejeita argumentos inválidos com RangeError: ok
> validarParametrosPaginacao(null, null) => {"ok":true,"page":1,"limit":5}
> validarParametrosPaginacao("2", "5") => {"ok":true,"page":2,"limit":5}
> validarParametrosPaginacao("0", "5") => {"ok":false,"erros":["O parâmetro 'page' deve ser um número inteiro positivo."]}
> validarParametrosPaginacao("-1", "5") => {"ok":false,"erros":["O parâmetro 'page' deve ser um número inteiro positivo."]}
> validarParametrosPaginacao("abc", "5") => {"ok":false,"erros":["O parâmetro 'page' deve ser um número inteiro positivo."]}
> validarParametrosPaginacao("2.5", "5") => {"ok":false,"erros":["O parâmetro 'page' deve ser um número inteiro positivo."]}
> validarParametrosPaginacao("1", "21") => {"ok":false,"erros":["O parâmetro 'limit' deve ser um número inteiro entre 1 e 20."]}
> validarParametrosPaginacao("1", "20") => {"ok":true,"page":1,"limit":20}
> validarParametrosPaginacao("99999999999999999999", "5") => {"ok":false,"erros":["O parâmetro 'page' deve ser um número inteiro positivo."]}
>
> TODAS AS ASSERÇÕES PASSARAM
> (node:22068) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/Pichau/Downloads/alex-final/lib/noticias.js is not specified and it doesn't parse as CommonJS.
> Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
> ...
> exit=0
> ```
>
> O aviso `MODULE_TYPELESS_PACKAGE_JSON` é esperado: o Node 22 detectou ESM automaticamente. Ele não afeta o Next.js, e o `package.json` não foi alterado.
>
> **3. Chamada direta da função `GET` do Route Handler em Node, sem servidor HTTP.** Foi usado um hook de resolução `module.register` apenas para mapear `@/` para a raiz e `next/server` para `next/server.js`, com `NextRequest` real do Next:
>
> ```text
> $ node testar-route.mjs; echo "exit=$?"
> dynamic = force-dynamic
> GET /api/noticias?page=2&limit=5 -> 200 em 812ms {"ids":[6,7,8,9,10],"page":2,"limit":5,"total":45,"hasMore":true}
> GET /api/noticias?page=9&limit=5 -> 200 em 803ms {"ids":[41,42,43,44,45],"page":9,"limit":5,"total":45,"hasMore":false}
> GET /api/noticias -> 200 em 809ms {"ids":[1,2,3,4,5],"page":1,"limit":5,"total":45,"hasMore":true}
> GET /api/noticias?page=0&limit=5 -> 400 em 1ms {"erro":"Parâmetros de paginação inválidos.","detalhes":["O parâmetro 'page' deve ser um número inteiro positivo."]}
> GET /api/noticias?page=abc -> 400 em 1ms {"erro":"Parâmetros de paginação inválidos.","detalhes":["O parâmetro 'page' deve ser um número inteiro positivo."]}
> GET /api/noticias?page=1&limit=50 -> 400 em 1ms {"erro":"Parâmetros de paginação inválidos.","detalhes":["O parâmetro 'limit' deve ser um número inteiro entre 1 e 20."]}
> exit=0
> ```
>
> **4. Testes Jest + React Testing Library do hook e do feed.** Os arquivos de teste ficaram fora do repositório e foram executados com a configuração `next/jest` do projeto. O `IntersectionObserver` foi substituído por uma classe falsa que registra `observe`/`disconnect`:
>
> ```text
> $ npx jest --roots "C:/Users/Pichau/AppData/Local/Temp/atv6" --modulePaths "C:/Users/Pichau/Downloads/alex-final/node_modules" --verbose 2>&1 | grep -v -e punycode -e trace-deprecation; echo "exit=${PIPESTATUS[0]}"
> PASS ../../AppData/Local/Temp/atv6/FeedInfinito.test.jsx
>   √ feed: erro de rede com 'Tentar novamente' e mensagem de fim (170 ms)
>
>   console.log
>     observadores criados: 1, ativos após hasMore=false: 0
>
>       at Object.log (../../AppData/Local/Temp/atv6/useInfiniteScroll.test.jsx:87:11)
>
>   console.log
>     após unmount: ativos=0, signal.aborted=true
>
>       at Object.log (../../AppData/Local/Temp/atv6/useInfiniteScroll.test.jsx:108:11)
>
> PASS ../../AppData/Local/Temp/atv6/useInfiniteScroll.test.jsx
>   √ observa a sentinela, evita requisição duplicada e desconecta ao chegar no fim (46 ms)
>   √ ao desmontar: disconnect() no observador e abort() na requisição em andamento (7 ms)
>   √ erro de rede pausa o observador e 'Tentar novamente' busca a mesma página (23 ms)
>   √ depois de cada página o observador é recriado e a próxima página é a seguinte (3 ms)
>
> Test Suites: 2 passed, 2 total
> Tests:       5 passed, 5 total
> Snapshots:   0 total
> Time:        1.86 s
> Ran all test suites.
> exit=0
> ```
>
> O `grep -v` só remove o aviso de depreciação `punycode` do próprio Jest. A primeira execução, sem o teste do feed e sem o filtro, também passou: 4 de 4 testes do hook.
>
> O que esses testes comprovaram:
> - dois disparos seguidos da sentinela geram **uma** só chamada `carregarPagina(2, signal)`;
> - com `hasMore: false`, nenhum observador fica ativo e aparece a mensagem "Você chegou ao fim do feed: todas as 45 notícias foram exibidas.";
> - ao desmontar, o observador é desconectado, o `AbortSignal` fica `aborted = true` e nenhum `console.error` ocorre (não há setState após desmontar);
> - uma falha de rede exibe `role="alert"` com "Falha ao buscar novas notícias. Verifique sua conexão de rede." e o botão "Tentar novamente", que busca de novo a mesma página 2;
> - a URL chamada é `/api/noticias?page=2&limit=20` com `cache: "no-store"`.
>
> **Verificação pelo agente de integração (18/12/2026)**, em produção (`npm run build` sem erros, com `○ /noticias` e `ƒ /api/noticias` compilados, e `npm run start` na porta 3000):
> - `npx eslint .` no projeto inteiro, agora incluindo `CartaoNoticia.jsx` e `FeedInfinito.jsx`: 0 erros e 0 avisos. `curl` em `/noticias` devolveu `200`.
> - **Endpoint:** `curl -s -w '\nHTTP %{http_code} tempo=%{time_total}s\n' "http://localhost:3000/api/noticias?page=2&limit=5"` devolveu `HTTP 200 tempo=0.826066s`, com as chaves `noticias,page,limit,total,hasMore`, `total=45`, `hasMore=true`, `page=2` e 5 itens. `?page=9&limit=5` devolveu `{ page: 9, limit: 5, total: 45, hasMore: false, itens: 5 }`. `?page=0` devolveu `HTTP 400 tempo=0.022682s` com `{"erro":"Parâmetros de paginação inválidos.","detalhes":["O parâmetro 'page' deve ser um número inteiro positivo."]}` (sem o atraso de 800 ms). `?page=abc` → 400 e `?limit=0` → 400.
> - **Rolagem até o fim** (Playwright em Chromium headless, 1366×800, com `window.scrollTo` até o fim da página a cada 1,3 s). A contagem de `<article>` foi 15, 20, 25, 30, 35, 40, 45, 45, 45, 45. `performance.getEntriesByType('resource')` registrou exatamente uma requisição por página, de `page=2` a `page=9`, cada uma entre 807 e 827 ms. Lista de URLs duplicadas: `[]`. Títulos duplicados: 0. Mensagem final em `role="status"`: "Você chegou ao fim do feed: todas as 45 notícias foram exibidas.". Depois dela, três rolagens extras não dispararam nenhuma requisição nova, o que mostra o observador desligado com `hasMore = false`.
> - **Lighthouse 12.8.2 Accessibility** (`npx --yes lighthouse http://localhost:3000/noticias --only-categories=accessibility --chrome-flags="--headless=new"`): nota **100**, nenhuma auditoria reprovada.
> - Pendentes para o estudante, por não terem sido executados nesta verificação: ver o indicador "Carregando mais notícias…" durante a busca (as leituras foram feitas a cada 1,3 s, depois do fim de cada requisição), simular o modo offline no DevTools para conferir o botão "Tentar novamente" (ver a reverificação abaixo, feita por substituição do `fetch`), observar o comportamento em `next dev` com a montagem dupla do StrictMode (aqui foi testado só o build de produção) e navegar com teclado e leitor de tela.
> - **Reverificação posterior (agente coordenador, prompt 6 do estudante, `next start` + Playwright headless):** a falha de rede foi simulada trocando `window.fetch` por `() => Promise.reject(new TypeError('Failed to fetch'))` e rolando até a sentinela. Com 5 notícias na tela, apareceu o `role="alert"` "Falha ao buscar novas notícias. Verifique sua conexão de rede." com o botão "Tentar novamente". Com o `fetch` original restaurado, o clique no botão carregou a página 2 (10 notícias) e o alerta sumiu. Continua pendente para o estudante repetir o teste com "Offline" na aba Network do DevTools.

### Exigência específica de documentação desta atividade

> **Prompts usados para criar o hook com IntersectionObserver.** O hook foi gerado a partir da instrução delegada transcrita no Prompt 2, cujos trechos relevantes são: "Páginas seguintes buscadas no cliente via fetch('/api/noticias?page=N&limit=L') disparado por IntersectionObserver vinculado a um elemento sentinela no fim do feed." e "desativar o observador quando hasMore for false (mensagem de fim do feed); tratar erro de rede com botão "Tentar novamente". O useEffect do hook DEVE retornar cleanup com `observer.disconnect()`; evite requisições duplicadas (flag/ref de carregando) e setState após desmontar (AbortController)." Na origem, esses trechos derivam do Prompt 1 do estudante, que anexou o enunciado. Não houve prompts adicionais de correção do hook.
>
> **A IA implementou corretamente o cleanup (disconnect)?** Sim. A verificação foi feita lendo o código e com os testes da seção 3b.
>
> - `app/noticias/useInfiniteScroll.js`, **linhas 64 a 66**: o `useEffect` do observador (linhas 52 a 67) retorna a função de limpeza `return () => { observador.disconnect(); };`. Ela roda ao desmontar e antes de cada recriação do observador. Isso acontece quando mudam `observando`, `carregarMais`, `rootMargin` ou `quantidadeItens`, e evita observadores acumulados na memória do navegador.
> - **Linha 54**: com `hasMore` falso ou com erro (`observando = temMais && !erro`, linha 47), o efeito sai sem criar um novo observador. Como o cleanup da execução anterior já fez `disconnect()`, o observador fica desativado ao chegar no fim do feed. Além disso, a sentinela deixa de ser renderizada (`FeedInfinito.jsx`, linha 48).
> - **Linhas 69 a 73**: um segundo `useEffect` com cleanup `controladorRef.current?.abort()` cancela a requisição em andamento ao desmontar. As checagens `controlador.signal.aborted` (linhas 32, 38 e 43) impedem `setState` depois da desmontagem.
> - **Linhas 23, 24 e 41**: `carregandoRef` bloqueia requisições duplicadas enquanto uma busca está em andamento. `proximaPaginaRef` e `temMaisRef` (linhas 17, 18, 33 e 34) são atualizados de forma síncrona, para que um disparo de um observador ainda não recriado não peça a mesma página de novo.
> - Evidência empírica: o teste "ao desmontar: disconnect() no observador e abort() na requisição em andamento" imprimiu `após unmount: ativos=0, signal.aborted=true`, e o teste de fim do feed imprimiu `observadores criados: 1, ativos após hasMore=false: 0`.

## 4. DECLARAÇÃO DE INTEGRIDADE ACADÊMICA

Declaro que a descrição acima representa com precisão a extensão do uso de ferramentas de IA na elaboração desta atividade, assumindo integral responsabilidade técnica e conceitual sobre todo o código-fonte entregue.

**Assinatura do Estudante:** Christian de Oliveira Silva