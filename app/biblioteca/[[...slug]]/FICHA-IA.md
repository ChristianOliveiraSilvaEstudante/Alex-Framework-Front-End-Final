# FICHA DE AUDITORIA E DECLARAÇÃO DE USO DE IA GENERATIVA

**Unidade Curricular:** Frameworks Front-End — IFMS Campus Três Lagoas
**Atividade Prática Correspondente:** Atividade nº [ 4 ] — Catálogo Hierárquico com Rota Catch-All Opcional e Filtros na URL
**Estudante:** Christian de Oliveira Silva
**R.A.:** 13676 **Data de Conclusão:** 18/12/2026

**Ferramenta(s) de IA Utilizada(s):**

- [ ] ChatGPT (OpenAI)
- [ ] GitHub Copilot
- [x] Claude (Anthropic)
- [ ] Gemini (Google)
- [x] Cursor AI
- [ ] Outra: _______________________

**Versão/Modelo Específico do Sistema:** Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 4)

## 1. HISTÓRICO CRONOLÓGICO DE PROMPTS UTILIZADOS

(Transcrição literal de todos os comandos, instruções de sistema e réplicas fornecidos à ferramenta)

- **Prompt 1 (Contextualização inicial):** (enviado pelo estudante no chat coordenador, com o PDF `lista-atividades-praticas-frameworks-frontend.pdf` anexado — na época esse PDF estava na raiz do projeto; depois foi movido para `docs/enunciado.pdf`)

  "@lista-atividades-praticas-frameworks-frontend.pdf  leia a atividade, entenda o que é pra ser feita e faça um planejamento pensando no modelo de respostas de IA q o professor pediu, enquanto isso eu vou criando o repo e passar para vc inserir no rmeote do git local"

- **Prompt 2 (Geração de lógica de código):** mensagens 3 e 4 do estudante ao agente coordenador, seguidas da instrução que o coordenador delegou ao subagente desta atividade.

  Mensagem 3 do estudante: "perfeito, faça"

  Mensagem 4 do estudante: "eu fiz melhor, coloquei em modo multitask, pense em o que vc pode executar em paralelo, cada atividade poderia ser um agente? se sim, faça."

  Instrução delegada pelo agente coordenador ao subagente (transcrição literal e completa):

  ````text
  Você implementa a ATIVIDADE 4 de um caderno de atividades de Next.js (disciplina Frameworks Front-End, IFMS). Outros 9 agentes estão trabalhando EM PARALELO no mesmo diretório, cada um numa atividade diferente.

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

  ## Requisitos da Atividade 4 — Catálogo Hierárquico com Rota Catch-All Opcional e Filtros na URL
  Local: `app/biblioteca/[[...slug]]/page.js` (+ `loading.js`, `not-found.js` e componentes na mesma pasta; dados em `lib/acervo.js`).
  - Segmento catch-all opcional [[...slug]] atendendo /biblioteca e caminhos aninhados com vários níveis (ex.: /biblioteca/exatas, /biblioteca/exatas/computacao, /biblioteca/exatas/computacao/livros), renderizando o acervo correspondente a cada profundidade (na raiz mostra tudo; em um nível, os itens daquele ramo e subníveis). Caminho inexistente → notFound(). Liste também as subcategorias do nível atual como links.
  - Next 15: `params` e `searchParams` são Promises — use `const { slug = [] } = await params` e `await searchParams`.
  - Filtros por searchParams: `ano`, `disponivel` e `ordenacao` (ex.: titulo, ano-asc, ano-desc). A página (server) lê e aplica os filtros. Ao mudar um filtro na tela, a URL é atualizada SEM recarregar a página com useRouter + usePathname (+ useSearchParams) de next/navigation (`router.replace`/`push` com `{ scroll: false }`), num client component. Os controles refletem o estado atual da URL. Opção de limpar filtros.
  - Breadcrumbs automáticos a partir do array `slug`, cada elo clicável com <Link prefetch={true}> (último elo com aria-current="page"), dentro de <nav aria-label="Trilha de navegação">.
  - Acervo de exemplo com uns 25-35 itens (título, autor, ano, disponível, caminho da categoria), árvore com ~3 níveis (ex.: exatas/computacao/livros, exatas/computacao/periodicos, exatas/matematica, humanas/historia, humanas/letras, biologicas/...). `generateMetadata` opcional.

  ## Ficha de IA (obrigatória — sem ela a atividade vale zero)
  Crie `app/biblioteca/[[...slug]]/FICHA-IA.md` seguindo EXATAMENTE as seções de docs/FICHA-IA-MODELO.md:
  - Nome, R.A., data e assinatura ficam em branco (____). Ferramentas: Claude (Anthropic) e Cursor AI marcados. Modelo: "Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 4)".
  - Seção 1: Prompt 1 = transcrição literal do prompt 1 de docs/PROMPTS-DO-ESTUDANTE.md. Prompt 2 = transcrição literal dos prompts 3 e 4 do estudante + transcrição LITERAL e COMPLETA deste texto que você recebeu (em bloco de código), identificado como "instrução delegada pelo agente coordenador ao subagente". Prompt 3 = refinamentos/depurações que REALMENTE aconteceram (ex.: erro do eslint com a mensagem literal e o que foi corrigido). Se não houve, diga isso com honestidade. Não invente prompts nem erros.
  - Seção 2: intervalos de linhas REAIS dos arquivos finais. A tabela de autoria manual do estudante fica para ele preencher.
  - Seção 3a/3b: só o que realmente aconteceu e foi verificado (comandos executados e resultados). O que depender de navegador, marque como "pendente: verificação no navegador pelo agente de integração".
  - Exigência específica desta atividade: documentar os prompts usados para configurar o segmento opcional [[...slug]] e explicar como foi validado o tratamento das Promises de params e searchParams no Next 15 (cite a mudança do Next 15 em que params/searchParams viraram assíncronos; confira em node_modules/next/dist/docs se existir ou nos tipos/código do pacote, e registre o que encontrou). Valide com script Node as funções puras de lib/acervo.js (resolver caminho, filtrar, ordenar) e cole comandos e saídas na ficha.

  ## Retorno
  Responda com: arquivos criados, verificações executadas e resultados, e pendências para o agente de integração.
  ````

