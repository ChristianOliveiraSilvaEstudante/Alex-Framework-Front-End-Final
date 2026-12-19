# FICHA DE AUDITORIA E DECLARAÇÃO DE USO DE IA GENERATIVA

**Unidade Curricular:** Frameworks Front-End — IFMS Campus Três Lagoas
**Atividade Prática Correspondente:** Atividade nº [ 7 ] — Central Administrativa com Middleware de Proteção de Rotas e Cookies
**Estudante:** Christian de Oliveira Silva
**R.A.:** 13676 **Data de Conclusão:** 18/12/2026

**Ferramenta(s) de IA Utilizada(s):**

- [ ] ChatGPT (OpenAI)
- [ ] GitHub Copilot
- [x] Claude (Anthropic)
- [ ] Gemini (Google)
- [x] Cursor AI
- [ ] Outra: _______________________

**Versão/Modelo Específico do Sistema:** Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 7)

## 1. HISTÓRICO CRONOLÓGICO DE PROMPTS UTILIZADOS

(Transcrição literal de todos os comandos, instruções de sistema e réplicas fornecidos à ferramenta)

- **Prompt 1 (Contextualização inicial):** (com o PDF `lista-atividades-praticas-frameworks-frontend.pdf` anexado — na época esse PDF estava na raiz do projeto; depois foi movido para `docs/enunciado.pdf`) "@lista-atividades-praticas-frameworks-frontend.pdf  leia a atividade, entenda o que é pra ser feita e faça um planejamento pensando no modelo de respostas de IA q o professor pediu, enquanto isso eu vou criando o repo e passar para vc inserir no rmeote do git local"

- **Prompt 2 (Geração de lógica de código):**

  Prompts 3 e 4 do estudante ao agente coordenador:

  > "perfeito, faça"

  > "eu fiz melhor, coloquei em modo multitask, pense em o que vc pode executar em paralelo, cada atividade poderia ser um agente? se sim, faça."

  A partir disso, o agente coordenador delegou ao subagente da Atividade 7 a instrução abaixo (**instrução delegada pelo agente coordenador ao subagente**, transcrição literal e completa). É neste texto que estão os prompts do **middleware** (seção "Requisitos", 1º item) e da **gravação de cookies** (seção "Requisitos", item "Login", com a chamada `cookies().set(...)` e suas opções de segurança):

  ```text
  Você implementa a ATIVIDADE 7 de um caderno de atividades de Next.js (disciplina Frameworks Front-End, IFMS). Outros 9 agentes estão trabalhando EM PARALELO no mesmo diretório, cada um numa atividade diferente.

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

  ## Requisitos da Atividade 7 — Central Administrativa com Middleware de Proteção de Rotas e Cookies
  Local: `middleware.js` (raiz do projeto), `app/login/page.js`, `app/admin/dashboard/page.js` (+ `app/login/actions.js`, `app/login/FormularioLogin.jsx`, `app/admin/actions.js` para logout, `lib/auth.js` compartilhado).
  - Usamos Next 15 de propósito: nele o arquivo é `middleware.js` e roda no Edge Runtime (no Next 16 virou `proxy.js` em Node). `export const config = { matcher: ['/admin/:path*'] }`. O middleware inspeciona o cookie `auth_token`: ausente ou inválido → redirecionar para `/login?redirect=/admin/dashboard` (use o pathname solicitado no redirect; para /admin/dashboard fica exatamente isso) e apagar cookie inválido; válido → `NextResponse.next()`.
  - Token: como o Edge não tem módulo `crypto` do Node, use Web Crypto (`crypto.subtle`, HMAC-SHA256) em `lib/auth.js` com funções `criarToken({ usuario })` e `verificarToken(token)` usadas tanto pelo middleware quanto pela Server Action (Node 22 também tem `globalThis.crypto.subtle`). Formato tipo `base64url(payload).base64url(assinatura)`, payload com usuario e exp (ex.: 1h). Segredo de `process.env.AUTH_SECRET` com fallback de desenvolvimento documentado. Não importe nada de Node-only no middleware.
  - Login: formulário que chama Server Action validando credenciais simuladas (coordenador / tads123). Sucesso: `(await cookies()).set('auth_token', token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 3600 })` e `redirect()` para o destino do parâmetro `redirect` (aceite só caminhos internos começando com "/" e não "//", para evitar open redirect; padrão /admin/dashboard). Erro: mensagem com role="alert" via useActionState. A page de login lê `await searchParams` e passa o redirect como input hidden.
  - Dashboard: lê a sessão no servidor com `cookies()` de next/headers (await, Next 15), valida o token e mostra usuário/expiração e um painel simples. Botão de logout (Server Action) que apaga/invalida o cookie e redireciona para /login.

  ## Ficha de IA (obrigatória — sem ela a atividade vale zero)
  Crie `app/admin/FICHA-IA.md` seguindo EXATAMENTE as seções de docs/FICHA-IA-MODELO.md:
  - Nome, R.A., data e assinatura ficam em branco (____). Ferramentas: Claude (Anthropic) e Cursor AI marcados. Modelo: "Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 7)".
  - Seção 1: Prompt 1 = transcrição literal do prompt 1 de docs/PROMPTS-DO-ESTUDANTE.md. Prompt 2 = transcrição literal dos prompts 3 e 4 do estudante + transcrição LITERAL e COMPLETA deste texto que você recebeu (em bloco de código), identificado como "instrução delegada pelo agente coordenador ao subagente". Prompt 3 = refinamentos/depurações que REALMENTE aconteceram (ex.: erro do eslint com a mensagem literal e o que foi corrigido). Se não houve, diga isso com honestidade. Não invente prompts nem erros.
  - Seção 2: intervalos de linhas REAIS dos arquivos finais. A tabela de autoria manual do estudante fica para ele preencher.
  - Seção 3a/3b: só o que realmente aconteceu e foi verificado (comandos executados e resultados). Inclua no 3a a questão middleware.js (Next 15) vs proxy.js (Next 16). O que depender do servidor rodando (curl em /admin/dashboard sem cookie → 307 para /login?redirect=..., login, logout), marque como "pendente: verificação pelo agente de integração".
  - Exigência específica desta atividade: transcrever os prompts do middleware e da gravação de cookies e comprovar a revisão das diretrizes da documentação do Next.js sobre o Edge Runtime (APIs disponíveis/indisponíveis, sem Node crypto/fs). Procure a documentação local em node_modules/next (ex.: dist/docs, ou o código de `dist/server/web` e mensagens de erro do edge) e cite o que encontrou com caminho do arquivo. Valide `criarToken`/`verificarToken` com script Node (token válido ok, adulterado falha, expirado falha). Cole comandos e saídas na ficha.

  ## Retorno
  Responda com: arquivos criados, verificações executadas e resultados, e pendências para o agente de integração.
  ```

