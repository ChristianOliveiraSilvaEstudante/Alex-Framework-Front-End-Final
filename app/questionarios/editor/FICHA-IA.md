# FICHA DE AUDITORIA E DECLARAÇÃO DE USO DE IA GENERATIVA

**Unidade Curricular:** Frameworks Front-End — IFMS Campus Três Lagoas
**Atividade Prática Correspondente:** Atividade nº [ 1 ] — Editor Interativo de Questionários com Renderização Condicional Declarativa
**Estudante:** Christian de Oliveira Silva
**R.A.:** 13676 **Data de Conclusão:** 18/12/2026

**Ferramenta(s) de IA Utilizada(s):**

- [ ] ChatGPT (OpenAI)
- [ ] GitHub Copilot
- [x] Claude (Anthropic)
- [ ] Gemini (Google)
- [x] Cursor AI
- [ ] Outra: _______________________

**Versão/Modelo Específico do Sistema:** Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 1)

## 1. HISTÓRICO CRONOLÓGICO DE PROMPTS UTILIZADOS

(Transcrição literal de todos os comandos, instruções de sistema e réplicas fornecidos à ferramenta)

- **Prompt 1 (Contextualização inicial):** enviado pelo estudante ao agente coordenador, com o PDF `lista-atividades-praticas-frameworks-frontend.pdf` anexado — na época esse PDF estava na raiz do projeto; depois foi movido para `docs/enunciado.pdf`:

  "@lista-atividades-praticas-frameworks-frontend.pdf  leia a atividade, entenda o que é pra ser feita e faça um planejamento pensando no modelo de respostas de IA q o professor pediu, enquanto isso eu vou criando o repo e passar para vc inserir no rmeote do git local"

- **Prompt 2 (Geração de lógica de código):** mensagens do estudante ao agente coordenador que autorizaram a execução do plano (prompts 3 e 4 do histórico; o prompt 2 do histórico tratou apenas do `git remote` e não envolveu esta atividade):

  "perfeito, faça"

  "eu fiz melhor, coloquei em modo multitask, pense em o que vc pode executar em paralelo, cada atividade poderia ser um agente? se sim, faça."

  Em seguida, o agente coordenador delegou ao subagente da Atividade 1 a instrução abaixo (**instrução delegada pelo agente coordenador ao subagente**, transcrição literal e completa):

  ```text
  Você implementa a ATIVIDADE 1 de um caderno de atividades de Next.js (disciplina Frameworks Front-End, IFMS). Outros 9 agentes estão trabalhando EM PARALELO no mesmo diretório, cada um numa atividade diferente.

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

  ## Requisitos da Atividade 1 — Editor Interativo de Questionários com Renderização Condicional Declarativa
  Local: `app/questionarios/editor/page.js` (client component).
  - Duas colunas: Esquerda = painel de edição de perguntas (enunciado, tipo de resposta, flag de obrigatoriedade). Direita = pré-visualização ao vivo exatamente como o usuário final verá.
  - Botões Adicionar, Remover, Duplicar, Subir e Descer. TODAS as mutações do array de perguntas devem ser estritamente imutáveis com map, filter ou spread. É PROIBIDO usar splice, push ou qualquer método mutável (nem em arrays aninhados como opções).
  - Na pré-visualização, o JSX alterna declarativamente entre input de texto, grupo de rádios (type='radio') e escala numérica de 1 a 5, conforme o tipo escolhido no editor.
  - Plano aprovado: funções puras em `lib/perguntas.js` (`criarPergunta`, `adicionar`, `remover`, `duplicar` com cópia profunda e novo id para a pergunta E para cada opção, `mover(lista, id, direcao)` usando map/filter/spread, e helpers imutáveis para editar campos e opções). O tipo "múltipla escolha" precisa de opções editáveis (adicionar/remover/editar opção, também imutável). Desabilite Subir na primeira e Descer na última. Rótulos acessíveis (label/aria-label) em todos os controles.

  ## Ficha de IA (obrigatória — sem ela a atividade vale zero)
  Crie `app/questionarios/editor/FICHA-IA.md` seguindo EXATAMENTE as seções de docs/FICHA-IA-MODELO.md:
  - Nome, R.A., data e assinatura ficam em branco (____). Ferramentas: Claude (Anthropic) e Cursor AI marcados. Modelo: "Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 1)".
  - Seção 1: Prompt 1 = transcrição literal do prompt 1 de docs/PROMPTS-DO-ESTUDANTE.md. Prompt 2 = transcrição literal dos prompts 3 e 4 do estudante + transcrição LITERAL e COMPLETA deste texto que você recebeu (em bloco de código), identificado como "instrução delegada pelo agente coordenador ao subagente". Prompt 3 = refinamentos/depurações que REALMENTE aconteceram (ex.: erro do eslint com a mensagem literal e o que foi corrigido). Se não houve, diga isso com honestidade. Não invente prompts nem erros.
  - Seção 2: intervalos de linhas REAIS dos arquivos finais. A tabela de autoria manual do estudante fica para ele preencher.
  - Seção 3a/3b: só o que realmente aconteceu e foi verificado (comandos executados e resultados). O que depender de navegador, marque como "pendente: verificação no navegador pelo agente de integração".
  - Exigência específica desta atividade: registrar os prompts usados para gerar as funções de ordenação e duplicação e comprovar como foi auditado que a IA usou métodos imutáveis e evitou referências compartilhadas em memória. Faça a auditoria de verdade: rode `rg -n "splice|\.push\(|\.pop\(|\.shift\(|\.unshift\(|\.sort\(|\.reverse\(" lib/perguntas.js app/questionarios` e um script Node que mostre que após duplicar/mover o array original continua igual (Object.is/JSON) e que a cópia não compartilha referência com o original (pergunta !== cópia, opcoes !== opcoes da cópia). Cole comandos e saídas na ficha.

  ## Retorno
  Responda com: arquivos criados, verificações executadas e resultados, e pendências para o agente de integração.
  ```