- **Prompt 3 (Depuração de erro / Refinamento):** não houve novo prompt de depuração do estudante nem do coordenador para esta atividade até o fechamento desta ficha. Também não houve erro de eslint nem falha nos testes: o eslint terminou com 0 erros e 0 avisos já na primeira execução, e o script de validação passou em todos os casos já na primeira execução. Os ajustes que de fato aconteceram durante o trabalho do subagente foram:
  1. A instrução delegada aponta o enunciado em `docs/enunciado.pdf`, mas esse arquivo não existe no repositório. O subagente leu o enunciado em `lista-atividades-praticas-frameworks-frontend.pdf`, na raiz do projeto. (Nota do agente de integração: o enunciado foi depois movido para `docs/enunciado.pdf`, que é o caminho atual no repositório.)
  2. A primeira execução de `npx eslint "app/biblioteca/[[...slug]]/" lib/acervo.js` não imprimiu nada (código de saída 0). Como os colchetes do nome da pasta podem ser interpretados como padrão glob, o comando foi repetido com `-f json` para confirmar que os 7 arquivos tinham sido realmente analisados (saída na seção 3b).
  3. Antes de rodar o script de validação pela primeira vez, o subagente removeu dele um caso de teste vazio (`caso("params/searchParams como Promise (Next 15)", async () => {})`), que não verificava nada, e o substituiu por uma linha de cabeçalho no log.
  4. Decisão preventiva de projeto, sem bug observado antes: `resolverCaminho` usa `Object.hasOwn` para navegar na árvore. Sem essa verificação, `/biblioteca/toString` ou `/biblioteca/__proto__` encontrariam propriedades herdadas de `Object.prototype` e não cairiam em `notFound()`. Esse caso entrou no script de validação.
  5. **Correção feita pelo agente de integração (18/12/2026), depois do prompt complementar e da instrução de integração registrados abaixo.** Não houve erro de lint nem de build. Os dois defeitos apareceram só com o servidor de produção rodando (`npm run build` + `npm run start`):
     - **Status 200 numa categoria inexistente.** Saída literal de `curl -s -o /dev/null -w '%{http_code}'`: `/biblioteca/inexistente                                 200`. A página mostrava o conteúdo do `not-found.js`, e o HTML trazia `NEXT_HTTP_ERROR_FALLBACK;404` e `<meta name="robots" content="noindex">`, mas o código HTTP era 200. A causa é o `loading.js` do mesmo segmento: ele envolve a `page.js` num `<Suspense>`, o Next começa a enviar a resposta em streaming com 200, e o `notFound()` chamado depois disso já não consegue trocar o status.
     - **Rolagem voltando ao topo, apesar do `scroll: false`.** Medida no navegador com `window.scrollTo(0, 350)` seguido da troca da ordenação: `{"v":"ano-asc","antes":350,"depois":0,"url":"?ordenacao=ano-asc"}`. Ao interceptar `HTMLElement.prototype.focus`, apareceu a chamada `focus DIV# @ ... at P.handlePotentialScroll (255-7494a9ede854e6b1.js...)`: era o gerenciador de foco e rolagem do roteador do Next, agindo sobre o segmento suspenso pelo `loading.js`.
     - **Tentativa descartada:** primeiro o agente de integração criou um `layout.js` no segmento para validar o caminho fora do `<Suspense>` e moveu o `not-found.js` um nível acima. Isso resolveu o 404, mas não a rolagem. Os dois arquivos voltaram ao estado original.
     - **Correção aplicada:** remoção de `app/biblioteca/[[...slug]]/loading.js`. Os dados vêm de um módulo em memória (`lib/acervo.js`), então a página não tem espera real que justifique um esqueleto de carregamento, e a mensagem "Atualizando resultados…" de `FiltrosAcervo.js` continua indicando a transição. Depois do novo `npm run build`, os resultados foram `/biblioteca/inexistente 404`, `/biblioteca/exatas/naoexiste 404` (com o `not-found.js` personalizado) e `{"v":"ano-asc","antes":350,"depois":350}` / `{"v":"ano-desc","antes":350,"depois":350}`. Nenhuma outra linha de código foi alterada.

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
     - Lighthouse de acessibilidade: tente `npx --yes lighthouse <url> --only-categories=accessibility --chrome-flags="--headless=new" --output=json --output-path=<tmp fora do repo> --quiet` para /matricula (e idealmente as demais). NÃO adicione lighthouse ao package.json. Se não for possível (sem Chrome etc.), registre honestamente que fica para o estudante.
  ...
     - Navegador: use as ferramentas MCP de navegador disponíveis (descubra com GetDynamicTools, ex. namespace `cursor-ide-browser` ou `user-playwright-mcp-server`). Para cada atividade, faça o roteiro que está marcado como "pendente" na ficha. Pontos obrigatórios:
       A4 filtros mudam a URL sem recarregar;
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
| `lib/acervo.js` | 1 a 14 | Constantes `CAMINHO_BASE`, `ORDENACAO_PADRAO`, `ORDENACOES` (titulo, ano-asc, ano-desc) e `SITUACOES` (sim/nao) |
| `lib/acervo.js` | 16 a 47 | Árvore de categorias com 3 níveis (exatas/computacao/livros, exatas/computacao/periodicos, exatas/matematica, humanas/historia, humanas/letras, biologicas/ecologia, biologicas/genetica) |
| `lib/acervo.js` | 49 a 81 | Acervo de exemplo com 31 obras (título, autor, ano, disponível, categoria) |
| `lib/acervo.js` | 83 a 114 | `Intl.Collator` pt-BR, `hrefDe`, `filhoDe` (com `Object.hasOwn`) e `resolverCaminho` (trilha + subcategorias; `null` para caminho inexistente) |
| `lib/acervo.js` | 116 a 131 | `rotuloDaCategoria` e `itensDoRamo` (ramo atual + subníveis, comparando segmentos inteiros) |
| `lib/acervo.js` | 133 a 153 | `primeiroValor`, `normalizarFiltros` (valida `ano`, `disponivel`, `ordenacao` e trata valores repetidos) e `temFiltrosAtivos` |
| `lib/acervo.js` | 155 a 176 | `filtrarAcervo`, `ordenarAcervo` (cópia imutável, desempate por título) e `anosDisponiveis` |
| `lib/acervo.js` | 178 a 196 | `consultarAcervo`: compõe resolução do caminho, filtros, ordenação e contagem por subcategoria |
| `app/biblioteca/[[...slug]]/page.js` | 8 a 16 | `generateMetadata` com `await params` |
| `app/biblioteca/[[...slug]]/page.js` | 18 a 25 | Server Component: `const { slug = [] } = await params`, `await searchParams`, consulta e `notFound()` |
| `app/biblioteca/[[...slug]]/page.js` | 27 a 73 | Marcação: trilha, título, subcategorias como `<Link prefetch={true}>`, filtros, contagem com `role="status"` e tabela |
| `app/biblioteca/[[...slug]]/FiltrosAcervo.js` | 1 a 30 | Client Component (`"use client"`): `useRouter`, `usePathname`, `useSearchParams`, `useTransition` e `useOptimistic` com os filtros lidos da URL |
| `app/biblioteca/[[...slug]]/FiltrosAcervo.js` | 32 a 57 | `atualizarUrl` (monta a query e chama `router.replace(..., { scroll: false })` dentro de uma transição) e `limparFiltros` (devolve o foco ao primeiro campo) |
| `app/biblioteca/[[...slug]]/FiltrosAcervo.js` | 59 a 146 | Formulário com selects rotulados (ano, disponibilidade, ordenação), botão "Limpar filtros" e aviso "Atualizando resultados…" |
| `app/biblioteca/[[...slug]]/TrilhaNavegacao.js` | 1 a 28 | Breadcrumbs em `<nav aria-label="Trilha de navegação">` com `<ol>`, `<Link prefetch={true}>` e `aria-current="page"` no último elo |
| `app/biblioteca/[[...slug]]/TabelaAcervo.js` | 1 a 39 | Tabela com `caption`, cabeçalhos com `scope` e situação em texto ("Disponível"/"Emprestado") |
| `app/biblioteca/[[...slug]]/not-found.js` | 1 a 15 | Página de categoria inexistente com link de volta ao catálogo |