- **Prompt 3 (Depuração de erro / Refinamento):** depois da instrução delegada, o estudante não enviou novos prompts para esta atividade. Os refinamentos abaixo foram feitos pelo próprio subagente a partir das saídas das ferramentas, nesta ordem:

  1. **Falha no `.jsx` ao rodar o ESLint.** O comando `npx eslint middleware.js lib/auth.js app/login/page.js app/login/actions.js app/login/FormularioLogin.jsx app/admin/actions.js app/admin/dashboard/page.js` terminou com código 0, mas exibiu este aviso:

     ```text
     C:\Users\Pichau\Downloads\alex-final\app\login\FormularioLogin.jsx
       0:0  warning  File ignored because no matching configuration was supplied
     ```

     A configuração plana (`eslint.config.mjs`, com `FlatCompat` + `next/core-web-vitals`) não declara `files` para `*.jsx`. Por isso o ESLint 9 só analisa `.js/.mjs/.cjs` e o componente **não foi verificado** nessa primeira execução. As regras de convivência proíbem editar a config, então o subagente criou uma config temporária fora do repositório que importa a do projeto e só acrescenta `{ files: ["**/*.jsx"] }`. A nova execução deu 0 erros e 0 avisos, com 52 regras ativas (incluindo `react-hooks/rules-of-hooks`). Veja a seção 3b. O ajuste definitivo da config fica pendente para o agente de integração. (Atualização: o agente coordenador fez esse ajuste em `eslint.config.mjs`, e o `npx eslint .` do agente de integração, já incluindo os `.jsx`, deu 0 erros e 0 avisos.)
  2. **Endurecimento do `destinoSeguro` antes dos testes.** A primeira versão só rejeitava destinos que não começassem com `/`, que começassem com `//` ou que começassem com `/\`. O subagente passou a rejeitar também **qualquer** `\` e caracteres de controle (tab, quebra de linha, DEL). O motivo é que navegadores tratam `\` como `/` e descartam tab/quebra de linha, então `/\t/malicioso.com` viraria `//malicioso.com` (open redirect).
  3. **Falha falsa no primeiro script de teste.** A primeira versão de `testar-auth.mjs` foi gravada com heredoc do bash e reportou `FALHOU destinoSeguro("/malicioso.com") -> /admin/dashboard` (1 falha). A investigação mostrou que a barra invertida do caso de teste se perdeu na transmissão para o shell. O caso testado virou `/malicioso.com`, que é um caminho interno legítimo, e a função aceitá-lo está certo. O código não tinha erro: a linha 82 de `lib/auth.js` contém `caractere === "\\"`. O script foi regravado com `String.fromCharCode(92)` e todos os casos passaram.
  4. **Conferência da exclusão do cookie no logout.** Antes de usar `(await cookies()).delete(NOME_COOKIE)` sem opções, o subagente confirmou em `node_modules/next/dist/compiled/@edge-runtime/cookies/index.js` (linhas 302-305 e 327-329) que `delete` grava `value: ""` com `expires: new Date(0)` e que `path` vazio vira `"/"`. Assim o cookie apagado tem o mesmo `Path=/` usado no login, e a saída do teste do middleware confirmou isso (`auth_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT`).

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
  - O coordenador já alterou `eslint.config.mjs` para incluir `{ files: ["**/*.{js,jsx,mjs}"] }` — antes disso os `.jsx` eram ignorados pelo ESLint (vários subagentes contornaram isso com config temporária ou renomeando para .js).
  ...
     - Navegador: use as ferramentas MCP de navegador disponíveis (descubra com GetDynamicTools, ex. namespace `cursor-ide-browser` ou `user-playwright-mcp-server`). Para cada atividade, faça o roteiro que está marcado como "pendente" na ficha. Pontos obrigatórios:
       A7 login com coordenador/tads123 → dashboard, cookie HttpOnly, logout volta para /login, senha errada mostra alerta;
  ...
  6. Atualize as 10 fichas:
     - Cabeçalho: Estudante "Christian de Oliveira Silva", R.A. "13676", Data de Conclusão "18/12/2026". Assinatura e a tabela de autoria EXCLUSIVA e MANUAL do estudante continuam em branco para ele.
     - Seção 1: acrescente, mantendo a ordem cronológica, o prompt 5 literal do estudante (dados pessoais) e uma entrada "Instrução do agente coordenador ao agente de integração" apontando para docs/PROMPTS-INTEGRACAO.md com o trecho literal relevante.
     - Seção 3b: substitua cada "pendente: verificação ... pelo agente de integração" pelos resultados REAIS (comando/ação + resultado observado). O que não puder ser verificado continua marcado como pendente para o estudante, com o motivo. Não invente resultados.
     - Seção 2: se você alterou código, recalcule os intervalos de linhas afetados.
  ```

- **Prompt 7 (Refinamento — ajustes de interface):** enviado pelo estudante ao agente coordenador (prompt 7 de `docs/PROMPTS-DO-ESTUDANTE.md`), transcrição literal:

  > "Ok, o projeto está funcional mas eu queria algnus ajustes:
  >
  > - melhore esse header, crie links em um menu dropdown
  > - melhore o layout e aplique um layout mais ligado ao estilo dashboard
  > - coloque opção de dark mode
  > - Em Kanban de Atendimento: coloque arrasta e solte no projeto
  > - Em Entrar na Central Administrativa: centralize o login"

  Para esta atividade, só o visual da tela de login mudou. O formulário foi centralizado (flex com `min-h-[calc(100vh-12rem)]`, cabeçalho com `text-center` e botão "Entrar" com largura total). A lógica do middleware, da Server Action e dos cookies continua a mesma. Depois da mudança: `npx eslint .` e `npm run build` sem erros, captura de tela com o formulário no centro da área de conteúdo, e Lighthouse Accessibility 100 em `/login` nos temas claro e escuro.

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE ENTREGUE

**Blocos/Funções gerados predominantemente pela IA (com ou sem pequenos ajustes):**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| `middleware.js` | 1 a 2 | Imports: só `next/server` e `@/lib/auth` (nenhum módulo do Node) |
| `middleware.js` | 5 a 15 | `middleware(request)`: lê o cookie `auth_token`, chama `verificarToken` e retorna `NextResponse.next()` se for válido; senão monta `/login?redirect=<pathname>` com `/` legível, responde 307 e apaga o cookie inválido |
| `middleware.js` | 17 a 19 | `export const config = { matcher: ["/admin/:path*"] }` |
| `lib/auth.js` | 1 a 6 | Aviso de compatibilidade Edge/Node; constantes `NOME_COOKIE`, `DURACAO_SESSAO_SEGUNDOS` (3600) e `DESTINO_PADRAO` |
| `lib/auth.js` | 8 a 17 | Segredo `process.env.AUTH_SECRET` com fallback de desenvolvimento documentado; `obterSegredo()` |
| `lib/auth.js` | 19 a 29 | `paraBase64Url` / `deBase64Url` com `btoa`/`atob` (sem `Buffer`) |
| `lib/auth.js` | 31 a 39 | `importarChave()`: `crypto.subtle.importKey` HMAC-SHA256 |
| `lib/auth.js` | 41 a 48 | `criarToken({ usuario, duracaoSegundos })`: payload `{ usuario, iat, exp }` assinado com `crypto.subtle.sign` |
| `lib/auth.js` | 50 a 72 | `verificarToken(token)`: formato, assinatura via `crypto.subtle.verify`, estrutura do payload e expiração; retorna `null` em qualquer falha |
| `lib/auth.js` | 74 a 85 | `destinoSeguro(destino)`: proteção contra open redirect |
| `app/login/actions.js` | 1 a 31 | Server Action `entrar`: valida `coordenador`/`tads123`, grava o cookie `auth_token` (`httpOnly`, `sameSite: "lax"`, `secure` em produção, `path: "/"`, `maxAge: 3600`) e faz `redirect(destino)` |
| `app/login/FormularioLogin.jsx` | 1 a 58 | Client Component com `useActionState`: `input hidden` `redirect`, campos com `<label>`, `autoComplete` e `aria-invalid`, mensagem de erro com `role="alert"` e botão desativado durante o envio (largura total, prompt 7) |
| `app/login/page.js` | 1 a 39 | Lê `await searchParams`, sanitiza o `redirect`, manda quem já está logado para o destino e renderiza o formulário. Linhas 19 a 37: login centralizado na vertical e na horizontal (prompt 7) |
| `app/admin/actions.js` | 1 a 10 | Server Action `sair`: `(await cookies()).delete("auth_token")` + `redirect("/login")` |
| `app/admin/dashboard/page.js` | 1 a 84 | Lê a sessão com `await cookies()`, revalida o token (defesa em profundidade, sem depender só do middleware) e mostra usuário, início e expiração (`<time>`, fuso America/Campo_Grande), indicadores simulados e o botão de logout |

**Blocos/Funções de autoria EXCLUSIVA e MANUAL do estudante:**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| — | — | Nenhum bloco de autoria exclusivamente manual; todo o código foi gerado pela IA e revisado pelo estudante. |

## 3. RELATÓRIO DE AUDITORIA E VALIDAÇÃO TÉCNICA DO ESTUDANTE

**a) A ferramenta de IA sugeriu algum código defasado, com erros de sintaxe ou baseado na biblioteca antiga (Page Router em vez de App Router)?**

- [ ] Sim
- [x] Não

Caso afirmativo, qual foi o erro gerado e como você realizou a correção manual?

> Não houve código de Pages Router: nada de `pages/`, `getServerSideProps`, `next/router` ou API Routes. O ESLint não apontou erros de sintaxe. Os pontos de versão foram revisados contra o código instalado (`next@15.5.31`):
>
> - **`middleware.js` (Next 15) vs. `proxy.js` (Next 16).** No Next 15 instalado, o nome reconhecido é `middleware`: `node_modules/next/dist/lib/constants.js`, linha 265, tem `const MIDDLEWARE_FILENAME = 'middleware';`, e a linha 266 tem `MIDDLEWARE_LOCATION_REGEXP = \`(?:src/)?${MIDDLEWARE_FILENAME}\``. Um arquivo `proxy.js` seria ignorado nesta versão. Em `node_modules/next/dist/build/entries.js`, linhas 548-555, o middleware vai para `onEdgeServer()` (**Edge Runtime**), a não ser que declare `runtime: 'nodejs'`. Este projeto não declara, então o middleware roda no Edge. No Next 16 o arquivo foi renomeado para `proxy.js` e passou a rodar em Node.js. Se o projeto for migrado, `lib/auth.js` continua servindo, porque Web Crypto também existe no Node.
> - **APIs assíncronas do Next 15.** `cookies()` e `searchParams` são usados com `await`: `(await cookies())` e `await searchParams`. O acesso síncrono do Next 14 está obsoleto no 15.
> - **React 19.** A IA usou `useActionState` de `react`, e não o antigo `useFormState` de `react-dom`.
>
> Também não houve erro de código nos testes. A única falha apareceu no primeiro script de teste e foi causada pelo próprio script (barra invertida perdida no shell), como explicado no Prompt 3, item 3.

