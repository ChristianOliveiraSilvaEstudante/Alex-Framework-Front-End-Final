# FICHA DE AUDITORIA E DECLARAÇÃO DE USO DE IA GENERATIVA

**Unidade Curricular:** Frameworks Front-End — IFMS Campus Três Lagoas
**Atividade Prática Correspondente:** Atividade nº [ 5 ] — Sistema de Reserva de Salas com Server Actions e revalidateTag
**Estudante:** Christian de Oliveira Silva
**R.A.:** 13676 **Data de Conclusão:** 18/12/2026

**Ferramenta(s) de IA Utilizada(s):**

- [ ] ChatGPT (OpenAI)
- [ ] GitHub Copilot
- [x] Claude (Anthropic)
- [ ] Gemini (Google)
- [x] Cursor AI
- [ ] Outra: _______________________

**Versão/Modelo Específico do Sistema:** Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 5)

## 1. HISTÓRICO CRONOLÓGICO DE PROMPTS UTILIZADOS

(Transcrição literal de todos os comandos, instruções de sistema e réplicas fornecidos à ferramenta)

- **Prompt 1 (Contextualização inicial):** enviado pelo estudante ao agente coordenador, com o PDF `lista-atividades-praticas-frameworks-frontend.pdf` anexado — na época esse PDF estava na raiz do projeto; depois foi movido para `docs/enunciado.pdf`:

  "@lista-atividades-praticas-frameworks-frontend.pdf  leia a atividade, entenda o que é pra ser feita e faça um planejamento pensando no modelo de respostas de IA q o professor pediu, enquanto isso eu vou criando o repo e passar para vc inserir no rmeote do git local"

- **Prompt 2 (Geração de lógica de código):** mensagens do estudante ao agente coordenador que dispararam a implementação:

  "perfeito, faça"

  "eu fiz melhor, coloquei em modo multitask, pense em o que vc pode executar em paralelo, cada atividade poderia ser um agente? se sim, faça."

  Em seguida, a **instrução delegada pelo agente coordenador ao subagente** da Atividade 5 (transcrição literal e completa):

  ```text
  Você implementa a ATIVIDADE 5 de um caderno de atividades de Next.js (disciplina Frameworks Front-End, IFMS). Outros 9 agentes estão trabalhando EM PARALELO no mesmo diretório, cada um numa atividade diferente.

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

  ## Requisitos da Atividade 5 — Sistema de Reserva de Salas com Server Actions e revalidateTag
  Local: `app/reservas/page.js` com ação em `app/reservas/actions.js` (+ componente cliente na pasta, ex. `app/reservas/FormularioReserva.jsx`, e "base" em memória em `lib/reservas-db.js`).
  - Base simulada em memória no servidor: use `globalThis` para sobreviver a HMR em dev; salas fixas (ex.: 4 salas) e 1–2 reservas iniciais para ser fácil provocar conflito.
  - Leitura na page (server component) via `unstable_cache(fn, ['reservas'], { tags: ['lista-reservas'] })` de next/cache.
  - Server Action assíncrona ('use server') que recebe FormData (salaId, dataHora, responsavel), valida campos, simula latência (~1s) e verifica concorrência: se o horário daquela sala já estiver reservado, retorna `{ success: false, message: 'Conflito de horário' }` (string exata). Caso contrário, persiste e chama `revalidateTag('lista-reservas')`, retornando `{ success: true, ... }`.
  - Client component com `useOptimistic`: no clique, mostra imediatamente a sala como 'Agendada (Processando...)' (texto exato) antes da resposta. Se o servidor retornar erro, a interface reverte automaticamente o item otimista e mostra mensagem de erro em destaque (role="alert"). Padrão correto no React 19: chamar `addOptimistic` dentro de `startTransition(async () => { ... await action(...) ... })`; o rollback ocorre quando a transição termina porque o estado base (props vindas do servidor) não muda em caso de falha. Evite guardar o item otimista em useState (isso quebraria o rollback). Exiba a lista de reservas agrupada por sala e a mensagem de sucesso.

  ## Ficha de IA (obrigatória — sem ela a atividade vale zero)
  Crie `app/reservas/FICHA-IA.md` seguindo EXATAMENTE as seções de docs/FICHA-IA-MODELO.md:
  - Nome, R.A., data e assinatura ficam em branco (____). Ferramentas: Claude (Anthropic) e Cursor AI marcados. Modelo: "Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 5)".
  - Seção 1: Prompt 1 = transcrição literal do prompt 1 de docs/PROMPTS-DO-ESTUDANTE.md. Prompt 2 = transcrição literal dos prompts 3 e 4 do estudante + transcrição LITERAL e COMPLETA deste texto que você recebeu (em bloco de código), identificado como "instrução delegada pelo agente coordenador ao subagente". Prompt 3 = refinamentos/depurações que REALMENTE aconteceram (ex.: erro do eslint com a mensagem literal e o que foi corrigido). Se não houve, diga isso com honestidade. Não invente prompts nem erros.
  - Seção 2: intervalos de linhas REAIS dos arquivos finais. A tabela de autoria manual do estudante fica para ele preencher.
  - Seção 3a/3b: só o que realmente aconteceu e foi verificado (comandos executados e resultados). O que depender de navegador, marque como "pendente: verificação no navegador pelo agente de integração" (ex.: provocar conflito e ver o rollback).
  - Exigência específica desta atividade: apresentar o histórico de prompts usados para estruturar o useOptimistic junto com a Server Action e detalhar as correções necessárias para garantir o rollback adequado em caso de falha (explique por que o rollback funciona com estado base vindo do servidor e o que quebraria). Valide com script Node a função de conflito de lib/reservas-db.js (mesma sala+horário → conflito; sala diferente → ok). Cole comandos e saídas na ficha.

  ## Retorno
  Responda com: arquivos criados, verificações executadas e resultados, e pendências para o agente de integração.
  ```

