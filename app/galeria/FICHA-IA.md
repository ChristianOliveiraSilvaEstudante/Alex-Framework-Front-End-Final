# FICHA DE AUDITORIA E DECLARAÇÃO DE USO DE IA GENERATIVA

**Unidade Curricular:** Frameworks Front-End — IFMS Campus Três Lagoas
**Atividade Prática Correspondente:** Atividade nº [ 9 ] — Galeria Multimídia Otimizada com Imagens, Fontes e Carregamento Dinâmico
**Estudante:** Christian de Oliveira Silva
**R.A.:** 13676 **Data de Conclusão:** 18/12/2026

**Ferramenta(s) de IA Utilizada(s):**

- [ ] ChatGPT (OpenAI)
- [ ] GitHub Copilot
- [x] Claude (Anthropic)
- [ ] Gemini (Google)
- [x] Cursor AI
- [ ] Outra: _______________________

**Versão/Modelo Específico do Sistema:** Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 9)

## 1. HISTÓRICO CRONOLÓGICO DE PROMPTS UTILIZADOS

(Transcrição literal de todos os comandos, instruções de sistema e réplicas fornecidos à ferramenta)

- **Prompt 1 (Contextualização inicial):** (enviado pelo estudante ao agente coordenador, com o PDF `lista-atividades-praticas-frameworks-frontend.pdf` anexado — na época esse PDF estava na raiz do projeto; depois foi movido para `docs/enunciado.pdf`)
  "@lista-atividades-praticas-frameworks-frontend.pdf  leia a atividade, entenda o que é pra ser feita e faça um planejamento pensando no modelo de respostas de IA q o professor pediu, enquanto isso eu vou criando o repo e passar para vc inserir no rmeote do git local"