**b) Como você verificou empiricamente que o código gerado atende a todos os requisitos técnicos e de acessibilidade solicitados na atividade?**

> Verificações executadas (sem `next dev`/`next build`, conforme as regras do trabalho em paralelo). Os scripts ficaram em `%TEMP%\ativ7-testes` (fora do repositório) e foram apagados depois. Nas saídas de Node, foi filtrado com `grep -Ev` apenas o aviso `[MODULE_TYPELESS_PACKAGE_JSON] ... Reparsing as ES module because module syntax was detected`. Esse aviso aparece porque o `package.json` não declara `"type"` e não afeta o resultado.
>
> **1. ESLint nos arquivos `.js`**
>
> ```text
> $ npx eslint middleware.js lib/auth.js app/login/page.js app/login/actions.js app/login/FormularioLogin.jsx app/admin/actions.js app/admin/dashboard/page.js
> C:\Users\Pichau\Downloads\alex-final\app\login\FormularioLogin.jsx
>   0:0  warning  File ignored because no matching configuration was supplied
> ✖ 1 problem (0 errors, 1 warning)
> exit=0
> ```
>
> **2. ESLint no `.jsx`, com config temporária fora do repositório** (`import base from ".../eslint.config.mjs"; export default [...base, { files: ["**/*.jsx"] }];`)
>
> ```text
> $ npx eslint -c $T/c.mjs --format json app/login/FormularioLogin.jsx
> { arquivo: '...\\app\\login\\FormularioLogin.jsx', erros: 0, avisos: 0, mensagens: [] }
> $ npx eslint -c $T/c.mjs --print-config app/login/FormularioLogin.jsx
> regras ativas: 52 react-hooks/rules-of-hooks: [2]
> ```
>
> **3. `criarToken`/`verificarToken` e `destinoSeguro` em Node 22** (`node testar-auth.mjs`, script completo abaixo)
>
> ```text
> token gerado: eyJ1c3VhcmlvIjoiY29vcmRlbmFkb3IiLCJpYXQiOjE3OTc2NDU5ODgsImV4cCI6MTc5NzY0OTU4OH0.CyTAOWIxOU7kQ7MRHCaRQ0t0CFGC91NO16xoDUHgG_Y
> payload verificado: { usuario: 'coordenador', iat: 1797645988, exp: 1797649588 }
> OK     token válido é aceito (exp - iat = 3600 s)
> OK     payload adulterado (usuario=invasor) com assinatura original é rejeitado
> OK     assinatura adulterada (1º caractere trocado) é rejeitada
> OK     token expirado é rejeitado
> OK     entrada inválida undefined é rejeitada
> OK     entrada inválida "" é rejeitada
> OK     entrada inválida "abc" é rejeitada
> OK     entrada inválida "a.b.c" é rejeitada
> OK     entrada inválida "." é rejeitada
> OK     entrada inválida "%%%.%%%" é rejeitada
> OK     token assinado com o segredo de desenvolvimento é rejeitado com AUTH_SECRET diferente
> OK     destinoSeguro("/admin/dashboard") -> /admin/dashboard
> OK     destinoSeguro("/admin/relatorios?ano=2026") -> /admin/relatorios?ano=2026
> OK     destinoSeguro(undefined) -> /admin/dashboard
> OK     destinoSeguro("https://malicioso.com") -> /admin/dashboard
> OK     destinoSeguro("//malicioso.com") -> /admin/dashboard
> OK     destinoSeguro("/\\malicioso.com") -> /admin/dashboard
> OK     destinoSeguro("/\t/malicioso.com") -> /admin/dashboard
> OK     destinoSeguro("admin") -> /admin/dashboard
>
> TODOS OS TESTES PASSARAM
> exit=0
> ```
>
> **4. `lib/auth.js` dentro do sandbox Edge do próprio Next** (`node testar-edge.mjs`). O script usa `EdgeRuntime` de `next/dist/compiled/edge-runtime`, o mesmo sandbox usado por `dist/server/web/sandbox/context.js`, avalia o código de `lib/auth.js` lá dentro e cruza tokens entre Edge e Node. Como o Next injeta `process.env` no contexto do middleware, o script simula só `process: { env: {} }`.
>
> ```text
> Sandbox EdgeRuntime puro: {"require":"undefined","Buffer":"undefined","setImmediate":"undefined","process":"undefined","cryptoSubtle":"object","TextEncoder":"function","btoa":"function"}
> Edge cria e verifica: {"usuario":"coordenador","iat":1797646019,"exp":1797649619}
> Token do Node (Server Action) verificado no Edge (middleware): {"usuario":"coordenador","iat":1797646019,"exp":1797649619}
> Token do Edge verificado no Node: {"usuario":"coordenador","iat":1797646019,"exp":1797649619}
> Token expirado verificado no Edge: null
>
> EDGE OK
> exit=0
> ```
>
> **5. A função `middleware` real com `NextRequest`** (`node testar-middleware.mjs`). Um hook de resolução do Node mapeia `@/` para a raiz e `next/server` para `node_modules/next/server.js`. Isso exercita a lógica do middleware em Node, não no Edge.
>
> ```text
> config: {"matcher":["/admin/:path*"]}
> OK     matcher é ['/admin/:path*']
> sem cookie: { status: 307, location: 'http://localhost:3000/login?redirect=/admin/dashboard', setCookie: null, next: null }
> OK     sem cookie -> 307 para /login?redirect=/admin/dashboard
> cookie inválido: { status: 307, location: 'http://localhost:3000/login?redirect=/admin/dashboard', setCookie: 'auth_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT', next: null }
> OK     cookie inválido -> 307 e apaga o cookie (Expires 1970)
> cookie expirado: { status: 307, location: 'http://localhost:3000/login?redirect=/admin/dashboard', setCookie: 'auth_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT', next: null }
> OK     cookie expirado -> 307 e apaga o cookie
> cookie válido: { status: 200, location: null, setCookie: null, next: '1' }
> OK     cookie válido -> NextResponse.next() (x-middleware-next: 1)
> outra rota admin sem cookie: { status: 307, location: 'http://localhost:3000/login?redirect=/admin/relatorios', setCookie: null, next: null }
> OK     redirect usa o pathname solicitado
>
> TODOS OS TESTES DO MIDDLEWARE PASSARAM
> exit=0
> ```
>
> **6. Checagem estática de imports Node-only**
>
> ```text
> $ grep -n "^import\|require(" middleware.js lib/auth.js
> middleware.js:1:import { NextResponse } from "next/server";
> middleware.js:2:import { NOME_COOKIE, verificarToken } from "@/lib/auth";
> $ grep -nE "from \"(node:)?(crypto|fs|path|buffer|os|child_process)\"|Buffer\.|require\(" middleware.js lib/auth.js || echo "nenhum"
> nenhum
> ```
>
> **Acessibilidade, revisada no código:**
>
> - Todos os campos têm `<label htmlFor>` e `autoComplete` (`username`/`current-password`).
> - Em caso de erro, os campos recebem `aria-invalid="true"`, o que ativa o estilo `.campo[aria-invalid="true"]`.
> - A mensagem de erro tem `role="alert"` e está ligada ao formulário por `aria-describedby`.
> - O botão de envio fica desativado e mostra "Entrando…" enquanto a action roda.
> - No painel, as seções têm `aria-labelledby` e as datas usam `<time dateTime>`.
> - O foco visível vem do `:focus-visible` global.
>
> **Verificação pelo agente de integração (18/12/2026)**, em produção (`npm run build` e `npm run start` na porta 3000):
>
> - **Lint:** `npx eslint .`, já com `{ files: ["**/*.{js,jsx,mjs}"] }` no `eslint.config.mjs` (o ajuste definitivo, feito pelo coordenador), deu 0 erros e 0 avisos. `-f json` confirmou que `app/login/FormularioLogin.jsx` estava entre os 61 arquivos analisados. A config temporária do subagente deixou de ser necessária.
> - **Build:** `npm run build` terminou sem erros e listou `ƒ Middleware 34.4 kB`. A saída não teve nenhum aviso "A Node.js API is used ... not supported in the Edge Runtime".
> - **Sem cookie:** `curl -s -o /dev/null -w '%{http_code} %{redirect_url}' http://localhost:3000/admin/dashboard` → `307 http://localhost:3000/login?redirect=/admin/dashboard`.
> - **Login por curl** (envio do formulário como um navegador sem JavaScript, com os campos ocultos da Server Action, `usuario=coordenador` e `senha=tads123`). Cabeçalhos da resposta:
>
>   ```text
>   HTTP/1.1 303 See Other
>   Set-Cookie: auth_token=eyJ1c3VhcmlvIjoiY29vcmRlbmFkb3IiLCJpYXQiOjE3OTc2NDc0OTQsImV4cCI6MTc5NzY1MTA5NH0.EGP-RI4MaYLdmztqBW98OGMKR0RmG7XUU4tk7UeVW6Y; Path=/; Expires=Sat, 19 Dec 2026 03:31:34 GMT; Max-Age=3600; Secure; HttpOnly; SameSite=lax
>   Location: /admin/dashboard
>   ```
>
>   Com esse cookie, `/admin/dashboard` deu `200` com o `<h1>` "Central Administrativa". Com o token adulterado (um caractere a mais no fim), deu `307 http://localhost:3000/login?redirect=/admin/dashboard`. O atributo `Secure` aparece porque `NODE_ENV` é `production` no `next start`. O Chrome aceita esse cookie em `http://localhost` (`isSecureContext === true`), mas ele não funcionaria se o site fosse acessado por HTTP pelo IP da rede.
> - **Navegador** (Playwright em Chromium headless, cliques reais):
>   - Abrir `/admin/dashboard` sem sessão levou a `/login?redirect=/admin/dashboard`.
>   - **Senha errada** ("coordenador" + "senhaerrada"): continuou em `/login?redirect=/admin/dashboard`, apareceu o `role="alert"` "Usuário ou senha inválidos.", os dois campos ficaram com `aria-invalid="true"` e `document.cookie` ficou `""`.
>   - **Login correto** (`coordenador`/`tads123`, sessão limpa): a URL foi para `/admin/dashboard`, com o `<h1>` "Central Administrativa", "Bem-vindo(a), coordenador." e início e expiração da sessão (1 h). `document.cookie` continuou `""` mesmo com a sessão ativa, e `fetch('/admin/dashboard', { redirect: 'manual' })` devolveu `200 basic`: o cookie existe e é enviado ao servidor, mas o JavaScript não o enxerga, o que comprova o **HttpOnly**.
>   - **Logout:** "Sair (encerrar sessão)" levou a `/login`. Depois disso, `fetch('/admin/dashboard', { redirect: 'manual' })` devolveu `0 opaqueredirect`, ou seja, o middleware voltou a redirecionar.
>   - **Senha errada seguida da certa no mesmo formulário:** foi testado duas vezes, com e sem `?redirect=`, e nas duas a segunda tentativa entrou no dashboard. Observação honesta: na primeiríssima tentativa da sessão, logo depois da senha errada, a senha certa não saiu de `/login?redirect=/admin/dashboard`, e o alerta antigo continuou na tela. O problema não se repetiu nas duas reproduções seguintes, então a causa não foi identificada e nenhum código foi alterado. Vale o estudante repetir esse caso manualmente.
>   - **Reinvestigação posterior (agente coordenador, após o prompt 6 do estudante — "Tem algo para fazer e corrigir? Se sim faça." —, `next start` com Playwright headless):** três variantes foram testadas: (1) senha errada, depois a certa preenchida após a resposta; (2) a senha certa digitada 30 ms depois do envio, ainda com a primeira requisição pendente; (3) logout e repetição do ciclo. Em todas, a senha digitada foi mantida e o login certo levou a `/admin/dashboard` com o título "Central Administrativa"; o botão "Sair" voltou para `/login`. A explicação mais provável para a falha isolada é que o teste automatizado clicou em "Entrar" enquanto o botão ainda estava desabilitado ("Entrando…"). Esse clique é ignorado de propósito (`disabled={pendente}`), para evitar envio duplicado. Por isso o comportamento foi mantido.
> - **Lighthouse 12.8.2 Accessibility** em `/login` (`npx --yes lighthouse http://localhost:3000/login --only-categories=accessibility --chrome-flags="--headless=new"`): nota **100**, nenhuma auditoria reprovada. O `/admin/dashboard` não foi auditado, porque o Lighthouse abre um navegador sem a sessão e seria redirecionado ao login. Isso fica para o estudante, logado, pelo DevTools.