O `loading.js` gerado pelo subagente (11 linhas, com esqueleto e `role="status"`) foi removido na integração (ver Prompt 3, item 5). Os intervalos acima foram conferidos de novo depois disso, e nenhum outro arquivo mudou.

**Blocos/Funções de autoria EXCLUSIVA e MANUAL do estudante:**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| — | — | Nenhum bloco de autoria exclusivamente manual; todo o código foi gerado pela IA e revisado pelo estudante. |

## 3. RELATÓRIO DE AUDITORIA E VALIDAÇÃO TÉCNICA DO ESTUDANTE

**a) A ferramenta de IA sugeriu algum código defasado, com erros de sintaxe ou baseado na biblioteca antiga (Page Router em vez de App Router)?**

- [ ] Sim
- [x] Não

Caso afirmativo, qual foi o erro gerado e como você realizou a correção manual?

> Não se aplica. O código foi gerado direto no App Router (`app/biblioteca/[[...slug]]/page.js`, com `loading.js` e `not-found.js` reservados) e usa `notFound()` de `next/navigation`, `useRouter`/`usePathname`/`useSearchParams` de `next/navigation` (e não `next/router`, que pertence ao Pages Router) e `params`/`searchParams` tratados como Promises com `await`. O eslint (`next/core-web-vitals`) não apontou erros nem avisos. Não há `getServerSideProps`, `getStaticProps` nem acesso síncrono a `params.slug`.
>
> Observação do agente de integração: nenhum código defasado ou com erro de sintaxe foi encontrado, mas um defeito de comportamento apareceu só em execução real. O `loading.js` sugerido fazia `/biblioteca/inexistente` responder com HTTP 200 e anulava o `scroll: false` dos filtros. Ele foi removido, e a saída literal está no Prompt 3, item 5.

