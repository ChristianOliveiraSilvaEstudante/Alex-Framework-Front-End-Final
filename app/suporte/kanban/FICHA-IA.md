# FICHA DE AUDITORIA E DECLARAÇÃO DE USO DE IA GENERATIVA

**Unidade Curricular:** Frameworks Front-End — IFMS Campus Três Lagoas
**Atividade Prática Correspondente:** Atividade nº [ 3 ] — Kanban de Atendimento com Máquina de Estados Finita e Context API
**Estudante:** Christian de Oliveira Silva
**R.A.:** 13676 **Data de Conclusão:** 18/12/2026

**Ferramenta(s) de IA Utilizada(s):**

- [ ] ChatGPT (OpenAI)
- [ ] GitHub Copilot
- [x] Claude (Anthropic)
- [ ] Gemini (Google)
- [x] Cursor AI
- [ ] Outra: _______________________

**Versão/Modelo Específico do Sistema:** Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 3)

## 1. HISTÓRICO CRONOLÓGICO DE PROMPTS UTILIZADOS

(Transcrição literal de todos os comandos, instruções de sistema e réplicas fornecidos à ferramenta)

- **Prompt 1 (Contextualização inicial):** (enviado pelo estudante ao agente coordenador, com o PDF `lista-atividades-praticas-frameworks-frontend.pdf` anexado — na época esse PDF estava na raiz do projeto; depois foi movido para `docs/enunciado.pdf`)

  "@lista-atividades-praticas-frameworks-frontend.pdf  leia a atividade, entenda o que é pra ser feita e faça um planejamento pensando no modelo de respostas de IA q o professor pediu, enquanto isso eu vou criando o repo e passar para vc inserir no rmeote do git local"

- **Prompt 2 (Geração de lógica de código):** mensagens 3 e 4 do estudante ao agente coordenador, seguidas da instrução que o coordenador repassou a este subagente.

  Mensagem 3 do estudante: "perfeito, faça"

  Mensagem 4 do estudante: "eu fiz melhor, coloquei em modo multitask, pense em o que vc pode executar em paralelo, cada atividade poderia ser um agente? se sim, faça."

  **Instrução delegada pelo agente coordenador ao subagente da Atividade 3** (transcrição literal e completa):

  ````text
  Você implementa a ATIVIDADE 3 de um caderno de atividades de Next.js (disciplina Frameworks Front-End, IFMS). Outros 9 agentes estão trabalhando EM PARALELO no mesmo diretório, cada um numa atividade diferente.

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

  ## Requisitos da Atividade 3 — Kanban de Atendimento com Máquina de Estados Finita e Context API
  Local: `app/suporte/kanban/page.js` com Provedor em `app/suporte/context/ChamadosContext.js` (outros componentes podem ficar em `app/suporte/kanban/`).
  - useReducer estrito: estado central com chamados em 4 estágios: ABERTO, TRIAGEM, EM_ATENDIMENTO, CONCLUIDO. O reducer implementa uma máquina de estados finitos com tabela de transições permitidas e proíbe transições inválidas (ex.: não pode ir de ABERTO direto para EM_ATENDIMENTO sem TRIAGEM; CONCLUIDO exige o campo 'solucao' preenchido). Defina transições razoáveis (ex.: ABERTO→TRIAGEM; TRIAGEM→EM_ATENDIMENTO ou →ABERTO; EM_ATENDIMENTO→CONCLUIDO com solução ou →TRIAGEM). Reducer puro e imutável (sem push/splice/mutação direta), exportado para teste. Ações também para criar chamado.
  - Context API: `ChamadosProvider` encapsula estado e dispatch. Exportar hook `useChamados()` que dispara erro explícito se usado fora do Provider.
  - Interface: 4 colunas visuais; subcomponentes de cartão despacham as ações de movimentação (botões só para destinos válidos, mais campo de solução ao concluir). Painel inferior expansível (<details> ou botão aria-expanded) com o log cronológico de TODAS as transições disparadas na sessão (incluindo tentativas rejeitadas com motivo), com data/hora. Form para abrir novo chamado. Dados iniciais de exemplo. A page.js pode ser server component que envolve o conteúdo client no Provider.

  ## Ficha de IA (obrigatória — sem ela a atividade vale zero)
  Crie `app/suporte/kanban/FICHA-IA.md` seguindo EXATAMENTE as seções de docs/FICHA-IA-MODELO.md:
  - Nome, R.A., data e assinatura ficam em branco (____). Ferramentas: Claude (Anthropic) e Cursor AI marcados. Modelo: "Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 3)".
  - Seção 1: Prompt 1 = transcrição literal do prompt 1 de docs/PROMPTS-DO-ESTUDANTE.md. Prompt 2 = transcrição literal dos prompts 3 e 4 do estudante + transcrição LITERAL e COMPLETA deste texto que você recebeu (em bloco de código), identificado como "instrução delegada pelo agente coordenador ao subagente". Prompt 3 = refinamentos/depurações que REALMENTE aconteceram (ex.: erro do eslint com a mensagem literal e o que foi corrigido). Se não houve, diga isso com honestidade. Não invente prompts nem erros.
  - Seção 2: intervalos de linhas REAIS dos arquivos finais. A tabela de autoria manual do estudante fica para ele preencher.
  - Seção 3a/3b: só o que realmente aconteceu e foi verificado (comandos executados e resultados). O que depender de navegador, marque como "pendente: verificação no navegador pelo agente de integração".
  - Exigência específica desta atividade: registrar os prompts usados para elaborar as regras de transição no reducer e relatar se a IA cometeu erros comuns (mutação direta do array do estado, esquecer de propagar o estado anterior com spread). Audite de verdade: rode `rg -n "splice|\.push\(|state\.[a-zA-Z]+\s*=" app/suporte` e um script Node que importe o reducer e prove: transição inválida mantém o estado (mesma referência ou conteúdo igual + log de rejeição), CONCLUIDO sem solução é rejeitado, transição válida retorna novo objeto sem alterar o anterior. Cole comandos e saídas na ficha.

  ## Retorno
  Responda com: arquivos criados, verificações executadas e resultados, e pendências para o agente de integração.
  ````