- **Prompt 3 (Depuração de erro / Refinamento):** nesta atividade **não houve** prompt de depuração ou refinamento enviado pelo estudante, e o `eslint` não apontou nenhum erro (ver seção 3b). Os únicos ajustes que de fato ocorreram durante a execução do subagente foram:
  1. O arquivo `docs/enunciado.pdf` citado na instrução não existia no repositório (a ferramenta de leitura retornou `Error: File not found`). O subagente localizou o enunciado original em `C:\Users\Pichau\Downloads\lista-atividades-praticas-frameworks-frontend.pdf` e conferiu os requisitos da Atividade 1 nele. (Nota do agente de integração: o enunciado foi depois movido para `docs/enunciado.pdf`, que é o caminho atual no repositório.)
  2. Ao rodar o script de auditoria, o Node emitiu o aviso `[MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/Pichau/Downloads/alex-final/lib/perguntas.js is not specified and it doesn't parse as CommonJS.` Trata-se apenas de um aviso de desempenho (o módulo foi reinterpretado como ESM e executou normalmente); nada foi alterado, pois o `package.json` está fora do escopo desta atividade.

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
       A1 adicionar/duplicar/mover e prévia;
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
| `lib/perguntas.js` | 1 a 15 | Constantes `TIPOS`, `ROTULOS_TIPO`, `VALORES_ESCALA` (1 a 5) e `MINIMO_OPCOES` |
| `lib/perguntas.js` | 17 a 34 | `gerarId`, `criarOpcao` e `criarPergunta` (fábricas de objetos novos) |
| `lib/perguntas.js` | 36 a 42 | `adicionar` (spread) e `remover` (filter) |
| `lib/perguntas.js` | 44 a 61 | `copiarPergunta` (cópia profunda com novo id para a pergunta e para cada opção) e `duplicar` (insere a cópia logo após a original com `slice` + spread) |
| `lib/perguntas.js` | 63 a 72 | `mover(lista, id, direcao)` — troca de posição com `map`, sem alterar o array original |
| `lib/perguntas.js` | 74 a 110 | `atualizarCampo`, `adicionarOpcao`, `removerOpcao` e `editarOpcao` (map/filter/spread também no array aninhado `opcoes`) |
| `app/questionarios/editor/page.js` | 1 a 52 | Diretiva `"use client"`, importações e perguntas iniciais com ids fixos |
| `app/questionarios/editor/page.js` | 54 a 165 | `EditorQuestionariosPage`: estado, região `aria-live`, layout em duas colunas e ligação dos botões às funções puras |
| `app/questionarios/editor/page.js` | 167 a 304 | `EditorPergunta`: enunciado, tipo de resposta, obrigatoriedade, opções editáveis (linhas 230 a 268) e botões Subir/Descer/Duplicar/Remover |
| `app/questionarios/editor/page.js` | 306 a 355 | `PreVisualizacao` (formulário com validação nativa de obrigatórias) e `TituloPergunta` |
| `app/questionarios/editor/page.js` | 357 a 422 | `CampoResposta`: renderização condicional declarativa — texto (362), rádios `type="radio"` (377) e escala de 1 a 5 (399) |