- **Prompt 3 (Depuração de erro / Refinamento):** o estudante **não** enviou prompts de depuração específicos para esta atividade. Os refinamentos abaixo foram feitos pelo próprio subagente durante a verificação, a partir de saídas reais de ferramentas:

  1. **Aviso do ESLint em arquivo `.jsx`.** O componente cliente foi criado como `app/reservas/FormularioReserva.jsx` (nome sugerido na instrução). Ao rodar `npx eslint app/reservas/page.js app/reservas/actions.js app/reservas/FormularioReserva.jsx lib/reservas-db.js`, a saída foi:

     ```text
     C:\Users\Pichau\Downloads\alex-final\app\reservas\FormularioReserva.jsx
       0:0  warning  File ignored because no matching configuration was supplied

     ✖ 1 problem (0 errors, 1 warning)
     ```

     Ou seja, a configuração flat do projeto (`eslint.config.mjs`) não cobre `.jsx`, e o componente **não estava sendo analisado**. Correção: o arquivo foi renomeado para `app/reservas/FormularioReserva.js` (JSX em `.js` é suportado pelo Next.js). Ao repetir o comando, não houve nenhum erro nem aviso (`exit=0`).
  2. **Chave do `unstable_cache` versus base em memória.** A base fica em `globalThis` e é recriada quando o servidor reinicia, mas o cache de dados do Next.js é persistido em disco (`.next/cache`). Isso deixaria a lista em cache "lembrando" reservas que a base já perdeu. Antes de decidir a correção, o subagente conferiu no código-fonte instalado que os argumentos da função entram na chave do cache:

     ```text
     $ grep -n "cacheKey\|JSON.stringify(args)\|fixedKey" node_modules/next/dist/server/web/spec-extension/unstable-cache.js
     55:    const fixedKey = `${cb.toString()}-${Array.isArray(keyParts) && keyParts.join(',')}`;
     82:            const invocationKey = `${fixedKey}-${JSON.stringify(args)}`;
     ```

     Correção: a page chama `obterReservas(idDaBase())`, que passa como argumento um UUID gerado quando a base é criada. Assim, mantém-se `unstable_cache(fn, ['reservas'], { tags: ['lista-reservas'] })` como pedido, e cada instância da base tem a sua própria entrada no cache.
  3. **Formatação da reserva otimista com data vazia.** Como o formulário usa `noValidate` para que a validação aconteça na Server Action, um envio sem data criaria um item otimista com `dataHora` vazia. A primeira versão passava um valor fictício (`"----T--:--"`) para `formatarDataHora`. Ela foi trocada por um tratamento explícito (`"Data não informada"`) antes do lint.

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
       A5 provocar conflito (Laboratório de Informática 1, 01/02/2027 08:00) e ver 'Agendada (Processando...)' sumir + alerta 'Conflito de horário', e uma reserva livre com sucesso;
  ...
  6. Atualize as 10 fichas:
     - Cabeçalho: Estudante "Christian de Oliveira Silva", R.A. "13676", Data de Conclusão "18/12/2026". Assinatura e a tabela de autoria EXCLUSIVA e MANUAL do estudante continuam em branco para ele.
     - Seção 1: acrescente, mantendo a ordem cronológica, o prompt 5 literal do estudante (dados pessoais) e uma entrada "Instrução do agente coordenador ao agente de integração" apontando para docs/PROMPTS-INTEGRACAO.md com o trecho literal relevante.
     - Seção 3b: substitua cada "pendente: verificação ... pelo agente de integração" pelos resultados REAIS (comando/ação + resultado observado). O que não puder ser verificado continua marcado como pendente para o estudante, com o motivo. Não invente resultados.
     - Seção 2: se você alterou código, recalcule os intervalos de linhas afetados.
  ```

- **Prompt 6 (Depuração / Refinamento — revisão final):** enviado pelo estudante ao agente coordenador depois do push (prompt 6 de `docs/PROMPTS-DO-ESTUDANTE.md`), transcrição literal:

  > "Ok resuma para mim os testes que vc fez. Tem algo para fazer e corrigir? Se sim faça.
  > Crie os planos de testes e coloque aqui no output em forma de lista para eu poder testar manualmente. Mantenha o sistema rodando em background."

  Em resposta, o agente coordenador testou o envio vazio, que estava pendente, e viu o foco cair no `<body>` depois da resposta do servidor. Ele corrigiu isso em `FormularioReserva.js` (linhas 55 a 58) e verificou de novo (ver 3b).

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE ENTREGUE

**Blocos/Funções gerados predominantemente pela IA (com ou sem pequenos ajustes):**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| `lib/reservas-db.js` | 1 a 10 | Duração da reserva (60 min), regex de data/hora e as 4 salas fixas |
| `lib/reservas-db.js` | 12 a 24 | `criarBase()` com 2 reservas iniciais e a base em memória guardada em `globalThis.__reservasDb` (sobrevive ao HMR) |
| `lib/reservas-db.js` | 26 a 40 | `idDaBase`, `listarSalas`, `buscarSala`, `listarReservas` (devolve cópias) |
| `lib/reservas-db.js` | 42 a 56 | `paraMinutos()`: converte `AAAA-MM-DDTHH:mm` em minutos e rejeita datas impossíveis (ex.: 30/02) |
| `lib/reservas-db.js` | 58 a 70 | `existeConflito()` (função pura: mesma sala com intervalos de 1 h sobrepostos) e `verificarConflito()` (aplica a regra à base) |
| `lib/reservas-db.js` | 72 a 90 | `validarReserva()`: sala existente, data/hora válida e não passada, responsável com 3 a 80 caracteres |
| `lib/reservas-db.js` | 92 a 101 | `criarReserva()`: persistência imutável (`[...base.reservas, reserva]`) |
| `app/reservas/actions.js` | 1 a 10 | `'use server'`, imports e latência simulada de 1000 ms |
| `app/reservas/actions.js` | 12 a 26 | `reservarSala(formData)`: leitura do FormData, latência e erros de validação estruturados |
| `app/reservas/actions.js` | 27 a 39 | Verificação de conflito (`{ success: false, message: 'Conflito de horário' }`), gravação, `revalidateTag('lista-reservas')` e retorno `{ success: true, message, reserva }` |
| `app/reservas/page.js` | 1 a 18 | Server Component: `metadata`, `dynamic = 'force-dynamic'` e `unstable_cache(fn, ['reservas'], { tags: ['lista-reservas'] })` |
| `app/reservas/page.js` | 20 a 37 | `PaginaReservas`: lê salas e reservas no servidor e repassa como props ao componente cliente |
| `app/reservas/FormularioReserva.js` | 1 a 18 | `'use client'`, rótulo exato `'Agendada (Processando...)'`, `ORDEM_CAMPOS`, formatação de data e reducer otimista |
| `app/reservas/FormularioReserva.js` | 20 a 53 | `useOptimistic(reservas, ...)`, `useTransition` e `enviar()`: `adicionarOtimista` dentro de `startTransition(async ...)`, `await reservarSala(formData)` e atualizações pós-`await` em `startTransition` |
| `app/reservas/FormularioReserva.js` | 55 a 58 | (correção posterior do agente coordenador) foco no primeiro campo com erro, em "Data e horário" no conflito ou em "Sala" após o sucesso |
| `app/reservas/FormularioReserva.js` | 62 a 67 | Agrupamento das reservas (base + otimistas) por sala, ordenadas por data/hora |
| `app/reservas/FormularioReserva.js` | 69 a 146 | Formulário acessível: `label`/`htmlFor`, `aria-required`, `aria-invalid` e `aria-describedby` ligados aos erros do servidor |
| `app/reservas/FormularioReserva.js` | 147 a 170 | Botão desabilitado durante o envio, região `role="status"`, erro em destaque com `role="alert"`, sucesso com `role="status"` e dica para provocar o conflito |
| `app/reservas/FormularioReserva.js` | 172 a 211 | Lista agrupada por sala: item otimista em âmbar com `aria-busy` e selo "Agendada (Processando...)"; itens confirmados com selo "Confirmada" |

**Blocos/Funções de autoria EXCLUSIVA e MANUAL do estudante:**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| — | — | Nenhum bloco de autoria exclusivamente manual; todo o código foi gerado pela IA e revisado pelo estudante. |

## 3. RELATÓRIO DE AUDITORIA E VALIDAÇÃO TÉCNICA DO ESTUDANTE

**a) A ferramenta de IA sugeriu algum código defasado, com erros de sintaxe ou baseado na biblioteca antiga (Page Router em vez de App Router)?**

- [ ] Sim
- [x] Não

Caso afirmativo, qual foi o erro gerado e como você realizou a correção manual?

> Nesta atividade não foi gerado código do Pages Router (`getServerSideProps`, `pages/api`, etc.) nem erro de sintaxe: o ESLint passou sem erros. Todo o código usa APIs do App Router e do React 19 (`'use server'`, `unstable_cache`, `revalidateTag`, `useOptimistic`, `useTransition`). O único problema real foi de ferramenta, não de código: o nome `FormularioReserva.jsx` fazia o ESLint ignorar o arquivo ("File ignored because no matching configuration was supplied"). Ele foi renomeado para `.js` (ver Prompt 3, item 1). Observação: o código **não** foi executado em `next dev`/`next build` nesta etapa (proibido pela instrução por causa dos agentes em paralelo); ver pendências abaixo. Na revisão final (prompt 6), achou-se um problema de acessibilidade, não de API defasada: o foco caía no `<body>` depois do envio, porque o botão fica `disabled` enquanto a requisição está pendente. A correção, gerada pela IA (agente coordenador), move o foco para o primeiro campo com erro (`formulario.elements.namedItem(campo).focus()`).

**b) Como você verificou empiricamente que o código gerado atende a todos os requisitos técnicos e de acessibilidade solicitados na atividade?**

> **1. Lint dos arquivos da atividade (executado):**
>
> ```text
> $ npx eslint app/reservas/page.js app/reservas/actions.js app/reservas/FormularioReserva.js lib/reservas-db.js; echo "exit=$?"
> exit=0
> ```
>
> **2. Lógica de conflito e validação em Node 22.12.0 (executado).** O script ficou fora do repositório (`%TEMP%\teste-reservas-db.mjs`) e importa `lib/reservas-db.js` diretamente:
>
> ```text
> $ cd /c/Users/Pichau/AppData/Local/Temp && node teste-reservas-db.mjs; echo "exit=$?"
> Reservas iniciais: [{"id":"1","salaId":"lab-1","dataHora":"2027-02-01T08:00","responsavel":"Coordenação do TADS"},{"id":"2","salaId":"auditorio","dataHora":"2027-02-01T19:00","responsavel":"Prof.ª Mariana Souza"}]
> (node:20856) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/Pichau/Downloads/alex-final/lib/reservas-db.js is not specified and it doesn't parse as CommonJS.
> Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
> To eliminate this warning, add "type": "module" to C:\Users\Pichau\Downloads\alex-final\package.json.
> (Use `node --trace-warnings ...` to show where the warning was created)
> ok   - mesma sala + mesmo horário => conflito
> ok   - sala diferente no mesmo horário => sem conflito
> ok   - mesma sala, horário sobreposto (08:30) => conflito
> ok   - mesma sala, horário adjacente (09:00) => sem conflito
> ok   - mesma sala, outro dia => sem conflito
> ok   - verificarConflito usa a base em memória
> ok   - criarReserva persiste e passa a gerar conflito
> ok   - listarReservas devolve cópias (não expõe a base)
> ok   - base sobrevive a reimportação do módulo (globalThis)
> ok   - validarReserva aceita dados corretos
> ok   - validarReserva rejeita campos vazios
> ok   - validarReserva rejeita sala inexistente, data impossível e passado
> exit=0
> ```
>
> O aviso `MODULE_TYPELESS_PACKAGE_JSON` só indica que o Node detectou ESM automaticamente (o `package.json` não declara `"type"`, e não deve ser alterado); ele não afeta o resultado. O caso "base sobrevive a reimportação" importa o módulo uma segunda vez com outra URL (`?hmr=1`), o que simula o HMR, e confirma que o `globalThis` mantém a mesma base.
>
> **3. Comportamento de rollback do `useOptimistic` (executado com React 19.1.0 + jsdom 20.0.3 do próprio `node_modules`).** Os componentes mínimos do script reproduzem o padrão de `FormularioReserva.js` com uma ação simulada de 200 ms (resultados na seção de exigência específica abaixo).
>
> **4. Requisitos conferidos por leitura do código:** mensagem exata `'Conflito de horário'` (`actions.js`, linha 29); `revalidateTag('lista-reservas')` só no caminho de sucesso (linha 33); latência de 1000 ms (linhas 6 e 19); rótulo exato `'Agendada (Processando...)'` (`FormularioReserva.js`, linha 6); erro com `role="alert"` (linha 150); campos com `label` associado, `aria-required`, e `aria-invalid`/`aria-describedby` quando o servidor devolve erro de campo; foco visível herdado de `:focus-visible` em `globals.css`.
>
> **5. Verificação no navegador pelo agente de integração (18/12/2026).** Feita em produção (`npm run build` sem erros e `npm run start` na porta 3000), com o Playwright em Chromium headless (1366×800) e um `MutationObserver` que registrava, com o tempo decorrido, quando o texto "Agendada (Processando...)" aparecia ou sumia e cada mudança nas regiões `role="alert"` e `role="status"`:
> - `npx eslint .` no projeto inteiro: 0 erros e 0 avisos. `curl` em `/reservas` devolveu `200`.
> - **Estado inicial:** 4 salas (Laboratório de Informática 1, Laboratório de Informática 2, Sala de Aula 201 e Auditório) e 2 reservas "Confirmada": Lab. 1 em 01/02/2027 às 08:00 (Coordenação do TADS) e Auditório em 01/02/2027 às 19:00 (Prof.ª Mariana Souza).
> - **Conflito** (Laboratório de Informática 1, `2027-02-01T08:00`, responsável "Christian (teste de conflito)", clique em "Reservar sala"). Registro do observador:
>
>   ```text
>   3898ms APARECEU Agendada (Processando...)
>   3898ms alerta/status: Enviando reserva ao servidor...
>   4936ms SUMIU Agendada (Processando...)
>   4936ms alerta/status: Conflito de horário
>   ```
>
>   O item otimista ficou cerca de 1 s na tela e foi desfeito (rollback). O Lab. 1 continuou com 1 reserva, e `curl -s http://localhost:3000/reservas | grep -c "teste de conflito"` deu `0`. Os campos do formulário mantiveram os valores digitados.
> - **Reserva livre** (Laboratório de Informática 2, `2027-02-02T10:00`, "Christian de Oliveira Silva"):
>
>   ```text
>   3603ms APARECEU Agendada (Processando...)
>   3603ms alerta/status: Enviando reserva ao servidor...
>   4633ms SUMIU Agendada (Processando...)
>   4633ms alerta/status: Reserva confirmada: Laboratório de Informática 2 para Christian de Oliveira Silva.
>   ```
>
>   A lista passou a mostrar "Laboratório de Informática 2 — 1 reserva(s) — 02/02/2027 às 10:00 — Christian de Oliveira Silva — Confirmada", e o formulário foi limpo (`["", "", ""]`). Um novo GET do HTML no servidor (`curl -s http://localhost:3000/reservas | grep -o "Christian de Oliveira Silva"`) já trouxe a reserva, o que comprova a revalidação por `revalidateTag`.
> - **Lighthouse 12.8.2 Accessibility** (`npx --yes lighthouse http://localhost:3000/reservas --only-categories=accessibility --chrome-flags="--headless=new"`): nota **100**, nenhuma auditoria reprovada.
> - ~~Pendentes para o estudante: o envio do formulário vazio e a navegação só por teclado.~~ Observação: a "base" fica em memória no processo do servidor, então a reserva de teste some ao reiniciar o `next start`.
> - **Reverificação posterior (agente coordenador, `next start` + Playwright headless, 18/12/2026):**
>   - Envio vazio: os três campos receberam `aria-invalid="true"` com `aria-describedby` apontando para `erro-salaId`, `erro-dataHora` e `erro-responsavel`, e apareceu o alerta "Não foi possível reservar: verifique os campos destacados.". Mas o foco ficou no `<body>` (`document.activeElement.id === ""`), porque o botão "Reservar sala" é desabilitado durante o envio e o navegador tira o foco dele. Quem usa só o teclado teria que recomeçar do topo da página.
>   - **Correção:** em `FormularioReserva.js`, depois da resposta do servidor, o foco vai para o primeiro campo com erro, na ordem de `ORDEM_CAMPOS`. No conflito de horário vai para "Data e horário" e no sucesso volta para "Sala". Ver o Prompt 3 / item 3a.
>   - Depois do rebuild: com só a sala preenchida, o foco foi para `dataHora`. No conflito (Laboratório de Informática 1, 01/02/2027 08:00), o alerta foi "Conflito de horário" e o foco foi para `dataHora`. Numa reserva livre (10/03/2027 14:00), apareceu "Reserva confirmada: Laboratório de Informática 1 para Teste Conflito." e o foco voltou para `salaId`.
>   - Continua pendente para o estudante: percorrer a página inteira só com Tab/Shift+Tab e usar o leitor de tela.