**b) Como você verificou empiricamente que o código gerado atende a todos os requisitos técnicos e de acessibilidade solicitados na atividade?**

> Verificações realmente executadas pelo subagente (sem `next build`/`next dev`, por regra do trabalho em paralelo):
>
> 1. Lint dos arquivos da atividade, executado na raiz do projeto:
>
> ```text
> $ npx eslint "app/biblioteca/[[...slug]]/" lib/acervo.js; echo "exit=$?"
> exit=0
> ```
>
> Confirmação de que os 7 arquivos foram de fato analisados:
>
> ```text
> $ npx eslint -f json "app/biblioteca/[[...slug]]/" lib/acervo.js | node -e "...lista filePath, errorCount e warningCount..."
> .\app\biblioteca\[[...slug]]\FiltrosAcervo.js erros=0 avisos=0
> .\app\biblioteca\[[...slug]]\TabelaAcervo.js erros=0 avisos=0
> .\app\biblioteca\[[...slug]]\TrilhaNavegacao.js erros=0 avisos=0
> .\app\biblioteca\[[...slug]]\loading.js erros=0 avisos=0
> .\app\biblioteca\[[...slug]]\not-found.js erros=0 avisos=0
> .\app\biblioteca\[[...slug]]\page.js erros=0 avisos=0
> .\lib\acervo.js erros=0 avisos=0
> ```
>
> 2. Validação das funções puras de `lib/acervo.js` com um script Node (`node:assert/strict`) salvo fora do repositório, em `C:\Users\Pichau\AppData\Local\Temp\validar-acervo-atividade4.mjs`, e apagado depois. A saída completa está na seção de exigência específica abaixo.
>
> 3. Revisão do código quanto à acessibilidade: breadcrumbs em `<nav aria-label="Trilha de navegação">` com lista ordenada, separadores com `aria-hidden` e `aria-current="page"` no último elo; selects com `<label htmlFor>`; contagem de resultados e aviso de atualização em `role="status"`; botão "Limpar filtros" devolve o foco ao campo de ano para não deixar o foco cair no `<body>` quando ele fica desabilitado; tabela com `caption` e `scope`; situação da obra escrita em texto, e não só indicada por cor; foco visível herdado de `:focus-visible` em `app/globals.css`.
>
> 4. **Verificação no navegador pelo agente de integração (18/12/2026).** Feita em produção (`npm run build` sem erros, com a rota `ƒ /biblioteca/[[...slug]]` compilada, e `npm run start` na porta 3000), com o Playwright em Chromium headless (1366×800):
>
>    - `npx eslint .` no projeto inteiro: 0 erros e 0 avisos.
>    - **Rotas** (`curl -s -o /dev/null -w '%{http_code}'`), depois da correção do Prompt 3, item 5: `/biblioteca` 200, `/biblioteca/exatas` 200, `/biblioteca/exatas/computacao` 200, `/biblioteca/exatas/computacao/livros` 200, `/biblioteca/exatas?disponivel=sim&ordenacao=ano-desc` 200, `/biblioteca/inexistente` **404** e `/biblioteca/exatas/naoexiste` **404**. No navegador, `/biblioteca/inexistente` mostrou "Categoria não encontrada", com o botão "Voltar ao catálogo completo" e o título da aba "Categoria não encontrada — Biblioteca".
>    - **Filtros sem recarregar a página:** foi gravado um marcador em `window` (`window.__semRecarga`) antes das trocas. Mudar a disponibilidade para "sim", a ordenação para "ano-desc" e o ano para 2019 levou a URL a `/biblioteca/exatas?disponivel=sim&ordenacao=ano-desc&ano=2019`. O marcador continuou existindo, `performance.getEntriesByType('navigation')` ficou com uma única entrada (a carga inicial) e as trocas geraram só requisições `fetch` do payload RSC (`/biblioteca/exatas?disponivel=sim&_rsc=…`, `…&ordenacao=ano-desc&_rsc=…`). Com ano 2019 restaram 2 obras.
>    - **Sem rolar para o topo:** depois da correção, `scrollY` ficou em 350 antes e depois de cada troca de ordenação. Antes da correção, ia a 0.
>    - **URL recarregada com filtros:** abrir `/biblioteca/exatas?disponivel=sim&ordenacao=ano-desc` direto mostrou os controles com `["", "sim", "ano-desc"]` e 11 obras.
>    - **Breadcrumbs:** a trilha "Biblioteca › Ciências Exatas" tem links para `/biblioteca` e `/biblioteca/exatas`, e o último elo tem `aria-current`.
>    - **"Limpar filtros" pelo teclado:** Enter (tecla real) no botão levou a URL a `/biblioteca/exatas`, os controles a `["", "", "titulo"]` e o foco ao `#filtro-ano`, ainda sem nova navegação de documento.
>    - **Lighthouse 12.8.2 Accessibility** (`npx --yes lighthouse http://localhost:3000/biblioteca/exatas --only-categories=accessibility --chrome-flags="--headless=new"`): nota **100**, nenhuma auditoria reprovada.
>    - Pendente para o estudante: um percurso completo só com teclado e com leitor de tela, e a aba Network do DevTools vista por ele mesmo (aqui a mesma informação foi lida com `performance.getEntriesByType`).