**Blocos/Funções de autoria EXCLUSIVA e MANUAL do estudante:**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| — | — | Nenhum bloco de autoria exclusivamente manual; todo o código foi gerado pela IA e revisado pelo estudante. |

## 3. RELATÓRIO DE AUDITORIA E VALIDAÇÃO TÉCNICA DO ESTUDANTE

**a) A ferramenta de IA sugeriu algum código defasado, com erros de sintaxe ou baseado na biblioteca antiga (Page Router em vez de App Router)?**

- [ ] Sim
- [x] Não

Caso afirmativo, qual foi o erro gerado e como você realizou a correção manual?

> Não se aplica. O código foi gerado direto para o App Router (`app/questionarios/editor/page.js` com `"use client"`), sem `pages/`, `getServerSideProps` ou `next/router`. O `eslint` (config `next/core-web-vitals`) não apontou erros nem avisos. Uma precaução tomada já na geração: as perguntas iniciais usam ids fixos (`pergunta-inicial-1` etc.) em vez de ids aleatórios, porque o client component também é pré-renderizado no servidor e ids aleatórios no estado inicial causariam divergência de hidratação; ids aleatórios só são gerados em cliques (Adicionar/Duplicar/Adicionar opção).

**b) Como você verificou empiricamente que o código gerado atende a todos os requisitos técnicos e de acessibilidade solicitados na atividade?**