- **Prompt 3 (Depuração de erro / Refinamento):** o estudante não enviou nenhum prompt de refinamento para esta atividade. Os únicos ajustes aconteceram dentro do próprio subagente, sem intervenção humana:
  1. A instrução apontava o enunciado em `docs/enunciado.pdf`, mas a leitura retornou `Error: File not found`. O subagente leu então o PDF que está na raiz do projeto (`lista-atividades-praticas-frameworks-frontend.pdf`), na seção "Atividade 3". (Nota do agente de integração: o enunciado foi depois movido para `docs/enunciado.pdf`, que é o caminho atual no repositório.)
  2. O `npx eslint app/suporte` passou sem erros nem avisos já na primeira execução, então nenhum código precisou ser corrigido por causa do lint.
  3. O primeiro teste de interface (Jest, arquivo temporário fora do repositório) falhou com `ReferenceError: MessageChannel is not defined`. O problema estava no próprio teste, que usava `renderToString` de `react-dom/server` no ambiente jsdom. O teste passou a usar `render()` do Testing Library, sem nenhuma mudança no código entregue.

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
     - Lighthouse de acessibilidade: tente `npx --yes lighthouse <url> --only-categories=accessibility --chrome-flags="--headless=new" --output=json --output-path=<tmp fora do repo> --quiet` para /matricula (e idealmente as demais). NÃO adicione lighthouse ao package.json. Se não for possível (sem Chrome etc.), registre honestamente que fica para o estudante.
  ...
     - Navegador: use as ferramentas MCP de navegador disponíveis (descubra com GetDynamicTools, ex. namespace `cursor-ide-browser` ou `user-playwright-mcp-server`). Para cada atividade, faça o roteiro que está marcado como "pendente" na ficha. Pontos obrigatórios:
       A3 mover cartão, conclusão sem solução rejeitada, log;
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

  Para esta atividade, o agente coordenador implementou o arrastar e soltar com a API nativa de Drag and Drop do HTML5, sem biblioteca. A alça `⠿` fica no cabeçalho do cartão, e as colunas recebem `onDragOver`/`onDrop`. **Soltar não altera o estado diretamente:** só despacha `moverChamado`, e quem decide é o mesmo reducer da máquina de estados. Por isso soltar numa coluna proibida é rejeitado e registrado no log, e soltar em Concluído sem solução também é rejeitado: o cartão mostra o erro e o foco vai para o campo "Solução aplicada". Os botões continuam disponíveis como alternativa por teclado, já que o Drag and Drop do HTML5 não funciona com teclado nem com toque.

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE ENTREGUE