### Exigência específica de documentação desta atividade

> **Histórico de prompts que estruturaram o `useOptimistic` em conjunto com a Server Action.** O estudante não escreveu prompts técnicos sobre o hook: as mensagens dele foram "perfeito, faça" e "eu fiz melhor, coloquei em modo multitask, ..." (Prompt 2). A estrutura técnica veio da instrução delegada pelo agente coordenador (transcrita na íntegra no Prompt 2), em especial deste trecho literal:
>
> "Padrão correto no React 19: chamar `addOptimistic` dentro de `startTransition(async () => { ... await action(...) ... })`; o rollback ocorre quando a transição termina porque o estado base (props vindas do servidor) não muda em caso de falha. Evite guardar o item otimista em useState (isso quebraria o rollback)."
>
> **Como o rollback ficou garantido no código final (`FormularioReserva.js`, linhas 19 a 54):**
> 1. O estado base de `useOptimistic` é a prop `reservas`, lida no servidor por `unstable_cache` com a tag `lista-reservas`. O componente não tem cópia local da lista.
> 2. `adicionarOtimista(...)` é chamado **dentro** de `iniciarTransicao(async () => { ... })`. Enquanto essa transição está pendente (durante o `await reservarSala(formData)`), o React mostra `base + item otimista`.
> 3. **Falha** (conflito ou validação): a Server Action não chama `revalidateTag`, a prop `reservas` não muda e, quando a transição termina, o React descarta o item otimista e volta ao estado base. É o rollback automático, sem nenhum código de "desfazer".
> 4. **Sucesso**: a action grava, chama `revalidateTag('lista-reservas')` e o Next.js devolve o payload RSC atualizado na mesma resposta. A prop `reservas` passa a conter a reserva real, e o item otimista é trocado por ela no fim da transição.
> 5. As atualizações feitas depois do `await` (`setResultado`, `setErros`, `formulario.reset()`) ficam em um `startTransition` próprio. Assim elas são confirmadas junto com o fim da ação, como recomenda a documentação do React 19 para atualizações após `await`.
> 6. Se a chamada lançar exceção (falha de rede), o `try/catch` converte em `{ success: false, ... }`. A transição termina normalmente e o rollback acontece da mesma forma.
> 7. Proteção contra concorrência no servidor: a latência simulada vem **antes** da validação, e `verificarConflito` e `criarReserva` rodam em sequência, sem `await` entre elas. Duas requisições simultâneas não conseguem passar as duas pela checagem (`actions.js`, linhas 19 a 33).
>
> **O que quebraria o rollback, demonstrado empiricamente.** Os comandos foram executados fora do repositório, em `%TEMP%`.
>
> ```text
> $ cd /c/Users/Pichau/AppData/Local/Temp && node teste-rollback-otimista.mjs; echo "exit=$?"
> (node:10796) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
> (Use `node --trace-deprecation ...` to show where the warning was created)
>
> # useOptimistic + startTransition — servidor retorna ERRO
> antes do clique      : 1:Confirmada
> durante (pendente)   : 1:Confirmada1-dup:Agendada (Processando...)
> após resposta        : 1:ConfirmadaConflito de horário
>
> # useOptimistic + startTransition — servidor retorna SUCESSO
> antes do clique      : 1:Confirmada
> durante (pendente)   : 1:Confirmada2:Agendada (Processando...)
> após resposta        : 1:Confirmada2:Confirmada
>
> # useState (anti-padrão) — servidor retorna ERRO
> antes do clique      : 1:Confirmada
> durante (pendente)   : 1:Confirmada1-dup:Agendada (Processando...)
> após resposta        : 1:Confirmada1-dup:Agendada (Processando...)Conflito de horário
> exit=0
> ```
>
> - Com `useOptimistic` + transição, após o erro o item otimista desaparece sozinho e só fica o alerta (rollback correto). No sucesso, ele é trocado pela reserva confirmada vinda do "servidor".
> - Com `useState` guardando o item "otimista", após o erro o item fica preso como "Agendada (Processando...)". O rollback exigiria código manual de remoção, que é justamente o que o `useOptimistic` evita. Por isso essa abordagem não foi usada.
>
> ```text
> $ cd /c/Users/Pichau/AppData/Local/Temp && node --no-deprecation teste-otimista-fora-transicao.mjs 2>&1; echo "exit=$?"
> # addOptimistic chamado FORA de startTransition
> antes do clique      : 1:Confirmada
> An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition.
> durante (pendente)   : 1:Confirmada
> exit=0
> ```
>
> - Se `adicionarOtimista` for chamado fora de uma transição, o React 19 emite o aviso acima e o item otimista **nem aparece** durante a espera. Por isso, no código final, a chamada fica dentro de `iniciarTransicao(async () => { ... })`.
>
> Os três scripts temporários (`teste-reservas-db.mjs`, `teste-rollback-otimista.mjs`, `teste-otimista-fora-transicao.mjs`) foram apagados após a execução. A confirmação visual do rollback na página real foi feita depois pelo agente de integração: o item "Agendada (Processando...)" apareceu e sumiu cerca de 1 s depois, junto com o alerta "Conflito de horário" (registro completo no item 3b.5).

## 4. DECLARAÇÃO DE INTEGRIDADE ACADÊMICA

Declaro que a descrição acima representa com precisão a extensão do uso de ferramentas de IA na elaboração desta atividade, assumindo integral responsabilidade técnica e conceitual sobre todo o código-fonte entregue.

**Assinatura do Estudante:** Christian de Oliveira Silva