<details>
<summary>Script <code>testar-auth.mjs</code> (executado e depois apagado)</summary>

```js
const raiz = "file:///C:/Users/Pichau/Downloads/alex-final/";
const { criarToken, verificarToken, destinoSeguro } = await import(raiz + "lib/auth.js");

let falhas = 0;
const conferir = (descricao, ok) => {
  console.log(`${ok ? "OK    " : "FALHOU"} ${descricao}`);
  if (!ok) falhas++;
};

const token = await criarToken({ usuario: "coordenador" });
console.log("token gerado:", token);
const dados = await verificarToken(token);
console.log("payload verificado:", dados);
conferir("token válido é aceito (exp - iat = 3600 s)", dados?.usuario === "coordenador" && dados.exp - dados.iat === 3600);

const [payload, assinatura] = token.split(".");
const payloadForjado = Buffer.from(JSON.stringify({ ...dados, usuario: "invasor" })).toString("base64url");
conferir("payload adulterado (usuario=invasor) com assinatura original é rejeitado", (await verificarToken(`${payloadForjado}.${assinatura}`)) === null);
const trocado = assinatura[0] === "A" ? "B" : "A";
conferir("assinatura adulterada (1º caractere trocado) é rejeitada", (await verificarToken(`${payload}.${trocado}${assinatura.slice(1)}`)) === null);

const expirado = await criarToken({ usuario: "coordenador", duracaoSegundos: -1 });
conferir("token expirado é rejeitado", (await verificarToken(expirado)) === null);

for (const lixo of [undefined, "", "abc", "a.b.c", ".", "%%%.%%%"]) {
  conferir(`entrada inválida ${JSON.stringify(lixo)} é rejeitada`, (await verificarToken(lixo)) === null);
}

process.env.AUTH_SECRET = "outro-segredo";
conferir("token assinado com o segredo de desenvolvimento é rejeitado com AUTH_SECRET diferente", (await verificarToken(token)) === null);
delete process.env.AUTH_SECRET;

const barraInvertida = String.fromCharCode(92);
const casos = [
  ["/admin/dashboard", "/admin/dashboard"],
  ["/admin/relatorios?ano=2026", "/admin/relatorios?ano=2026"],
  [undefined, "/admin/dashboard"],
  ["https://malicioso.com", "/admin/dashboard"],
  ["//malicioso.com", "/admin/dashboard"],
  [`/${barraInvertida}malicioso.com`, "/admin/dashboard"],
  ["/\t/malicioso.com", "/admin/dashboard"],
  ["admin", "/admin/dashboard"],
];
for (const [entrada, esperado] of casos) {
  conferir(`destinoSeguro(${JSON.stringify(entrada)}) -> ${esperado}`, destinoSeguro(entrada) === esperado);
}

console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHA(S)`);
process.exit(falhas ? 1 : 0);
```

</details>

### Exigência específica de documentação desta atividade

> **Prompts do middleware e da gravação de cookies:** estão transcritos literalmente no Prompt 2, na instrução delegada. O prompt do middleware está no item que começa com "Usamos Next 15 de propósito" e no item "Token". O da gravação de cookies está no item "Login", com `cookies().set('auth_token', ...)`.
>
> **Revisão das diretrizes do Edge Runtime no código-fonte local do Next.js 15.5.31.** Não existe documentação em Markdown instalada: `ls node_modules/next/dist/docs` não retornou nada. A revisão foi feita nos arquivos abaixo, que implementam e impõem as regras do Edge:
>
> | Arquivo (em `node_modules/next/`) | Linhas | O que diz / impõe |
> | --- | --- | --- |
> | `dist/lib/constants.js` | 265-266 | `MIDDLEWARE_FILENAME = 'middleware'`: no Next 15 o arquivo é `middleware.js`, não `proxy.js` |
> | `dist/build/entries.js` | 548-555 | O middleware é compilado para o Edge (`onEdgeServer`), a menos que `runtime === 'nodejs'` |
> | `dist/build/webpack/plugins/middleware-plugin.js` | 190-191 | Erro de build: "A Node.js API is used (…) which is not supported in the Edge Runtime. Learn more: https://nextjs.org/docs/api-reference/edge-runtime" |
> | `dist/build/webpack/plugins/middleware-plugin.js` | 337 | Erro de build: "A Node.js module is loaded ('…') which is not supported in the Edge Runtime." Importar `crypto` ou `fs` do Node no middleware quebra aqui |
> | `dist/build/webpack/plugins/middleware-plugin.js` | 584-590 | Únicos módulos nativos com polyfill no Edge: `buffer`, `events`, `assert`, `util`, `async_hooks`. `crypto`, `fs`, `path` e `os` **não** estão na lista |
> | `dist/shared/lib/constants.js` | 411-428 | `EDGE_UNSUPPORTED_NODE_APIS`: `setImmediate`, `clearImmediate`, `BroadcastChannel`, `MessageChannel`, `CompressionStream` etc. geram aviso no middleware |
> | `dist/server/web/globals.js` | 65-69 | Em tempo de execução: "The edge runtime does not support Node.js '${module}' module. Learn More: https://nextjs.org/docs/messages/node-module-in-edge-runtime" |
> | `dist/server/web/sandbox/context.js` | 112-114 | O sandbox lança "A Node.js API is used (${name}) which is not supported in the Edge Runtime." |
> | `dist/compiled/@edge-runtime/primitives/load.js` | 18656-18672 | `getCrypto()`: o Edge expõe `crypto`, `CryptoKey` e `SubtleCrypto` da **Web Crypto API**. É por isso que `lib/auth.js` usa `crypto.subtle` (HMAC-SHA256) |
> | `dist/compiled/@edge-runtime/cookies/index.js` | 302-305, 327-329 | `ResponseCookies.delete` grava `value: ""` + `expires: new Date(0)`; `path` padrão `"/"` |
>
> **Como o código segue essas diretrizes:**
>
> - `middleware.js` só importa `next/server` e `lib/auth.js`.
> - `lib/auth.js` usa apenas APIs Web: `crypto.subtle.importKey/sign/verify`, `TextEncoder`/`TextDecoder` e `btoa`/`atob`. Não usa `Buffer`, `require`, `fs` nem o módulo `crypto` do Node. A checagem estática do item 6 confirmou isso.
> - O teste do item 4 mostrou que, no sandbox `EdgeRuntime` do Next, `require`, `Buffer`, `setImmediate` e `process` são `undefined`, enquanto `crypto.subtle`, `TextEncoder` e `btoa` existem. O mesmo `lib/auth.js` cria e verifica tokens nesse ambiente.
> - Tokens criados pela Server Action (Node) são aceitos pelo middleware (Edge) e vice-versa.
>
> **Diretrizes de segurança aplicadas aos cookies e à sessão:**
>
> - O cookie é `httpOnly`, ou seja, inacessível a `document.cookie`, o que reduz o roubo de sessão via XSS.
> - `sameSite: "lax"` mitiga CSRF.
> - `secure` fica ativo em produção (HTTPS) e `maxAge` é igual ao `exp` do token (3600 s).
> - O token é assinado com HMAC-SHA256 e verificado com `crypto.subtle.verify`, que faz comparação segura.
> - O parâmetro `redirect` passa por `destinoSeguro`, que bloqueia open redirect.
> - A página do painel revalida o token no servidor, sem depender só do middleware.
> - O segredo vem de `AUTH_SECRET`. O fallback de desenvolvimento está documentado em `lib/auth.js` (linhas 8-10) e **deve** ser substituído em produção.

## 4. DECLARAÇÃO DE INTEGRIDADE ACADÊMICA

Declaro que a descrição acima representa com precisão a extensão do uso de ferramentas de IA na elaboração desta atividade, assumindo integral responsabilidade técnica e conceitual sobre todo o código-fonte entregue.

**Assinatura do Estudante:** Christian de Oliveira Silva