**Blocos/Funções gerados predominantemente pela IA (com ou sem pequenos ajustes):**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| `app/suporte/context/chamadosReducer.js` | 1 a 20 | Constantes: `ESTAGIOS`, `ROTULOS_ESTAGIO`, tabela `TRANSICOES` (linhas 10 a 15), `PRIORIDADES` e tipos de ação |
| `app/suporte/context/chamadosReducer.js` | 22 a 24 | `transicaoPermitida(origem, destino)`, que consulta a tabela da máquina de estados |
| `app/suporte/context/chamadosReducer.js` | 26 a 38 | Criadores de ação `criarChamado` e `moverChamado`; a data/hora é gerada aqui para que o reducer continue puro |
| `app/suporte/context/chamadosReducer.js` | 40 a 93 | `criarEstadoInicial()` com 5 chamados de exemplo distribuídos nos 4 estágios |
| `app/suporte/context/chamadosReducer.js` | 95 a 105 | `registrar` / `rejeitar`: acrescentam uma entrada ao log com spread (`[...estado.log, entrada]`) |
| `app/suporte/context/chamadosReducer.js` | 107 a 139 | `reduzirCriacao`: valida título e prioridade e cria o chamado em ABERTO com `[...estado.chamados, novo]` |
| `app/suporte/context/chamadosReducer.js` | 141 a 182 | `reduzirMovimentacao`: guardas (chamado inexistente, estágio desconhecido, transição fora da tabela, CONCLUIDO sem `solucao`) e atualização imutável com `map` + spread |
| `app/suporte/context/chamadosReducer.js` | 184 a 193 | `chamadosReducer` (exportado): `switch` por tipo e erro explícito para ação desconhecida |
| `app/suporte/context/ChamadosContext.js` | 1 a 21 | `"use client"`, `createContext(null)`, `ChamadosProvider` com `useReducer` + `useMemo` (8 a 13) e hook `useChamados()` com erro explícito fora do Provider (15 a 21) |
| `app/suporte/kanban/page.js` | 1 a 37 | Server Component: `metadata`, título, tabela de transições gerada a partir de `TRANSICOES` (18 a 29) e `<ChamadosProvider>` envolvendo o quadro (32 a 34) |
| `app/suporte/kanban/QuadroKanban.js` | 1 a 128 | Quadro client: mensagem da última transição em `role="status"` (18 a 24 e 58 a 64). Arrastar e soltar (prompt 7): `estiloAlvo` marca colunas permitidas/proibidas (26 a 32), `soltar()` despacha `moverChamado` pelo reducer e pede a solução ao soltar em Concluído sem texto (41 a 53), instrução (66 a 70), colunas `<section>` com `onDragOver`/`onDragLeave`/`onDrop` (77 a 120) e painéis inferiores (124 a 125) |
| `app/suporte/kanban/CartaoChamado.js` | 1 a 150 | Cartão: rótulos dos botões (16 a 20). Arrastar e soltar (prompt 7): props de arraste (22 a 28), efeito que mostra o erro e foca o campo de solução após soltar em Concluído sem solução (43 a 47), `iniciarArraste()` com `dataTransfer` e `setDragImage` (55 a 60), alça arrastável no `<header draggable>` (68 a 96). `mover()` pelos botões (49 a 53), campo de solução com `aria-invalid` (106 a 130), botões só para destinos válidos (132 a 147) |
| `app/suporte/kanban/FormNovoChamado.js` | 1 a 94 | Formulário de novo chamado; `enviar()` despacha `criarChamado` e foca o título quando ele está vazio (16 a 28) |
| `app/suporte/kanban/LogTransicoes.js` | 1 a 75 | Painel `<details>` (19) com tabela cronológica (29 a 70): data/hora, ação, chamado, origem → destino, resultado e motivo |
| `app/suporte/kanban/TesteTransicao.js` | 1 a 69 | Painel `<details>` para disparar qualquer transição, inclusive inválidas, e ver a rejeição no log |
| `app/suporte/kanban/formatacao.js` | 1 a 11 | `formatarDataHora` (pt-BR, fuso `America/Campo_Grande` fixo para evitar divergência entre servidor e cliente) e `ROTULOS_PRIORIDADE` |