> Verificações executadas pelo subagente (na raiz do projeto, shell bash):
>
> 1. Lint dos arquivos da atividade:
>
> ```text
> $ npx eslint lib/perguntas.js app/questionarios/editor/page.js; echo "exit=$?"
> exit=0
> ```
>
> Nenhuma mensagem de erro ou aviso.
>
> 2. Busca por métodos mutáveis e script Node de imutabilidade: ver "Exigência específica" abaixo (26 de 26 verificações OK).
>
> 3. Revisão de código dos requisitos:
>    - **Duas colunas:** `grid lg:grid-cols-2` com `<section aria-labelledby="titulo-edicao">` (Painel de edição) e `<section aria-labelledby="titulo-previa">` (Pré-visualização ao vivo). As duas leem o mesmo estado `perguntas`, então a prévia acompanha cada tecla digitada.
>    - **Renderização condicional declarativa:** `CampoResposta` alterna entre `<input type="text">`, grupo de `<input type="radio">` com as opções editadas e escala de rádios com os valores 1 a 5, conforme `pergunta.tipo`.
>    - **Acessibilidade:** todo controle do editor tem `<label htmlFor>` ou `aria-label` com o número da pergunta (ex.: "Subir pergunta 2", "Texto da opção 1 da pergunta 2"); cada pergunta é um `<fieldset>` com `<legend>`; os grupos de rádio da prévia usam `<fieldset>`/`<legend>`; a obrigatoriedade é anunciada como "(obrigatória)" em texto `sr-only` (o `*` visual tem `aria-hidden`); as ações são anunciadas numa região `role="status" aria-live="polite"`; Subir fica `disabled` na primeira pergunta e Descer na última; não é possível remover opções abaixo de 2.
>
> 4. **Verificação no navegador pelo agente de integração (18/12/2026).** Feita depois que todas as atividades estavam prontas, em produção (`npm run build` sem erros e `npm run start` na porta 3000):
>
>    - `npx eslint .` no projeto inteiro (agora incluindo `.jsx`): 0 erros e 0 avisos. `curl -s -o /dev/null -w '%{http_code}' http://localhost:3000/questionarios/editor` devolveu `200`.
>    - **Prévia ao vivo** (navegador do Cursor): o primeiro enunciado foi trocado para "Qual é o seu nome completo?" e a legenda da prévia passou a mostrar "1. Qual é o seu nome completo? * (obrigatória)" na mesma hora.
>    - **Os cinco botões** (cliques reais no DOM via `element.click()`, estado lido depois de cada clique): Adicionar → 4 perguntas, a nova aparece na prévia como "4. Pergunta sem enunciado"; Duplicar pergunta 2 → "Qual turno você prefere? (cópia)" inserida logo após a original; Descer pergunta 1 → a ordem passou a ser "Qual turno…", "Qual é o seu nome completo?", …; Subir pergunta 5 → a pergunta sem enunciado subiu para a posição 4; Remover pergunta 4 → voltou a 4 perguntas, com o anúncio "Pergunta 4 removida." na região `aria-live`. Em todos os passos a prévia acompanhou a ordem do editor, e não houve `id` duplicado no DOM.
>    - **Cópia independente:** trocar a opção 1 da cópia para "Integral" deixou a original com "Matutino, Vespertino, Noturno".
>    - **Troca de tipo:** mudar uma pergunta para "Escala de 1 a 5" trocou, na prévia, o campo pelos rádios "Pouco 1 2 3 4 5 Muito".
>    - **Validação de obrigatórias:** "Enviar respostas" com a escala obrigatória vazia levou o foco para o primeiro rádio da escala, e o Chrome exibiu o balão nativo "Please select one of these options.".
>    - **Duas colunas:** em 1366 px de largura, `grid-template-columns` = `548px 548px`, com as duas seções lado a lado (x = 115 e x = 687). Abaixo de `lg`, em 862 px, ficam empilhadas.
>    - **Teclado** (Playwright em Chromium headless, que envia teclas reais): os Tabs a partir do início passaram por "Pular para o conteúdo", "Caderno Next.js", "1. Editor de Questionários"…, todos com `:focus-visible`. Enter em "Adicionar pergunta" criou a pergunta 4 ("Pergunta 4 adicionada." na região `aria-live`), e o foco continuou no botão.
>    - **Console:** só os avisos do próprio Next de CSS pré-carregado ("…was preloaded using link preload but not used within a few seconds…"). Nenhum erro e nenhum aviso de hidratação.
>    - **Lighthouse 12.8.2 Accessibility** (`npx --yes lighthouse http://localhost:3000/questionarios/editor --only-categories=accessibility --chrome-flags="--headless=new"`): nota **100**, nenhuma auditoria reprovada.
>    - Pendente para o estudante: teste com leitor de tela (NVDA etc.). O agente não tem como ouvir o que o leitor de tela anuncia.

### Exigência específica de documentação desta atividade