- **Prompt 2 (Geração de lógica de código):**

  Mensagens do estudante ao agente coordenador (prompts 3 e 4 de `docs/PROMPTS-DO-ESTUDANTE.md`):

  "perfeito, faça"

  "eu fiz melhor, coloquei em modo multitask, pense em o que vc pode executar em paralelo, cada atividade poderia ser um agente? se sim, faça."

  Instrução delegada pelo agente coordenador ao subagente da Atividade 9 (transcrição literal e completa):

  ```text
  Você implementa a ATIVIDADE 9 de um caderno de atividades de Next.js (disciplina Frameworks Front-End, IFMS). Outros 9 agentes estão trabalhando EM PARALELO no mesmo diretório, cada um numa atividade diferente.

  ## Projeto (já configurado)
  - Caminho: C:\Users\Pichau\Downloads\alex-final (shell bash no Windows; use /c/Users/Pichau/Downloads/alex-final no bash).
  - Next.js 15.5.31 (App Router), React 19.1, JavaScript (sem TypeScript), Tailwind v4, alias `@/*` para a raiz.
  - `app/layout.js` já tem navegação e `<main>` (usa a fonte Geist globalmente); `app/globals.css` define `:focus-visible` e as classes `.btn`, `.btn-primario`, `.campo` e `.cartao`. Use essas classes + Tailwind.
  - Enunciado completo em docs/enunciado.pdf. Modelo da ficha em docs/FICHA-IA-MODELO.md. Prompts literais do estudante em docs/PROMPTS-DO-ESTUDANTE.md.

  ## Regras de convivência (obrigatórias)
  - Crie/edite SOMENTE os arquivos da sua atividade (listados abaixo). NÃO edite package.json, package-lock.json, app/layout.js, app/globals.css, app/page.js, lib/atividades.js, next.config.mjs, eslint/jest configs nem arquivos de outras atividades. Não instale pacotes.
  - NÃO rode comandos git que alterem estado (add, commit, stash, checkout, reset). Um agente de integração fará os commits depois.
  - NÃO rode `next build` nem `next dev` (há agentes em paralelo usando a mesma pasta .next). Verifique com `npx eslint <seus arquivos>`.
  - Textos da interface em português do Brasil. Identificadores em português, coerentes com o enunciado. Comentários só quando necessários.

  ## Requisitos da Atividade 9 — Galeria Multimídia Otimizada com Imagens, Fontes e Carregamento Dinâmico
  Local: `app/galeria/page.js` (+ `app/galeria/layout.js` para as fontes, `app/galeria/fotos.js` com os metadados, `app/galeria/BotaoAnalytics.jsx` client, `components/VisualizadorAnalytics.jsx`, imagens em `public/galeria/`).
  - Imagens: baixe 8 fotografias reais para `public/galeria/` com curl (ex.: `curl -L -o public/galeria/foto-1.jpg "https://picsum.photos/id/1015/1600/900"` e ids variados de paisagem; banner maior, ex. 1920x800; demais ~1200x800). Confira que são JPEG válidos e de tamanho razoável (<500 KB cada). Use import ESTÁTICO das imagens (ex.: `import foto1 from '@/public/galeria/foto-1.jpg'`), para o Next gerar o blurDataURL automático e permitir `placeholder="blur"`. Registre na ficha a origem das fotos (Picsum/Unsplash, ids e autores, se a API /id/{id}/info informar).
  - next/image: grade com 8 fotografias. O banner principal com `priority` (LCP). As demais com `sizes` responsivos (ex.: '(max-width: 768px) 100vw, 33vw') e `placeholder="blur"`. Todos com `alt` descritivo.
  - next/font: duas fontes do Google via next/font/google (ex.: Playfair_Display para cabeçalhos e Source_Sans_3 ou Inter para texto), `display: 'swap'`, `subsets: ['latin']`, aplicadas via `variable` no layout da galeria. O next/font hospeda as fontes localmente no build (zero requisições ao Google no carregamento), o que elimina o layout shift.
  - next/dynamic: `components/VisualizadorAnalytics.jsx` deve ser "pesado" de verdade (ex.: gráficos SVG interativos com dados gerados — barras de visualizações por foto, linha de acessos por dia, tooltip ao focar/passar o mouse, alternância de série acessível por teclado). Ele só é carregado DEPOIS do clique no botão 'Exibir Gráficos Interativos' (texto exato), usando `dynamic(() => import('@/components/VisualizadorAnalytics'), { ssr: false, loading: () => <fallback com role="status"/> })`. No Next 15, `ssr: false` NÃO é permitido em Server Component, então o dynamic() deve ficar dentro de um client component (BotaoAnalytics.jsx), declarado no topo do módulo e renderizado só quando o estado `exibir` for true. Botão com aria-expanded/aria-controls.

  ## Ficha de IA (obrigatória — sem ela a atividade vale zero)
  Crie `app/galeria/FICHA-IA.md` seguindo EXATAMENTE as seções de docs/FICHA-IA-MODELO.md:
  - Nome, R.A., data e assinatura ficam em branco (____). Ferramentas: Claude (Anthropic) e Cursor AI marcados. Modelo: "Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 9)".
  - Seção 1: Prompt 1 = transcrição literal do prompt 1 de docs/PROMPTS-DO-ESTUDANTE.md. Prompt 2 = transcrição literal dos prompts 3 e 4 do estudante + transcrição LITERAL e COMPLETA deste texto que você recebeu (em bloco de código), identificado como "instrução delegada pelo agente coordenador ao subagente". Prompt 3 = refinamentos/depurações que REALMENTE aconteceram (ex.: erro do eslint com a mensagem literal e o que foi corrigido). Se não houve, diga isso com honestidade. Não invente prompts nem erros.
  - Seção 2: intervalos de linhas REAIS dos arquivos finais. A tabela de autoria manual do estudante fica para ele preencher.
  - Seção 3a/3b: só o que realmente aconteceu e foi verificado. Inclua no 3a a restrição `ssr: false` em Server Component no Next 15. A verificação na aba Network (chunk do VisualizadorAnalytics baixado só após o clique) e a ausência de requisições a fonts.googleapis.com/fonts.gstatic.com dependem do servidor rodando: marque como "pendente: verificação no navegador pelo agente de integração", mas já descreva o roteiro exato (DevTools → Network → filtro JS → recarregar → conferir que o chunk não aparece → clicar → conferir que aparece).
  - Exigência específica desta atividade: fornecer os prompts usados para gerar a configuração de `sizes` e os parâmetros do next/dynamic, e explicar o valor de `sizes` escolhido em relação ao layout da grade (breakpoints Tailwind).

  ## Retorno
  Responda com: arquivos criados, verificações executadas e resultados, e pendências para o agente de integração.
  ```

- **Prompt 3 (Depuração de erro / Refinamento):** não houve um novo prompt do estudante nem do coordenador para esta atividade depois da instrução acima. Os ajustes abaixo foram feitos pelo próprio subagente durante a execução e estão registrados como de fato ocorreram:
  1. **ESLint ignorando arquivos `.jsx`.** Ao rodar `npx eslint app/galeria/page.js app/galeria/layout.js app/galeria/fotos.js app/galeria/BotaoAnalytics.jsx components/VisualizadorAnalytics.jsx`, a saída foi:

     ```text
     C:\Users\Pichau\Downloads\alex-final\app\galeria\BotaoAnalytics.jsx
       0:0  warning  File ignored because no matching configuration was supplied

     C:\Users\Pichau\Downloads\alex-final\components\VisualizadorAnalytics.jsx
       0:0  warning  File ignored because no matching configuration was supplied

     ✖ 2 problems (0 errors, 2 warnings)
     ```

     Causa: o `eslint.config.mjs` do projeto só aplica as regras a arquivos `.js`/`.mjs`/`.cjs`, então os `.jsx` não eram analisados. Como a instrução proíbe editar a configuração do ESLint, o conteúdo dos dois `.jsx` foi analisado via entrada padrão, com nome `.js`: `npx eslint --stdin --stdin-filename components/VisualizadorAnalytics.js < components/VisualizadorAnalytics.jsx` (e o mesmo para `BotaoAnalytics`). Resultado: 0 problemas. Para garantir que esse caminho aplica de fato as regras do Next, foi feito um teste com um `<img>` proposital, que gerou o aviso `@next/next/no-img-element`. O ajuste definitivo do `eslint.config.mjs` ficou como pendência para o agente de integração.
  2. **Arquivo do enunciado.** A instrução citava `docs/enunciado.pdf`, mas esse arquivo não existe. O enunciado foi lido em `lista-atividades-praticas-frameworks-frontend.pdf`, na raiz do projeto. (Nota do agente de integração: o enunciado foi depois movido para `docs/enunciado.pdf`, que é o caminho atual no repositório.)
  3. **Falso negativo na checagem do Tailwind.** O primeiro script que compilou o CSS do Tailwind v4 para conferir as classes `font-(family-name:--font-titulo)`, `aspect-[3/2]` e `md:h-60` indicou "AUSENTE". O erro estava no escape dos seletores dentro da busca do próprio script, e não no código. Depois de listar os candidatos encontrados pelo scanner e buscar sem escape, todas as classes apareceram geradas (por exemplo, `font-family: var(--font-titulo)`).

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
     - Navegador: use as ferramentas MCP de navegador disponíveis (descubra com GetDynamicTools, ex. namespace `cursor-ide-browser` ou `user-playwright-mcp-server`). Para cada atividade, faça o roteiro que está marcado como "pendente" na ficha. Pontos obrigatórios:
       A9 usando `performance.getEntriesByType('resource')` via avaliação de JS (ou CDP Network) provar que o chunk do VisualizadorAnalytics NÃO é baixado antes do clique e É baixado depois, e que não há requisição a fonts.googleapis.com/fonts.gstatic.com;
  ...
  6. Atualize as 10 fichas:
     - Cabeçalho: Estudante "Christian de Oliveira Silva", R.A. "13676", Data de Conclusão "18/12/2026". Assinatura e a tabela de autoria EXCLUSIVA e MANUAL do estudante continuam em branco para ele.
     - Seção 1: acrescente, mantendo a ordem cronológica, o prompt 5 literal do estudante (dados pessoais) e uma entrada "Instrução do agente coordenador ao agente de integração" apontando para docs/PROMPTS-INTEGRACAO.md com o trecho literal relevante.
     - Seção 3b: substitua cada "pendente: verificação ... pelo agente de integração" pelos resultados REAIS (comando/ação + resultado observado). O que não puder ser verificado continua marcado como pendente para o estudante, com o motivo. Não invente resultados.
     - Seção 2: se você alterou código, recalcule os intervalos de linhas afetados.
  ```

- **Prompt 7 (Refinamento — ajustes de interface):** "Ok, o projeto está funcional mas eu queria algnus ajustes: [...] coloque opção de dark mode [...]" (transcrição completa no prompt 7 de `docs/PROMPTS-DO-ESTUDANTE.md`). Para o modo escuro, o agente coordenador trocou as cores fixas em hex dos gráficos de `components/VisualizadorAnalytics.jsx` por variáveis CSS (`var(--grafico-grade)`, `var(--serie-1)` etc.) aplicadas via `style`, porque `fill`/`stroke` como atributo de apresentação do SVG não garantem suporte a `var()` em todos os navegadores. A lógica dos gráficos, o `next/dynamic` com `ssr: false` e o `sizes` não mudaram. As faixas de linhas da seção 2 foram recalculadas. Depois da mudança, o Lighthouse Accessibility deu 100 em `/galeria` nos temas claro e escuro.

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE ENTREGUE

**Blocos/Funções gerados predominantemente pela IA (com ou sem pequenos ajustes):**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| `app/galeria/fotos.js` | 1 a 8 | Imports estáticos das 8 fotos de `public/galeria/`, que geram `width`, `height` e `blurDataURL` automaticamente. |
| `app/galeria/fotos.js` | 10 a 85 | Metadados de cada foto: `id`, `imagem`, `titulo`, `alt` descritivo, autor, id do Picsum, link do Unsplash e a flag `destaque` (fotos que ocupam 2 colunas). |
| `app/galeria/layout.js` | 1 a 13 | `Playfair_Display` (títulos) e `Source_Sans_3` (texto) via `next/font/google`, com `subsets: ['latin']`, `display: 'swap'` e `variable` (`--font-titulo` / `--font-texto`). |
| `app/galeria/layout.js` | 15 a 18 | `metadata` da rota `/galeria`. |
| `app/galeria/layout.js` | 20 a 28 | Layout da galeria que aplica as duas variáveis de fonte e define `--font-texto` como fonte base. |
| `app/galeria/page.js` | 5 a 7 | Constantes `SIZES_BANNER`, `SIZES_FOTO` e `SIZES_DESTAQUE` (explicadas abaixo). |
| `app/galeria/page.js` | 9 a 19 | Componente `Legenda`, que credita o autor com link para o Unsplash. |
| `app/galeria/page.js` | 21 a 37 | Server Component `GaleriaPage`: separa o banner das demais fotos e monta o cabeçalho com `h1` na fonte de títulos. |
| `app/galeria/page.js` | 38 a 74 | Grade `<ul>` com as 8 fotos. O banner (linhas 43 a 55) usa `priority` e `placeholder="blur"`. As outras 7 (linhas 56 a 72) usam `fill` + `object-cover`, `placeholder="blur"` e `sizes` conforme a flag `destaque`. |
| `app/galeria/page.js` | 76 | Renderização do client component `BotaoAnalytics`, recebendo só `id` e `titulo` de cada foto (dados serializáveis). |
| `app/galeria/BotaoAnalytics.jsx` | 1 a 17 | `'use client'` e `dynamic(() => import('@/components/VisualizadorAnalytics'), { ssr: false, loading })` declarado no topo do módulo. O fallback de carregamento tem `role="status"`. |
| `app/galeria/BotaoAnalytics.jsx` | 19 a 49 | Estado `exibir`, botão "Exibir Gráficos Interativos" com `aria-expanded`/`aria-controls`, e `<div id="painel-analytics">`, que só renderiza o visualizador quando `exibir` é `true`. |
| `components/VisualizadorAnalytics.jsx` | 1 a 27 | Constantes, séries, formatadores `Intl` pt-BR e gerador pseudoaleatório determinístico (mulberry32). |
| `components/VisualizadorAnalytics.jsx` | 29 a 72 | Geração dos dados simulados (visualizações por foto e acessos/únicos por dia em 30 dias), média móvel, escala linear e marcas "redondas" dos eixos. |
| `components/VisualizadorAnalytics.jsx` | 74 a 97 | `Dica`: tooltip SVG reposicionado para não sair da área do gráfico. |
| `components/VisualizadorAnalytics.jsx` | 99 a 201 | `GraficoBarras`: barras horizontais em SVG. Cada barra é focável por Tab, tem `aria-label` com o valor e mostra o tooltip no foco ou na passagem do mouse. |
| `components/VisualizadorAnalytics.jsx` | 203 a 359 | `GraficoLinha`: linha, área e média móvel de 7 dias. É focável, navega pelos dias com as setas, Home e End, segue o ponteiro do mouse e anuncia o dia ativo numa região `aria-live="polite"`. |
| `components/VisualizadorAnalytics.jsx` | 361 a 405 | `TabelaDados`: alternativa textual em `<details>`, com tabelas acessíveis (`caption`, `th scope`). |
| `components/VisualizadorAnalytics.jsx` | 407 a 458 | Componente principal: indicadores (`<dl>`), alternância de série por `fieldset` com rádios nativos (operáveis por teclado) e composição dos gráficos. |
| `public/galeria/foto-1.jpg` a `foto-8.jpg` | — | Fotos baixadas com `curl` do Picsum (detalhes abaixo). |

Origem das fotografias, obtida em `https://picsum.photos/id/{id}/info` (todas são do Unsplash e foram redistribuídas pelo Picsum):

| Arquivo | Picsum id | Dimensão baixada | Tamanho | Autor | Página no Unsplash |
| ------- | --------- | ---------------- | ------- | ----- | ------------------ |
| `foto-1.jpg` (banner) | 1015 | 1920×800 | 292 104 B | Alexey Topolyanskiy | https://unsplash.com/photos/-oWyJoSqBRM |
| `foto-2.jpg` | 1016 | 1200×800 | 185 799 B | Philippe Wuyts | https://unsplash.com/photos/_h7aBovKia4 |
| `foto-3.jpg` | 1018 | 1200×800 | 127 895 B | Andrew Ridley | https://unsplash.com/photos/Kt5hRENuotI |
| `foto-4.jpg` | 1036 | 1200×800 | 131 515 B | Wolfgang Lutz | https://unsplash.com/photos/yOujaSETXlo |
| `foto-5.jpg` | 1039 | 1200×800 | 209 959 B | Andrew Coelho | https://unsplash.com/photos/VB-w_3dnyvI |
| `foto-6.jpg` | 1043 | 1200×800 | 234 878 B | Christian Joudrey | https://unsplash.com/photos/mWRR1xj95hg |
| `foto-7.jpg` | 1044 | 1200×800 | 206 347 B | Steve Carter | https://unsplash.com/photos/Ixp4YhCKZkI |
| `foto-8.jpg` | 1050 | 1200×800 | 160 158 B | Joseph Barrientos | https://unsplash.com/photos/xcC5ozHk_N8 |

**Blocos/Funções de autoria EXCLUSIVA e MANUAL do estudante:**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| — | — | Nenhum bloco de autoria exclusivamente manual; todo o código foi gerado pela IA e revisado pelo estudante. |

## 3. RELATÓRIO DE AUDITORIA E VALIDAÇÃO TÉCNICA DO ESTUDANTE

**a) A ferramenta de IA sugeriu algum código defasado, com erros de sintaxe ou baseado na biblioteca antiga (Page Router em vez de App Router)?**

- [ ] Sim
- [x] Não

Caso afirmativo, qual foi o erro gerado e como você realizou a correção manual?

> Nenhum código defasado chegou a ser gerado nesta atividade. O ponto de atenção conhecido foi tratado antes de escrever o código: **no Next.js 15, `next/dynamic` com `ssr: false` não é permitido em Server Component**. Se o `dynamic(..., { ssr: false })` ficasse em `app/galeria/page.js` (que é Server Component), o build falharia com o erro do Next que proíbe `ssr: false` em Server Components. Por isso o `dynamic()` foi colocado em `app/galeria/BotaoAnalytics.jsx`, que começa com `'use client'`, declarado no topo do módulo (fora do componente, para não recriar o componente dinâmico a cada renderização) e renderizado só quando `exibir` é `true`. Todo o código usa o App Router (`app/`, `layout.js`, `page.js`, `metadata`). Não há `pages/`, `getStaticProps`, `next/head` nem `next/legacy/image`.
>
> Também foi conferido no código-fonte instalado (`node_modules/next/dist/shared/lib/get-img-props.js`) que `fill` aceita import estático e mantém o `blurDataURL`. Por isso as 7 fotos da grade usam `fill` + `object-cover` com `placeholder="blur"`.

**b) Como você verificou empiricamente que o código gerado atende a todos os requisitos técnicos e de acessibilidade solicitados na atividade?**

> **Verificado pelo subagente (sem servidor rodando):**
>
> - **Imagens:** `file public/galeria/*.jpg` mostrou que as 8 são "JPEG image data … progressive", com 1920x800 (banner) e 1200x800 (demais). `ls -la` mostrou tamanhos entre 127 895 B e 292 104 B, todos abaixo de 500 KB. As 8 fotos foram abertas e visualizadas, e os textos `alt` descrevem o que de fato aparece em cada uma.
> - **ESLint:** `npx eslint` nos arquivos `.js` da galeria retornou 0 erros e 0 avisos. Nos `.jsx`, a análise via `--stdin` também retornou 0 problemas (ver Prompt 3, item 1).
> - **Tailwind v4:** o CSS foi compilado com `@tailwindcss/node` + `@tailwindcss/oxide` sobre `app/galeria` e `components`, sem tocar em `.next`. As classes usadas foram geradas, por exemplo `.font-\(family-name\:--font-titulo\) { font-family: var(--font-titulo); }`, `.aspect-\[3\/2\]`, `.md\:h-60` e `.md\:col-span-2` dentro de `@media (width >= 48rem)`.
> - **next/font:** os dados de fontes do Next instalado confirmam que `Playfair Display` e `Source Sans 3` existem, aceitam `variable` (fonte variável, sem precisar de `weight`) e têm o subset `latin`.
> - **Acessibilidade (revisão de código):** todas as imagens têm `alt` descritivo. O botão é `<button type="button">`, com `aria-expanded` e `aria-controls="painel-analytics"`, e o elemento com esse id está sempre no DOM. O fallback do `dynamic` tem `role="status"`. As barras são focáveis e têm `aria-label`. O gráfico de linha tem `<desc>` com as instruções de teclado e uma região `aria-live="polite"`. A troca de série usa rádios nativos num `fieldset` com `legend`. Há uma tabela de dados como alternativa textual. O foco visível vem do `:focus-visible` global; nas barras SVG, o foco é indicado pelo contorno (`stroke`) da barra ativa.
>
> **Verificação pelo agente de integração (18/12/2026)**, em produção (`npm run build` sem erros, com `○ /galeria`, e `npm run start` na porta 3000), com o Playwright em Chromium headless (1366×800) e `performance.getEntriesByType('resource')`:
>
> - `npx eslint .` no projeto inteiro, agora incluindo `BotaoAnalytics.jsx` e `components/VisualizadorAnalytics.jsx`: 0 erros e 0 avisos.
> - **Qual é o chunk:** `grep -l "Visitantes únicos\|mulberry\|0x6d2b79f5\|1831565813" .next/static/chunks/*.js` encontrou um único arquivo, `.next/static/chunks/671.21e214455fe130b5.js`. É ali que está o código do `VisualizadorAnalytics`.
> - **Antes do clique** (3 s depois da carga, já com os prefetches dos links da navegação concluídos): 39 recursos, com `chunk671Antes: []`. Os JS carregados eram os da página, do layout e os prefetches das outras rotas (`webpack-…`, `4bd1b696-…`, `255-…`, `main-app-…`, `619-…`, `480-…`, `app/galeria/page-75b964865020a017.js`, `app/questionarios/editor/page-…` etc.), sem nenhum `671.*.js`. Também não havia `<link rel="preload">` para ele.
> - **Depois do clique** em "Exibir Gráficos Interativos": o único recurso novo foi `/_next/static/chunks/671.21e214455fe130b5.js (12526ms)`, com início no momento do clique. O botão passou a `aria-expanded="true"`, e o `#painel-analytics` mostrou "Acessos totais em 30 dias 17.013 · Média diária 567 · Pico 800 em 12/12 · Foto mais vista: Mirante sobre o fiorde…", com 2 `<svg>`.
> - **Fontes:** zero recursos de `fonts.googleapis.com` ou `fonts.gstatic.com`, antes e depois do clique. As fontes vieram de `/_next/static/media/` (`22a5144ee8d83bca-s.p.woff2`, `692df4da22e71021-s.p.woff2`, `eaead17c7dbfcd5d-s.p.woff2`). `grep -rl "fonts.googleapis\|fonts.gstatic" .next/static` não encontrou nada.
> - **Imagens:** a primeira (`foto-1`, o banner) veio com `loading="auto"` (efeito de `priority`), e as seguintes com `loading="lazy"`, todas servidas por `/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Ffoto-N…`.
> - **Lighthouse 12.8.2 Accessibility** (`npx --yes lighthouse http://localhost:3000/galeria --only-categories=accessibility --chrome-flags="--headless=new"`): nota **100**, nenhuma auditoria reprovada.
> - **Pendentes para o estudante**, por não terem sido executados nesta verificação: o item 3 (LCP/CLS no Lighthouse de desempenho; aqui só a categoria de acessibilidade foi auditada), o item 4 (percurso de teclado nas barras, rádios e gráfico de linha), o item 5 (`srcset`/`currentSrc` em 375, 1000 e 1440 px) e ver o fallback "Carregando gráficos interativos…", que na máquina local durou pouco demais para ser capturado. Os itens 1 e 2 do roteiro abaixo já foram cumpridos pelas medições acima.
>
> Roteiro original do subagente:
>
> 1. **Carregamento sob demanda (Network):** abrir `/galeria` → DevTools (F12) → aba **Network** → marcar **Disable cache** → filtro **JS** → recarregar (Ctrl+R) → conferir que **nenhum** chunk contendo o código do `VisualizadorAnalytics` aparece (os nomes em produção são hashes; para identificar o chunk, use a busca da aba Network ou abra a resposta e procure por "Visualizações por foto") → clicar em **Exibir Gráficos Interativos** → conferir que **um novo chunk JS** aparece só nesse momento, que o fallback "Carregando gráficos interativos…" aparece por um instante e que os gráficos renderizam. Clicar de novo para ocultar e reexibir não deve baixar o chunk novamente.
> 2. **Fontes sem requisição externa:** na mesma aba Network, filtro **Font** (e também filtrar o domínio `fonts.googleapis.com` / `fonts.gstatic.com` no campo de busca) → recarregar → conferir que **não há** requisições a esses domínios e que os arquivos `.woff2` vêm de `/_next/static/media/`.
> 3. **LCP/CLS:** Lighthouse (modo navegação, mobile e desktop) → conferir que o elemento LCP é o banner (`foto-1`), que ele tem `fetchpriority="high"` e um `<link rel="preload">` no `<head>` (efeito de `priority`), e que o CLS fica em 0 ou próximo de 0.
> 4. **Teclado:** Tab até o botão → Enter → Tab pelas barras (tooltip aparece) → Tab até os rádios → setas trocam a série → Tab até o gráfico de linha → setas, Home e End movem o ponto ativo.
> 5. **Responsividade de `sizes`:** no DevTools, aba Elements, conferir o `srcset` e o `currentSrc` de uma foto comum com larguras de janela de 375, 1000 e 1440 px.

### Exigência específica de documentação desta atividade

> **Prompts usados para gerar a configuração de `sizes` e os parâmetros do `next/dynamic`.** Não houve prompt separado: os dois saíram da instrução delegada transcrita no Prompt 2, nestes trechos literais:
>
> - `sizes`: "As demais com `sizes` responsivos (ex.: '(max-width: 768px) 100vw, 33vw') e `placeholder="blur"`."
> - `next/dynamic`: "usando `dynamic(() => import('@/components/VisualizadorAnalytics'), { ssr: false, loading: () => <fallback com role="status"/> })`. No Next 15, `ssr: false` NÃO é permitido em Server Component, então o dynamic() deve ficar dentro de um client component (BotaoAnalytics.jsx), declarado no topo do módulo e renderizado só quando o estado `exibir` for true."
>
> **Parâmetros do `next/dynamic` adotados** (`app/galeria/BotaoAnalytics.jsx`, linhas 6 a 17):
>
> - o `import()` dinâmico do caminho `@/components/VisualizadorAnalytics` faz o bundler separar o componente num chunk próprio;
> - `ssr: false` impede a pré-renderização no servidor, já que o módulo depende de interação e de `getBoundingClientRect`;
> - `loading` devolve um `<p role="status">` com um indicador giratório decorativo (`aria-hidden`).
>
> Como `<VisualizadorAnalytics>` só entra na árvore quando `exibir === true`, o chunk só é pedido depois do clique.
>
> **Por que o `sizes` final não é o do exemplo.** O valor de exemplo `'(max-width: 768px) 100vw, 33vw'` foi ajustado ao layout real, calculado a partir das classes Tailwind:
>
> - O `<main>` do layout raiz usa `max-w-6xl` (72rem = 1152 px) e `px-4` (16 px de cada lado). A área útil máxima é 1152 − 32 = **1120 px**, alcançada com a janela a partir de 1152 px.
> - A grade é `grid gap-4 md:grid-cols-3`. O `md` do Tailwind é `@media (width >= 48rem)`, ou seja, **768 px ou mais = 3 colunas** e **até 767 px = 1 coluna**. Por isso o limite usado é `max-width: 767px`: com `768px`, na largura exata de 768 px o navegador escolheria 100vw quando a grade já está em 3 colunas.
> - **Foto comum (1 coluna da grade):** até 767 px ocupa ≈ 100vw (um pouco menos por causa do padding; arredondar para cima é seguro). De 768 a 1151 px ocupa (100vw − 32 px − 2 × 16 px) / 3, um pouco menos que 33vw. A partir de 1152 px ocupa (1120 − 2 × 16) / 3 ≈ **363 px** fixos. Resultado: `SIZES_FOTO = "(max-width: 767px) 100vw, (max-width: 1151px) 33vw, 363px"`.
> - **Foto em destaque (`md:col-span-2`):** 2 × 362,7 + 16 ≈ **741 px** em telas largas e ≈ 66vw na faixa intermediária. Resultado: `SIZES_DESTAQUE = "(max-width: 767px) 100vw, (max-width: 1151px) 66vw, 741px"`.
> - **Banner (`md:col-span-3`):** largura total, ou seja, 100vw até 1151 px e 1120 px depois. Resultado: `SIZES_BANNER = "(max-width: 1151px) 100vw, 1120px"`.
> - **Por que limitar em px:** com o `33vw` sem limite do exemplo, numa tela de 1920 px (DPR 1) o navegador pediria uma imagem de ≈ 634 px e escolheria o candidato de 640w, quando a foto aparece com apenas 363 px. Com o limite de `363px`, ele escolhe o candidato de 384w. O `srcset` gerado pelo Next 15.5 (função `getWidths` em `get-img-props.js`) inclui as larguras de `imageSizes`/`deviceSizes` que sejam maiores ou iguais a `640 × menor_vw`. Com 33vw, isso dá 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048 e 3840, então os candidatos 384w (DPR 1) e 750w (DPR 2) existem para a coluna de 363 px.
>
> **Validação de rede:** feita pelo agente de integração com `performance.getEntriesByType('resource')`, que lê os mesmos dados da aba Network. O chunk `671.21e214455fe130b5.js` do `VisualizadorAnalytics` **não** estava entre os 39 recursos baixados antes do clique e foi o único recurso novo depois dele. Não houve nenhuma requisição a `fonts.googleapis.com` ou `fonts.gstatic.com` (detalhes na seção 3b).

## 4. DECLARAÇÃO DE INTEGRIDADE ACADÊMICA

Declaro que a descrição acima representa com precisão a extensão do uso de ferramentas de IA na elaboração desta atividade, assumindo integral responsabilidade técnica e conceitual sobre todo o código-fonte entregue.

**Assinatura do Estudante:** Christian de Oliveira Silva