**Blocos/Funções de autoria EXCLUSIVA e MANUAL do estudante:**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| — | — | Nenhum bloco de autoria exclusivamente manual; todo o código foi gerado pela IA e revisado pelo estudante. |

## 3. RELATÓRIO DE AUDITORIA E VALIDAÇÃO TÉCNICA DO ESTUDANTE

**a) A ferramenta de IA sugeriu algum código defasado, com erros de sintaxe ou baseado na biblioteca antiga (Page Router em vez de App Router)?**

- [ ] Sim
- [x] Não

Caso afirmativo, qual foi o erro gerado e como você realizou a correção manual?

> O código entregue usa só o App Router (`app/suporte/kanban/page.js` como Server Component e `"use client"` apenas nos componentes com estado). Nada de `pages/`, `getServerSideProps` ou `next/router`. O `npx eslint app/suporte` (config `next/core-web-vitals`) terminou com código de saída 0 e nenhuma mensagem. O único erro durante o trabalho foi no teste temporário de verificação (`ReferenceError: MessageChannel is not defined`, descrito no Prompt 3), não no código entregue.

**b) Como você verificou empiricamente que o código gerado atende a todos os requisitos técnicos e de acessibilidade solicitados na atividade?**

> Verificações executadas pelo subagente (comandos e resultados reais):
>
> 1. **Lint:** `npx eslint app/suporte` → saída vazia, `exit=0`.
> 2. **Auditoria de mutação por busca textual:** comandos e saídas na seção abaixo. Nenhuma ocorrência encontrada.
> 3. **Script Node do reducer** (`auditoria-kanban.mjs`, no diretório temporário do sistema, fora do repositório): 8 verificações passaram. Saída completa na seção abaixo.
> 4. **Testes de interface em jsdom** (Jest + React Testing Library já instalados no projeto, arquivo temporário fora do repositório, sem alterar configurações):
>
>    ```
>    $ npx jest --roots "C:/Users/Pichau/AppData/Local/Temp/kanban-teste" --modulePaths "C:/Users/Pichau/Downloads/alex-final/node_modules" --cacheDirectory "C:/Users/Pichau/AppData/Local/Temp/kanban-jest-cache" --verbose
>    PASS ../../AppData/Local/Temp/kanban-teste/kanban.test.jsx
>      √ useChamados fora do Provider dispara erro explícito (37 ms)
>      √ renderiza 4 colunas com os dados iniciais (172 ms)
>      √ cartão em ABERTO só oferece Triagem; mover registra no log (216 ms)
>      √ concluir sem solução é rejeitado, marca aria-invalid e vai para o log (648 ms)
>      √ painel de teste: ABERTO -> Em atendimento é rejeitado com motivo (394 ms)
>      √ form: título vazio é rejeitado; título válido cria chamado em Aberto (506 ms)
>
>    Test Suites: 1 passed, 1 total
>    Tests:       6 passed, 6 total
>    ```
>
>    Os testes usam seletores acessíveis (`getByRole("region")` para as 4 colunas, `getByRole("article", { name })` para os cartões, `getByRole("status")`, `getByLabelText`). Isso confirma que colunas e cartões têm nome acessível, que os campos têm `<label>` associado e que a última transição é anunciada numa região `role="status"`/`aria-live="polite"`.
> 5. **Acessibilidade no código:** botões nativos com texto descritivo ("Mover para Triagem", "Devolver para Aberto", "Concluir chamado"); campos inválidos recebem `aria-invalid="true"` e `aria-describedby` apontando para a mensagem de erro; o formulário devolve o foco ao título quando ele está vazio; painéis expansíveis com `<details>/<summary>` nativos; tabela do log com `<caption>` e `<th scope="col">`.
>
> 6. **Verificação no navegador pelo agente de integração (18/12/2026).** Feita em produção (`npm run build` sem erros e `npm run start` na porta 3000), com o Playwright em Chromium headless (1366×800), usando cliques reais:
>
>    - `npx eslint .` no projeto inteiro: 0 erros e 0 avisos. `curl` em `/suporte/kanban` devolveu `200`.
>    - **Quatro colunas:** Aberto (2), Triagem (1), Em atendimento (1) e Concluído (1), cada uma com seu contador "N chamado(s)".
>    - **Mover cartão:** "Mover para Triagem" no chamado #1 deixou Aberto com 1 e Triagem com 2 (#1 e #3). O log registrou "Movimentação ; #1 Impressora do laboratório 3 sem conexão ; Aberto → Triagem ; Aceita".
>    - **Conclusão sem solução rejeitada:** "Concluir chamado" no #4 com a solução vazia manteve o cartão em "Em atendimento". O alerta foi "Transição rejeitada — Chamado #4: Para concluir, o campo 'solucao' deve estar preenchido.", o campo de solução recebeu `aria-invalid="true"`, e o log mostrou a linha "Em atendimento → Concluído ; Rejeitada ; Para concluir, o campo 'solucao' deve estar preenchido.".
>    - **Conclusão com solução:** com "Roteador do bloco B reiniciado e firmware atualizado." preenchido, o #4 foi para Concluído, com o anúncio "Chamado #4 movido de Em atendimento para Concluído." e a linha de log "Aceita ; Solução: Roteador do bloco B reiniciado e firmware atualizado.".
>    - **Transição proibida pelo painel de teste:** o painel "Testar a máquina de estados com qualquer destino" fica num `<details>` e precisou ser aberto antes. #2 (Aberto) → Em atendimento foi rejeitada com "Transição ABERTO → EM_ATENDIMENTO não permitida. Destinos válidos a partir de ABERTO: TRIAGEM.". O resumo do histórico ficou "Histórico de transições da sessão (4 registradas, 2 rejeitadas)", com data e hora em cada linha.
>    - **Console:** nenhum erro (`playwright_console_logs` com filtro `error` voltou vazio). Também não houve aviso de hidratação.
>    - **Lighthouse 12.8.2 Accessibility** (`npx --yes lighthouse http://localhost:3000/suporte/kanban --only-categories=accessibility --chrome-flags="--headless=new"`): nota **100**, nenhuma auditoria reprovada.
>    - Pendentes para o estudante: um percurso completo só com Tab/Enter/Espaço (nesta verificação os botões foram acionados por clique, e o teclado foi testado com rigor apenas nas Atividades 1, 2, 4, 8 e 10), o leitor de tela e a extensão WAVE, que não roda pela linha de comando.