> **Prompts usados para gerar as funções de ordenação e duplicação no array de estado.** As funções `mover` e `duplicar` foram geradas a partir da instrução delegada transcrita no Prompt 2, especificamente destes trechos literais:
>
> - "Botões Adicionar, Remover, Duplicar, Subir e Descer. TODAS as mutações do array de perguntas devem ser estritamente imutáveis com map, filter ou spread. É PROIBIDO usar splice, push ou qualquer método mutável (nem em arrays aninhados como opções)."
> - "`duplicar` com cópia profunda e novo id para a pergunta E para cada opção, `mover(lista, id, direcao)` usando map/filter/spread"
> - "Desabilite Subir na primeira e Descer na última."
>
> Não houve outro prompt específico para essas funções.
>
> **Auditoria 1: busca textual por métodos mutáveis.** Executada antes de esta ficha existir (por isso só `.js` foram varridos). `rg` retorna código 1 quando não encontra nenhuma ocorrência:
>
> ```text
> $ rg -n "splice|\.push\(|\.pop\(|\.shift\(|\.unshift\(|\.sort\(|\.reverse\(" lib/perguntas.js app/questionarios; echo "exit=$?"
> exit=1
> ```
>
> Como esta ficha (em `app/questionarios/editor/`) cita esses nomes, uma nova execução do mesmo comando passa a encontrar ocorrências *no próprio `.md`*. Para reproduzir só no código, filtre os `.js`:
>
> ```text
> $ rg -n -g '*.js' "splice|\.push\(|\.pop\(|\.shift\(|\.unshift\(|\.sort\(|\.reverse\(" lib/perguntas.js app/questionarios; echo "exit=$?"
> exit=1
> ```
>
> Listagem das operações efetivamente usadas em `lib/perguntas.js` (só `map`, `filter`, spread, além de `slice` e `findIndex`, que não alteram o array):
>
> ```text
> $ rg -n "slice|findIndex|\.map\(|\.filter\(|\.\.\." lib/perguntas.js
> 18:  return `${prefixo}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
> 32:    ...dados,
> 37:  return [...lista, pergunta];
> 41:  return lista.filter((pergunta) => pergunta.id !== id);
> 46:    ...pergunta,
> 49:    opcoes: pergunta.opcoes.map((opcao) => ({ ...opcao, id: gerarId("opcao") })),
> 54:  const indice = lista.findIndex((pergunta) => pergunta.id === id);
> 57:    ...lista.slice(0, indice + 1),
> 59:    ...lista.slice(indice + 1),
> 64:  const origem = lista.findIndex((pergunta) => pergunta.id === id);
> 67:  return lista.map((pergunta, indice) => {
> 75:  return lista.map((pergunta) =>
> 76:    pergunta.id === id ? { ...pergunta, [campo]: valor } : pergunta,
> 81:  return lista.map((pergunta) =>
> 84:          ...pergunta,
> 85:          opcoes: [...pergunta.opcoes, criarOpcao(`Opção ${pergunta.opcoes.length + 1}`)],
> 92:  return lista.map((pergunta) =>
> 94:      ? { ...pergunta, opcoes: pergunta.opcoes.filter((opcao) => opcao.id !== idOpcao) }
> 100:  return lista.map((pergunta) =>
> 103:          ...pergunta,
> 104:          opcoes: pergunta.opcoes.map((opcao) =>
> 105:            opcao.id === idOpcao ? { ...opcao, texto } : opcao,
> ```
>
> (Na linha 18, `.slice` é de `String`, usado só para encurtar o id.)
>
> **Auditoria 2: teste em tempo de execução (Node 22.12.0).** Um script temporário foi criado fora do repositório (`C:\Users\Pichau\AppData\Local\Temp\auditoria-atividade1.mjs`) e apagado depois da execução. Ele **congela com `Object.freeze`** a lista de entrada, cada pergunta e cada opção. Como módulos ESM rodam em modo estrito, qualquer tentativa de mutação lançaria `TypeError`. Depois compara a lista com uma fotografia JSON tirada antes das chamadas, usa `Object.is` para confirmar que um novo array foi retornado e verifica as referências da cópia. Código-fonte do script:
>
> ```js
> import {
>   criarPergunta, criarOpcao, adicionar, remover, duplicar, mover,
>   atualizarCampo, adicionarOpcao, removerOpcao, editarOpcao, TIPOS,
> } from "file:///C:/Users/Pichau/Downloads/alex-final/lib/perguntas.js";
>
> const congelar = (lista) =>
>   Object.freeze(lista.map((p) => Object.freeze({ ...p, opcoes: Object.freeze(p.opcoes.map((o) => Object.freeze(o))) })));
>
> const original = congelar([
>   criarPergunta({ enunciado: "A", tipo: TIPOS.TEXTO }),
>   criarPergunta({ enunciado: "B", tipo: TIPOS.MULTIPLA_ESCOLHA, opcoes: [criarOpcao("x"), criarOpcao("y"), criarOpcao("z")] }),
>   criarPergunta({ enunciado: "C", tipo: TIPOS.ESCALA }),
> ]);
> const fotografia = JSON.stringify(original);
> const idsOriginais = original.map((p) => p.id);
>
> const linha = (rotulo, valor) => console.log(`${valor ? "OK  " : "FALHA"} ${rotulo}`);
>
> const dup = duplicar(original, original[1].id);
> const copia = dup[2];
> linha("duplicar: array original inalterado (JSON)", JSON.stringify(original) === fotografia);
> linha("duplicar: retorna novo array (!Object.is)", !Object.is(dup, original));
> linha("duplicar: tamanho 3 -> 4", original.length === 3 && dup.length === 4);
> linha("duplicar: cópia inserida logo após a original", dup[1] === original[1] && copia.enunciado === "B (cópia)");
> linha("duplicar: pergunta !== cópia", copia !== original[1]);
> linha("duplicar: novo id da pergunta", copia.id !== original[1].id);
> linha("duplicar: opcoes !== opcoes da cópia", copia.opcoes !== original[1].opcoes);
> linha("duplicar: cada opção é objeto novo", copia.opcoes.every((o, i) => o !== original[1].opcoes[i]));
> linha("duplicar: cada opção tem novo id", copia.opcoes.every((o, i) => o.id !== original[1].opcoes[i].id));
> linha("duplicar: textos das opções preservados", copia.opcoes.map((o) => o.texto).join() === "x,y,z");
>
> const dupEditada = editarOpcao(dup, copia.id, copia.opcoes[0].id, "alterada");
> linha("duplicar: editar opção da cópia não afeta a original", dupEditada[1].opcoes[0].texto === "x" && dupEditada[2].opcoes[0].texto === "alterada");
>
> const desceu = mover(original, original[0].id, 1);
> linha("mover: array original inalterado (JSON)", JSON.stringify(original) === fotografia);
> linha("mover: retorna novo array (!Object.is)", !Object.is(desceu, original));
> linha("mover(+1): ordem A,B,C -> B,A,C", desceu.map((p) => p.enunciado).join() === "B,A,C");
> const subiu = mover(original, original[2].id, -1);
> linha("mover(-1): ordem A,B,C -> A,C,B", subiu.map((p) => p.enunciado).join() === "A,C,B");
> linha("mover: primeira não sobe (retorna a mesma lista)", Object.is(mover(original, original[0].id, -1), original));
> linha("mover: última não desce (retorna a mesma lista)", Object.is(mover(original, original[2].id, 1), original));
> linha("mover: ids originais na ordem original", JSON.stringify(original.map((p) => p.id)) === JSON.stringify(idsOriginais));
>
> const outras = [
>   ["adicionar", adicionar(original, criarPergunta())],
>   ["remover", remover(original, original[0].id)],
>   ["atualizarCampo", atualizarCampo(original, original[0].id, "obrigatoria", true)],
>   ["adicionarOpcao", adicionarOpcao(original, original[1].id)],
>   ["removerOpcao", removerOpcao(original, original[1].id, original[1].opcoes[0].id)],
>   ["editarOpcao", editarOpcao(original, original[1].id, original[1].opcoes[0].id, "novo")],
> ];
> for (const [nome, resultado] of outras) {
>   linha(`${nome}: original inalterado e novo array`, JSON.stringify(original) === fotografia && !Object.is(resultado, original));
> }
> linha("adicionarOpcao: opcoes novas !== opcoes originais", outras[3][1][1].opcoes !== original[1].opcoes && outras[3][1][1].opcoes.length === 4);
> linha("removerOpcao: respeita o mínimo de 2 opções", removerOpcao(original, original[0].id, original[0].opcoes[0].id)[0].opcoes.length === 2);
>
> console.log("\nObs.: todos os objetos de entrada estavam congelados com Object.freeze; qualquer mutação lançaria TypeError (ESM é strict mode).");
> ```
>
> Saída real:
>
> ```text
> $ node /tmp/auditoria-atividade1.mjs; echo "exit=$?"
> OK   duplicar: array original inalterado (JSON)
> OK   duplicar: retorna novo array (!Object.is)
> OK   duplicar: tamanho 3 -> 4
> OK   duplicar: cópia inserida logo após a original
> OK   duplicar: pergunta !== cópia
> OK   duplicar: novo id da pergunta
> OK   duplicar: opcoes !== opcoes da cópia
> OK   duplicar: cada opção é objeto novo
> OK   duplicar: cada opção tem novo id
> OK   duplicar: textos das opções preservados
> OK   duplicar: editar opção da cópia não afeta a original
> OK   mover: array original inalterado (JSON)
> OK   mover: retorna novo array (!Object.is)
> OK   mover(+1): ordem A,B,C -> B,A,C
> OK   mover(-1): ordem A,B,C -> A,C,B
> OK   mover: primeira não sobe (retorna a mesma lista)
> OK   mover: última não desce (retorna a mesma lista)
> OK   mover: ids originais na ordem original
> OK   adicionar: original inalterado e novo array
> OK   remover: original inalterado e novo array
> OK   atualizarCampo: original inalterado e novo array
> OK   adicionarOpcao: original inalterado e novo array
> OK   removerOpcao: original inalterado e novo array
> OK   editarOpcao: original inalterado e novo array
> OK   adicionarOpcao: opcoes novas !== opcoes originais
> OK   removerOpcao: respeita o mínimo de 2 opções
>
> Obs.: todos os objetos de entrada estavam congelados com Object.freeze; qualquer mutação lançaria TypeError (ESM é strict mode).
> (node:10996) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/Pichau/Downloads/alex-final/lib/perguntas.js is not specified and it doesn't parse as CommonJS.
> Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
> To eliminate this warning, add "type": "module" to C:\Users\Pichau\Downloads\alex-final\package.json.
> (Use `node --trace-warnings ...` to show where the warning was created)
> exit=0
> ```
>
> **Conclusão sobre referências compartilhadas.**
>
> - `duplicar` não compartilha nenhuma referência mutável com a original. A pergunta copiada é um objeto novo (`{ ...pergunta }`), o array `opcoes` é novo (`.map`) e cada opção também é um objeto novo com outro id. Isso foi comprovado pelo teste "editar opção da cópia não afeta a original". Os demais campos da pergunta (`enunciado`, `tipo`, `obrigatoria`) são primitivos.
> - `mover` devolve um array novo, mas reaproveita os mesmos objetos de pergunta nas novas posições (compartilhamento estrutural). Isso é intencional e seguro, porque nenhuma função altera um objeto existente: toda edição cria um novo (`{ ...pergunta, [campo]: valor }`). O congelamento com `Object.freeze` no teste comprova isso.

## 4. DECLARAÇÃO DE INTEGRIDADE ACADÊMICA

Declaro que a descrição acima representa com precisão a extensão do uso de ferramentas de IA na elaboração desta atividade, assumindo integral responsabilidade técnica e conceitual sobre todo o código-fonte entregue.

**Assinatura do Estudante:** Christian de Oliveira Silva