### Exigência específica de documentação desta atividade

> **Prompts usados para configurar o segmento opcional `[[...slug]]`.** O segmento foi configurado pela instrução delegada transcrita no Prompt 2, nos trechos: "Local: `app/biblioteca/[[...slug]]/page.js` (+ `loading.js`, `not-found.js` e componentes na mesma pasta; dados em `lib/acervo.js`)." e "Segmento catch-all opcional [[...slug]] atendendo /biblioteca e caminhos aninhados com vários níveis (...) Caminho inexistente → notFound(). Liste também as subcategorias do nível atual como links." Não houve prompt adicional sobre o segmento. Como os colchetes são duplos, a mesma `page.js` atende `/biblioteca`, onde `slug` vem `undefined` (por isso o padrão `slug = []`), e qualquer profundidade, onde `slug` é um array como `["exatas", "computacao", "livros"]`. Com colchetes simples (`[...slug]`), `/biblioteca` daria 404.
>
> **A mudança do Next 15.** A partir do Next.js 15, as "Dynamic APIs" de requisição passaram a ser assíncronas: `params` e `searchParams` de `page.js`, `layout.js` e `generateMetadata` são entregues como Promises e precisam de `await` (o mesmo vale para `cookies()`, `headers()` e `draftMode()`). Nas versões 13 e 14 eles eram objetos síncronos. O Next 15 ainda permite o acesso síncrono como compatibilidade temporária, mas emite aviso em desenvolvimento.
>
> **O que foi conferido no pacote instalado (`next@15.5.31`).** A pasta `node_modules/next/dist/docs` não existe nesta versão (`ls: cannot access 'node_modules/next/dist/docs': No such file or directory`), então a verificação foi feita nos tipos e no código do pacote:
>
> ```text
> $ node -p "require('next/package.json').version"
> 15.5.31
>
> $ rg -n "export interface PageProps|params\?: Promise<SegmentParams>|searchParams\?: Promise<any>|export interface LayoutProps" node_modules/next/dist/build/webpack/plugins/next-types-plugin/index.js
> 122:export interface PageProps {
> 123:  params?: Promise<SegmentParams>
> 124:  searchParams?: Promise<any>
> 126:export interface LayoutProps {
> 129:  params?: Promise<SegmentParams>
> ```
>
> ```text
> $ rg -n "should be awaited before using its properties" node_modules/next/dist/server/request/params.js node_modules/next/dist/server/request/search-params.js
> (trecho da saída; as linhas completas também montam o prefixo com a rota e a expressão usada)
> params.js:533:        ... `params` should be awaited before using its properties. Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis
> search-params.js:615: ... `searchParams` should be awaited before using its properties. Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis
> ```
>
> Em `server/request/params.js` e `search-params.js`, os valores chegam à página embrulhados em `Promise.resolve(underlyingParams)` / `Promise.resolve(underlyingSearchParams)` (ex.: linhas 381 e 233). Isso confirma que, nesta versão, a página recebe Promises. Por isso `page.js` (linhas 19 e 20) e `generateMetadata` (linha 9) fazem `await` antes de ler `slug` e os filtros. No client component, a URL é lida com o hook `useSearchParams()`, que retorna um `URLSearchParams` somente leitura de forma síncrona e não é afetado por essa mudança.
>
> **Validação com script Node.** O script simula exatamente o que o Next entrega à página (`Promise.resolve({})` para `/biblioteca` e `Promise.resolve({ slug: [...] })` para caminhos aninhados). Ele mostra que, sem `await`, `params.slug` é `undefined`, e valida resolução de caminho, filtros e ordenação:
>
> ```text
> $ node -v
> v22.12.0
> $ cd /c/Users/Pichau/AppData/Local/Temp && node validar-acervo-atividade4.mjs; echo "exit=$?"
> acervo: 31 itens
>     trilha: [{"rotulo":"Biblioteca","href":"/biblioteca"}]
> ok  raiz /biblioteca (slug = [])
>     trilha: Biblioteca > Ciências Exatas > Computação > Livros
> ok  3 níveis exatas/computacao/livros
> ok  caminhos inexistentes retornam null (-> notFound)
>      {"(raiz)":31,"exatas":15,"exatas/computacao":11,"exatas/computacao/livros":7,"exatas/computacao/periodicos":4,"exatas/matematica":4,"humanas":10,"biologicas":6,"exatas/comp":0}
> ok  itens por profundidade (ramo inclui subníveis)
>     validos: {"ano":2019,"disponivel":"sim","ordenacao":"ano-desc"}
>     invalidos: {"ano":null,"disponivel":null,"ordenacao":"titulo"}
>     repetidos: {"ano":2009,"disponivel":null,"ordenacao":"titulo"}
> ok  normalizarFiltros válidos, inválidos e repetidos
>     2019: Estruturas de Dados e Algoritmos com JavaScript | Engenharia de Software
>     emprestados: Código Limpo | Padrões de Projeto
> ok  filtrarAcervo por ano e disponibilidade
>     titulo: Álgebra Linear com Aplicações | Cálculo, Volume 1 | Estatística Básica | Matemática Discreta e suas Aplicações
>     ano-asc: 2009, 2012, 2013, 2017
>     ano-desc: 2017, 2013, 2012, 2009
> ok  ordenarAcervo (pt-BR, desempate por título, sem mutar)
> ok  anosDisponiveis e rotuloDaCategoria
> params/searchParams como Promise (Next 15):
>     sem await: params.slug = undefined | params instanceof Promise = true
>     com await: slug = [] | itens = 22 | primeiro = Communications of the ACM 2024
>     /biblioteca/exatas/computacao?ano=2021 -> Journal of the Brazilian Computer Society | Redes de Computadores
>
> 8 casos aprovados
> (node:9968) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/Pichau/Downloads/alex-final/lib/acervo.js is not specified and it doesn't parse as CommonJS.
> Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
> To eliminate this warning, add "type": "module" to C:\Users\Pichau\Downloads\alex-final\package.json.
> (Use `node --trace-warnings ...` to show where the warning was created)
> exit=0
> ```
>
> O aviso `MODULE_TYPELESS_PACKAGE_JSON` vem só da execução direta pelo Node, porque o `package.json` não declara `"type"`. Ele não afeta o Next, que compila `lib/acervo.js` pelo próprio bundler. Os casos "caminhos inexistentes" incluem `["toString"]` e `["__proto__"]`, que confirmam a proteção com `Object.hasOwn`, e `"exatas/comp"`, que confirma que `itensDoRamo` não aceita prefixo parcial de segmento.
>
> **Verificação em execução real pelo agente de integração (18/12/2026).** Com `npx next dev -p 3001`, foram feitas requisições a `/biblioteca`, `/biblioteca/exatas`, `/biblioteca/exatas/computacao?ano=2021&disponivel=sim`, `/biblioteca/exatas/computacao/livros` e `/biblioteca/inexistente`. O terminal do `next dev` mostrou apenas:
>
> ```text
>  ✓ Compiled /biblioteca/[[...slug]] in 384ms (655 modules)
>  GET /biblioteca 200 in 1518ms
>  GET /biblioteca/exatas 200 in 142ms
>  GET /biblioteca/exatas/computacao?ano=2021&disponivel=sim 200 in 76ms
>  GET /biblioteca/exatas/computacao/livros 200 in 88ms
>  GET /biblioteca/inexistente 404 in 93ms
> ```
>
> Nenhum aviso "`params` should be awaited" ou "`searchParams` should be awaited" apareceu. Isso confirma em execução real que `page.js` e `generateMetadata` aguardam as Promises antes de usá-las.

## 4. DECLARAÇÃO DE INTEGRIDADE ACADÊMICA

Declaro que a descrição acima representa com precisão a extensão do uso de ferramentas de IA na elaboração desta atividade, assumindo integral responsabilidade técnica e conceitual sobre todo o código-fonte entregue.

**Assinatura do Estudante:** Christian de Oliveira Silva