### Exigência específica de documentação desta atividade

> **Prompts usados para elaborar as regras de transição no reducer.** Não houve prompt separado do estudante sobre as transições. As regras vieram do trecho da instrução delegada (Prompt 2) que diz: *"O reducer implementa uma máquina de estados finitos com tabela de transições permitidas e proíbe transições inválidas (ex.: não pode ir de ABERTO direto para EM_ATENDIMENTO sem TRIAGEM; CONCLUIDO exige o campo 'solucao' preenchido). Defina transições razoáveis (ex.: ABERTO→TRIAGEM; TRIAGEM→EM_ATENDIMENTO ou →ABERTO; EM_ATENDIMENTO→CONCLUIDO com solução ou →TRIAGEM). Reducer puro e imutável (sem push/splice/mutação direta), exportado para teste."* Esse trecho reproduz o requisito do PDF da Atividade 3. A IA implementou exatamente essa tabela (`chamadosReducer.js`, linhas 10 a 15) e tratou CONCLUIDO como estágio final, sem saídas.
>
> **A IA cometeu erros comuns (mutação direta do array, esquecer de propagar o estado)?** Na auditoria abaixo, **não**: não há `push`/`splice` nem atribuição direta a campos do estado, e todo retorno do reducer parte de `{ ...estado, ... }`. Uma rejeição devolve um novo objeto de estado que reaproveita a mesma referência de `chamados` e acrescenta apenas a entrada no `log`. O reducer também não chama `new Date()`: a data/hora chega pelo `payload` (criadores de ação), o que mantém a função pura e determinística.
>
> **Auditoria 1 — busca textual por mutações** (código de saída 1 do `rg` = nenhuma ocorrência):
>
> ```
> $ rg -n "splice|\.push\(|state\.[a-zA-Z]+\s*=" app/suporte; echo "exit=$?"
> exit=1
> $ rg -n "estado\.[a-zA-Z]+\s*=[^=]|\.sort\(|\.reverse\(|\.pop\(|\.shift\(|\.unshift\(" app/suporte; echo "exit=$?"
> exit=1
> ```
>
> O segundo comando foi acrescentado porque o código usa o nome `estado` (e não `state`), e porque `sort`/`reverse`/`pop`/`shift`/`unshift` também alteram o array original.
>
> **Auditoria 2 — script Node que importa o reducer.** Todos os estados de entrada são congelados em profundidade com `Object.freeze`. Como módulos ESM rodam em modo estrito, qualquer tentativa de mutação lançaria `TypeError`. Controle negativo, provando que o congelamento detecta mutação:
>
> ```
> $ node -e "'use strict'; const a = Object.freeze([1]); try { a.push(2) } catch (e) { console.log('controle negativo:', e.constructor.name + ': ' + e.message) }"
> controle negativo: TypeError: Cannot add property 1, object is not extensible
> ```
>
> Saída do script (`cd /c/Users/Pichau/AppData/Local/Temp && node auditoria-kanban.mjs`):
>
> ```
> TRANSICOES = {"ABERTO":["TRIAGEM"],"TRIAGEM":["EM_ATENDIMENTO","ABERTO"],"EM_ATENDIMENTO":["CONCLUIDO","TRIAGEM"],"CONCLUIDO":[]}
>     log: {"seq":1,"acao":"MOVER_CHAMADO","dataHora":"2026-12-18T12:00:00.000Z","chamadoId":1,"titulo":"Impressora do laboratório 3 sem conexão","de":"ABERTO","para":"EM_ATENDIMENTO","resultado":"REJEITADA","motivo":"Transição ABERTO → EM_ATENDIMENTO não permitida. Destinos válidos a partir de ABERTO: TRIAGEM."}
> OK  1. ABERTO -> EM_ATENDIMENTO (pular TRIAGEM) é rejeitado e mantém os chamados
>     log: {"seq":2,"acao":"MOVER_CHAMADO","dataHora":"2026-12-18T12:00:00.000Z","chamadoId":4,"titulo":"Wi-Fi instável no bloco B","de":"EM_ATENDIMENTO","para":"CONCLUIDO","resultado":"REJEITADA","motivo":"Para concluir, o campo 'solucao' deve estar preenchido."}
> OK  2. EM_ATENDIMENTO -> CONCLUIDO sem solução é rejeitado (inclusive só espaços)
> OK  3. Transição válida ABERTO -> TRIAGEM retorna novos objetos sem alterar o anterior
> OK  4. EM_ATENDIMENTO -> CONCLUIDO com solução é aceito e grava 'solucao'
>     motivos: Transição CONCLUIDO → ABERTO não permitida. Destinos válidos a partir de CONCLUIDO: nenhum (estágio final). | Chamado #999 não existe.
> OK  5. CONCLUIDO é estágio final e chamado inexistente é rejeitado
> OK  6. Fluxo completo ABERTO->TRIAGEM->ABERTO->TRIAGEM->EM_ATENDIMENTO->TRIAGEM->EM_ATENDIMENTO->CONCLUIDO
> OK  7. CRIAR_CHAMADO: válido entra em ABERTO; título vazio é rejeitado e registrado
> OK  8. Ação desconhecida dispara erro explícito
>
> 8 verificações passaram.
> (node:13996) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/Pichau/Downloads/alex-final/app/suporte/context/chamadosReducer.js is not specified and it doesn't parse as CommonJS.
> Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
> ```
>
> O aviso `MODULE_TYPELESS_PACKAGE_JSON` vem do Node puro (o `package.json` não declara `"type"`) e não afeta o Next.js, que compila o arquivo normalmente. O `package.json` não foi alterado.
>
> Principais asserções do script (o arquivo foi apagado depois da execução; linhas copiadas do script e agrupadas por caso, com os comentários acrescentados nesta ficha):
>
> ```js
> // 1. Transição inválida: mesma referência de chamados, estado anterior intacto, log de rejeição
> const antes = congelarProfundo(criarEstadoInicial());
> const copia = structuredClone(antes);
> const depois = chamadosReducer(antes, mover(1, "EM_ATENDIMENTO"));
> assert.equal(depois.chamados, antes.chamados, "chamados deve ser a MESMA referência");
> assert.deepEqual(antes, copia, "estado anterior não pode ser alterado");
> assert.equal(depois.log[0].resultado, "REJEITADA");
>
> // 2. CONCLUIDO sem solução ("" e "   ") é rejeitado
> const d1 = chamadosReducer(antes, mover(4, "CONCLUIDO", ""));
> const d2 = chamadosReducer(d1, mover(4, "CONCLUIDO", "   "));
> assert.equal(d2.chamados, antes.chamados);
> assert.equal(d2.chamados.find((c) => c.id === 4).estagio, "EM_ATENDIMENTO");
>
> // 3. Transição válida: novos objetos, anterior intacto, demais campos propagados
> const depois = chamadosReducer(antes, mover(1, "TRIAGEM"));
> assert.notEqual(depois, antes);
> assert.notEqual(depois.chamados, antes.chamados);
> assert.notEqual(depois.chamados[0], antes.chamados[0]);
> assert.equal(depois.chamados[1], antes.chamados[1], "chamados não alterados preservam referência");
> assert.equal(antes.chamados[0].estagio, "ABERTO");
> assert.deepEqual(antes, copia);
> assert.equal(depois.proximoId, antes.proximoId, "demais campos propagados via spread");
> ```

### Verificação do arrastar e soltar (prompt 7)

> Foi testado com `next start`, no Chromium headless do Playwright (`playwright_drag`, que usa o Drag and Drop nativo), a partir do estado inicial:
>
> 1. **Transição permitida:** ao arrastar #1 (Aberto) para Triagem, a coluna Triagem passou a ter `#1` e `#3`. O status mostrou "Chamado #1 movido de Aberto para Triagem.".
> 2. **Transição proibida:** ao arrastar #2 (Aberto) para Em atendimento, o cartão continuou em Aberto. O status mostrou "Transição rejeitada — Chamado #2: Transição ABERTO → EM_ATENDIMENTO não permitida. Destinos válidos a partir de ABERTO: TRIAGEM.".
> 3. **Concluir sem solução:** ao arrastar #4 (Em atendimento) para Concluído sem preencher a solução, o cartão continuou em Em atendimento. O status mostrou "Transição rejeitada — Chamado #4: Para concluir, o campo 'solucao' deve estar preenchido.". O foco foi para o `TEXTAREA` da solução, com `aria-invalid="true"` e a mensagem "Descreva a solução antes de concluir.".
> 4. **Concluir com solução:** com "Access point do bloco B substituído." preenchido, arrastar #4 para Concluído funcionou. A coluna passou a ter `#4` e `#5`, e o status mostrou "Chamado #4 movido de Em atendimento para Concluído.".
> 5. O histórico terminou como "4 registradas, 2 rejeitadas". As tentativas rejeitadas pelo arraste entram no log como as dos botões.
>
> Também foram verificados: `npx eslint .` sem erros, `npm run build` sem erros e Lighthouse Accessibility 100 em `/suporte/kanban` nos temas claro e escuro (`--force-dark-mode`). Fica para o estudante arrastar com o mouse num navegador real e conferir os contornos verde/vermelho durante o arraste, que o teste automatizado não captura.

## 4. DECLARAÇÃO DE INTEGRIDADE ACADÊMICA

Declaro que a descrição acima representa com precisão a extensão do uso de ferramentas de IA na elaboração desta atividade, assumindo integral responsabilidade técnica e conceitual sobre todo o código-fonte entregue.

**Assinatura do Estudante:** Christian de Oliveira Silva