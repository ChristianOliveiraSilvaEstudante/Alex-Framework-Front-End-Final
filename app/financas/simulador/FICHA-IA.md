# FICHA DE AUDITORIA E DECLARAÇÃO DE USO DE IA GENERATIVA

**Unidade Curricular:** Frameworks Front-End — IFMS Campus Três Lagoas
**Atividade Prática Correspondente:** Atividade nº [ 2 ] — Simulador Financeiro de Empréstimos e Amortização (Price vs. SAC)
**Estudante:** Christian de Oliveira Silva
**R.A.:** 13676 **Data de Conclusão:** 18/12/2026

**Ferramenta(s) de IA Utilizada(s):**

- [ ] ChatGPT (OpenAI)
- [ ] GitHub Copilot
- [x] Claude (Anthropic)
- [ ] Gemini (Google)
- [x] Cursor AI
- [ ] Outra: _______________________

**Versão/Modelo Específico do Sistema:** Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 2)

## 1. HISTÓRICO CRONOLÓGICO DE PROMPTS UTILIZADOS

(Transcrição literal de todos os comandos, instruções de sistema e réplicas fornecidos à ferramenta)

- **Prompt 1 (Contextualização inicial):** enviado pelo estudante no chat coordenador, com o PDF `lista-atividades-praticas-frameworks-frontend.pdf` anexado — na época esse PDF estava na raiz do projeto; depois foi movido para `docs/enunciado.pdf`:

  "@lista-atividades-praticas-frameworks-frontend.pdf  leia a atividade, entenda o que é pra ser feita e faça um planejamento pensando no modelo de respostas de IA q o professor pediu, enquanto isso eu vou criando o repo e passar para vc inserir no rmeote do git local"

- **Prompt 2 (Geração de lógica de código):** prompts 3 e 4 do estudante no chat coordenador:

  "perfeito, faça"

  "eu fiz melhor, coloquei em modo multitask, pense em o que vc pode executar em paralelo, cada atividade poderia ser um agente? se sim, faça."

  A partir disso, o agente coordenador delegou a Atividade 2 a um subagente. Transcrição literal e completa da **instrução delegada pelo agente coordenador ao subagente**:

  ````text
  Você implementa a ATIVIDADE 2 de um caderno de atividades de Next.js (disciplina Frameworks Front-End, IFMS). Outros 9 agentes estão trabalhando EM PARALELO no mesmo diretório, cada um numa atividade diferente.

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

  ## Requisitos da Atividade 2 — Simulador Financeiro de Empréstimos e Amortização (Price vs. SAC)
  Local: `app/financas/simulador/page.js` (+ `lib/amortizacao.js` e `app/financas/simulador/GraficoSaldo.jsx`; outros componentes da pasta, se precisar).
  - Formulário controlado: Valor do Empréstimo (R$), Taxa de Juros Anual (%) e Prazo (meses, inteiro entre 6 e 360). Validação em tempo real com mensagens explicativas, impedindo negativos/prazos inconsistentes (aria-invalid + aria-describedby nas mensagens). Sem resultado enquanto houver erro.
  - Cálculo comparativo lado a lado SAC x Price: primeira parcela, última parcela e total de juros. Plano: taxa mensal equivalente i = (1+a)^(1/12) - 1; Price PMT = P*i/(1-(1+i)^-n) (tratar i = 0 como P/n); SAC amortização = P/n e juros sobre saldo. `lib/amortizacao.js` exporta funções puras que retornam a tabela mês a mês (parcela, juros, amortização, saldo) e o resumo. Formatação com Intl.NumberFormat pt-BR BRL. Pode incluir tabela detalhada recolhível (<details>).
  - Gráfico SVG inline SEM bibliotecas: componente que desenha <polyline> (ou <rect>) sobrepostas da evolução do saldo devedor mês a mês nos dois sistemas. Coordenadas calculadas dinamicamente a partir dos vetores (funções de escala x/y, viewBox fixo e escalável com width 100%), eixos/marcas, legenda, e acessibilidade (role="img", <title> e <desc>).

  ## Ficha de IA (obrigatória — sem ela a atividade vale zero)
  Crie `app/financas/simulador/FICHA-IA.md` seguindo EXATAMENTE as seções de docs/FICHA-IA-MODELO.md:
  - Nome, R.A., data e assinatura ficam em branco (____). Ferramentas: Claude (Anthropic) e Cursor AI marcados. Modelo: "Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 2)".
  - Seção 1: Prompt 1 = transcrição literal do prompt 1 de docs/PROMPTS-DO-ESTUDANTE.md. Prompt 2 = transcrição literal dos prompts 3 e 4 do estudante + transcrição LITERAL e COMPLETA deste texto que você recebeu (em bloco de código), identificado como "instrução delegada pelo agente coordenador ao subagente". Prompt 3 = refinamentos/depurações que REALMENTE aconteceram (ex.: erro do eslint com a mensagem literal e o que foi corrigido). Se não houve, diga isso com honestidade. Não invente prompts nem erros.
  - Seção 2: intervalos de linhas REAIS dos arquivos finais. A tabela de autoria manual do estudante fica para ele preencher.
  - Seção 3a/3b: só o que realmente aconteceu e foi verificado (comandos executados e resultados). O que depender de navegador, marque como "pendente: verificação no navegador pelo agente de integração".
  - Exigência específica desta atividade: explicar como a IA ajudou a deduzir as fórmulas financeiras (mostre as fórmulas e a dedução) e quais intervenções foram necessárias para converter a saída numérica em atributos geométricos escaláveis do <svg> (escalas, inversão do eixo y, viewBox, margens). Valide numericamente com um script Node: ex. P=100000, 12% a.a., 120 meses — confira que o saldo final é ~0 nos dois sistemas, que a soma das amortizações = P, que a parcela Price é constante e que o SAC tem amortização constante; compare com valor calculado à mão. Cole comandos e saídas na ficha.

  ## Retorno
  Responda com: arquivos criados, verificações executadas e resultados, e pendências para o agente de integração.
  ````

- **Prompt 3 (Depuração de erro / Refinamento):** o estudante **não** enviou nenhum prompt adicional para esta atividade. Os refinamentos abaixo foram feitos pelo próprio subagente, de forma autônoma, a partir de saídas reais de ferramentas durante a sessão (nenhum foi inventado):

  1. **ESLint ignorava os arquivos `.jsx`.** O primeiro `npx eslint app/financas/simulador lib/amortizacao.js` terminou com `exit=0`, mas `npx eslint --print-config app/financas/simulador/GraficoSaldo.jsx` imprimiu `undefined`. Lintando os `.jsx` explicitamente, a saída literal foi:

     ```text
     C:\Users\Pichau\Downloads\alex-final\app\financas\simulador\GraficoSaldo.jsx
       0:0  warning  File ignored because no matching configuration was supplied

     C:\Users\Pichau\Downloads\alex-final\app\financas\simulador\Simulador.jsx
       0:0  warning  File ignored because no matching configuration was supplied

     C:\Users\Pichau\Downloads\alex-final\app\financas\simulador\TabelaDetalhada.jsx
       0:0  warning  File ignored because no matching configuration was supplied

     ✖ 3 problems (0 errors, 3 warnings)
     ```

     Correção: `Simulador.jsx` e `TabelaDetalhada.jsx` foram renomeados para `.js` (passaram a ser lintados pela configuração do projeto). `GraficoSaldo.jsx` manteve a extensão pedida e foi lintado com uma configuração temporária fora do repositório, que aplica `next/core-web-vitals` a `**/*.jsx` (52 regras ativas). O `eslint.config.mjs` do projeto não foi alterado (regra de convivência).

  2. **Rótulos do eixo Y com casa decimal sobrando.** O teste de renderização (Jest + Testing Library) imprimiu `marcas eixo Y: R$ 0,0 | R$ 20,0 mil | R$ 40,0 mil | ...`. Causa: `Intl.NumberFormat` com `style: "currency"` herda 2 casas mínimas, que `maximumFractionDigits: 1` só limitava a 1. Correção: `minimumFractionDigits: 0` no formatador do eixo. Saída depois: `R$ 0 | R$ 20 mil | R$ 40 mil | R$ 60 mil | R$ 80 mil | R$ 100 mil`.

  3. **Formato brasileiro com separador de milhar rejeitado.** A primeira execução do script de validação imprimiu:

     ```text
     {"valor":"1.000,00","taxa":"9,5","prazo":"361"} -> {"valor":"Use apenas números, com vírgula ou ponto para os centavos (ex.: 150000,00).","prazo":"O prazo deve estar entre 6 e 360 meses (30 anos)."}
     ```

     Correção em `lerNumero`: com vírgula, pontos só valem como milhar em grupos de 3 dígitos (`1.000,50`); sem vírgula, `100.000` também é lido como milhar e `12.5` continua decimal. As mensagens de ajuda e de erro foram atualizadas.

  4. **Descrição acessível imprecisa com taxa 0.** Ao revisar o `<desc>`, notou-se que ele sempre dizia que a linha da Price "fica acima", o que é falso sem juros (as linhas coincidem). A frase passou a ser condicional; o teste do caso taxa 0 imprimiu "Sem juros, as duas linhas coincidem...".

  Observação: o arquivo `docs/enunciado.pdf` citado na instrução não existia no repositório; o subagente leu o enunciado da Atividade 2 no PDF `lista-atividades-praticas-frameworks-frontend.pdf`, na raiz do projeto. (Nota do agente de integração: o enunciado foi depois movido para `docs/enunciado.pdf`, que é o caminho atual no repositório.)

  Também houve dois ajustes de revisão feitos **antes** de qualquer execução, sem erro observado: um `useMemo` que dependia de `eslint-disable-line react-hooks/exhaustive-deps` foi trocado por memoização sobre o objeto `entradas`; e a geração de marcas dos eixos passou de soma repetida (`v += passo`, sujeita a acúmulo de erro de ponto flutuante) para `i * passo`, com passo inteiro no eixo dos meses (evita marca "2,5 meses").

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
       A2 gráfico renderizado e validação;
  ...
  6. Atualize as 10 fichas:
     - Cabeçalho: Estudante "Christian de Oliveira Silva", R.A. "13676", Data de Conclusão "18/12/2026". Assinatura e a tabela de autoria EXCLUSIVA e MANUAL do estudante continuam em branco para ele.
     - Seção 1: acrescente, mantendo a ordem cronológica, o prompt 5 literal do estudante (dados pessoais) e uma entrada "Instrução do agente coordenador ao agente de integração" apontando para docs/PROMPTS-INTEGRACAO.md com o trecho literal relevante.
     - Seção 3b: substitua cada "pendente: verificação ... pelo agente de integração" pelos resultados REAIS (comando/ação + resultado observado). O que não puder ser verificado continua marcado como pendente para o estudante, com o motivo. Não invente resultados.
     - Seção 2: se você alterou código, recalcule os intervalos de linhas afetados.
  ```

- **Prompt 7 (Refinamento — ajustes de interface):** "Ok, o projeto está funcional mas eu queria algnus ajustes: [...] coloque opção de dark mode [...]" (transcrição completa no prompt 7 de `docs/PROMPTS-DO-ESTUDANTE.md`). Para o modo escuro, o agente coordenador trocou as cores fixas em hex de `GraficoSaldo.jsx` (grade, eixos, textos, legenda e as duas séries) por variáveis CSS aplicadas via `style` (`var(--grafico-eixo)`, `var(--serie-1)`, `var(--serie-2)` etc.), definidas em `app/globals.css` para cada tema. As substituições foram de uma linha por uma linha, então as faixas da seção 2 continuam válidas. As fórmulas e o cálculo das coordenadas não mudaram. Depois da mudança, uma captura no tema escuro mostrou as duas linhas, a grade e a legenda legíveis, e o Lighthouse Accessibility deu 100 em `/financas/simulador` nos temas claro e escuro.

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE ENTREGUE

**Blocos/Funções gerados predominantemente pela IA (com ou sem pequenos ajustes):**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| `lib/amortizacao.js` | 1 a 2 | Constantes `PRAZO_MINIMO` (6) e `PRAZO_MAXIMO` (360) |
| `lib/amortizacao.js` | 4 a 7 | `taxaMensalEquivalente`: i = (1 + a)^(1/12) − 1 |
| `lib/amortizacao.js` | 9 a 12 | `parcelaPrice`: PMT = P·i / (1 − (1 + i)^−n), com i = 0 → P/n |
| `lib/amortizacao.js` | 14 a 23 | `resumir`: primeira e última parcela, total de juros e total pago |
| `lib/amortizacao.js` | 25 a 37 | `tabelaPrice`: tabela mês a mês (parcela, juros, amortização, saldo), quitando o resíduo no último mês |
| `lib/amortizacao.js` | 39 a 50 | `tabelaSac`: amortização constante P/n e juros sobre o saldo |
| `lib/amortizacao.js` | 52 a 61 | `simular`: taxa mensal + tabelas e resumos dos dois sistemas |
| `lib/amortizacao.js` | 63 a 75 | `lerNumero`: leitura de números em formato pt-BR (vírgula decimal, ponto de milhar) |
| `lib/amortizacao.js` | 77 a 105 | `validarEntradas`: mensagens explicativas para vazio, formato, negativo, zero, limites e prazo não inteiro |
| `lib/amortizacao.js` | 107 a 120 | Formatação com `Intl.NumberFormat` pt-BR (BRL e percentual) |
| `app/financas/simulador/page.js` | 1 a 22 | Server Component da rota: `metadata`, cabeçalho e `<Simulador />` |
| `app/financas/simulador/Simulador.js` | 1 a 34 | `"use client"`, importações e configuração dos três campos |
| `app/financas/simulador/Simulador.js` | 36 a 47 | Estado controlado, validação + simulação memoizadas e `alterarCampo` |
| `app/financas/simulador/Simulador.js` | 51 a 86 | Formulário controlado com `aria-invalid` e `aria-describedby` (erro + ajuda) |
| `app/financas/simulador/Simulador.js` | 88 a 92 | Região `role="status"` com o estado da simulação |
| `app/financas/simulador/Simulador.js` | 94 a 130 | Tabela comparativa lado a lado (Price, SAC e diferença), exibida só sem erros |
| `app/financas/simulador/Simulador.js` | 132 a 149 | Seções do gráfico e das tabelas mês a mês |
| `app/financas/simulador/TabelaDetalhada.js` | 1 a 38 | Tabela mês a mês recolhível em `<details>`, com rolagem acessível por teclado |
| `app/financas/simulador/GraficoSaldo.jsx` | 1 a 19 | Dimensões do `viewBox`, margens, formatador compacto do eixo e séries (cor + tracejado) |
| `app/financas/simulador/GraficoSaldo.jsx` | 21 a 24 | `criarEscala`: função de escala linear domínio → faixa |
| `app/financas/simulador/GraficoSaldo.jsx` | 26 a 38 | `passoArredondado` e `gerarMarcas`: marcas "redondas" dos eixos |
| `app/financas/simulador/GraficoSaldo.jsx` | 40 a 42 | `pontosDaSerie`: vetor de saldos → atributo `points` da `<polyline>` |
| `app/financas/simulador/GraficoSaldo.jsx` | 44 a 76 | Vetores de saldo (mês 0 a n), área útil, escalas x/y (y invertido), marcas e texto do `<desc>` |
| `app/financas/simulador/GraficoSaldo.jsx` | 78 a 89 | `<svg>` com `viewBox` fixo, `width="100%"`, `role="img"`, `<title>` e `<desc>` |
| `app/financas/simulador/GraficoSaldo.jsx` | 91 a 125 | Grade, marcas e rótulos dos eixos X e Y, linhas dos eixos e títulos dos eixos |
| `app/financas/simulador/GraficoSaldo.jsx` | 127 a 138 | As duas `<polyline>` sobrepostas (Price contínua, SAC tracejada) |
| `app/financas/simulador/GraficoSaldo.jsx` | 140 a 150 | Legenda dentro do SVG |
| `app/financas/simulador/GraficoSaldo.jsx` | 153 a 155 | `<figcaption>` explicando a diferença visual sem depender só da cor |

**Blocos/Funções de autoria EXCLUSIVA e MANUAL do estudante:**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| — | — | Nenhum bloco de autoria exclusivamente manual; todo o código foi gerado pela IA e revisado pelo estudante. |

## 3. RELATÓRIO DE AUDITORIA E VALIDAÇÃO TÉCNICA DO ESTUDANTE

**a) A ferramenta de IA sugeriu algum código defasado, com erros de sintaxe ou baseado na biblioteca antiga (Page Router em vez de App Router)?**

- [ ] Sim
- [x] Não

Caso afirmativo, qual foi o erro gerado e como você realizou a correção manual?

> Não houve código de Pages Router (nada de `pages/`, `getServerSideProps` ou `next/router`), nem erro de sintaxe: o ESLint terminou sem erros em todas as execuções. A rota usa `app/financas/simulador/page.js` como Server Component (exporta `metadata`) e isola o estado em `Simulador.js` com `"use client"`. Houve, porém, defeitos **funcionais** detectados pelos testes e corrigidos pela própria IA (detalhados no Prompt 3): `.jsx` fora da configuração do ESLint, rótulos "R$ 20,0 mil", rejeição de "1.000,00" e `<desc>` impreciso com taxa 0.

**b) Como você verificou empiricamente que o código gerado atende a todos os requisitos técnicos e de acessibilidade solicitados na atividade?**

> Verificações realmente executadas nesta sessão (os scripts temporários ficaram em `%TEMP%`, fora do repositório, e foram apagados ao final):
>
> 1. **Lint** (sem erros e sem avisos):
>
>    ```text
>    $ npx eslint app/financas/simulador lib/amortizacao.js; echo "exit=$?"
>    exit=0
>    $ npx eslint -c "C:/Users/Pichau/AppData/Local/Temp/atv2-eslint/eslint-jsx.config.mjs" app/financas/simulador/GraficoSaldo.jsx; echo "exit=$?"
>    exit=0
>    ```
>
> 2. **Validação numérica com Node** (script completo e saída na exigência específica abaixo).
>
> 3. **Renderização com Jest + Testing Library (jsdom)**, usando a configuração `next/jest` do projeto e um teste temporário fora do repositório:
>
>    ```text
>    $ npx jest --roots "C:/Users/Pichau/AppData/Local/Temp/atv2-teste" --modulePaths "C:/Users/Pichau/Downloads/alex-final/node_modules" --testMatch "**/*.test.jsx"
>      √ renderiza comparativo e gráfico SVG com coordenadas calculadas
>      √ marcas dos eixos em casos-limite: valor 1.500,50, taxa 0, prazo 7
>      √ marcas dos eixos em casos-limite: valor 10.000.000.000, taxa 1000, prazo 360
>      √ erro em tempo real marca aria-invalid, associa mensagem e oculta resultado
>    Tests:       4 passed, 4 total
>    ```
>
>    Trechos impressos pelo teste:
>
>    ```text
>    comparativo: Primeira parcela, última parcela, total de juros e total pago na Tabela Price e no SACIndicadorTabela PriceSACDiferença (Price − SAC)Primeira parcelaR$ 1.399,47R$ 1.782,21-R$ 382,74Última parcelaR$ 1.399,47R$ 841,24R$ 558,23Total de jurosR$ 67.936,61R$ 57.407,20R$ 10.529,41Total pagoR$ 167.936,61R$ 157.407,20R$ 10.529,41
>    pontos Price/SAC: 121 121
>    Price início/meio/fim: [ 96, 20 ] [ 436, 137.29 ] [ 776, 344 ]
>    SAC   início/meio/fim: [ 96, 20 ] [ 436, 182 ] [ 776, 344 ]
>    SAC tracejado: 8 5
>    marcas eixo Y: R$ 0 | R$ 20 mil | R$ 40 mil | R$ 60 mil | R$ 80 mil | R$ 100 mil | 0 | 20 | 40 | 60 | 80 | 100 | 120 | Mês | Saldo devedor (R$) | Price | SAC
>    valor 1.500,50, prazo 7: R$ 0 | R$ 500 | R$ 1 mil | R$ 1,5 mil | R$ 2 mil | 0 | 2 | 4 | 6 | ... | 1º/último ponto: [ 96, 100.92 ] [ 776, 344 ]
>    valor 10.000.000.000, prazo 360: R$ 0 | R$ 2 bi | R$ 4 bi | R$ 6 bi | R$ 8 bi | R$ 10 bi | 0 | 100 | 200 | 300 | ... | 1º/último ponto: [ 96, 20 ] [ 776, 344 ]
>    aria-describedby: [ 'campo-valor-erro', 'campo-valor-ajuda' ] -> [
>      'O valor do empréstimo deve ser maior que zero; valores negativos não são permitidos.',
>      'Valor positivo. Ex.: 100000, 100000,50 ou 100.000,50'
>    ]
>    erro prazo: O prazo deve estar entre 6 e 360 meses (30 anos).
>    status: Simulação atualizada: taxa mensal equivalente de 0,9489%.
>    ```
>
>    O teste confirmou: `viewBox="0 0 800 400"`, `width="100%"`, `role="img"` com nome acessível vindo do `<title>`, `<desc>` presente, 121 pontos por linha (meses 0 a 120), todos os pontos dentro da área de plotagem nos casos-limite, `aria-invalid="true"` e mensagem ligada por `aria-describedby` ao digitar `-5` no valor e `5` no prazo, ausência do gráfico enquanto há erro e reaparecimento após corrigir (`50.000,00` e `24`).
>
> 4. **Verificação no navegador pelo agente de integração (18/12/2026).** Feita em produção (`npm run build` sem erros e `npm run start` na porta 3000), com o Playwright em Chromium headless (1366×800):
>
>    - `npx eslint .` no projeto inteiro, agora incluindo `GraficoSaldo.jsx`: 0 erros e 0 avisos. `curl` em `/financas/simulador` devolveu `200`.
>    - **Gráfico renderizado:** com os valores iniciais (100000, 12, 120), o `<svg role="img">` "Evolução do saldo devedor mês a mês: Price x SAC" ocupou 1086×543 px, com 20 elementos de traçado. Depois de trocar para `150.000,50` e `60` meses, a captura de tela mostrou a linha contínua azul (Price) e a tracejada laranja (SAC), as duas partindo de R$ 150 mil e chegando a R$ 0 no mês 60, com legenda e eixos "Saldo devedor (R$)" e "Mês". O comparativo mudou para primeira parcela R$ 3.290,37 (Price) contra R$ 3.923,33 (SAC) e total de juros R$ 47.421,42 contra R$ 43.411,37. As tabelas passaram a ter 60 linhas cada.
>    - **Validação:** digitar `abc` no valor e `0` no prazo deixou os dois campos com `aria-invalid="true"`. As mensagens "Use apenas números, com vírgula para os centavos (ex.: 150000, 150000,50 ou 150.000,50)." e "O prazo deve estar entre 6 e 360 meses (30 anos)." ficaram ligadas por `aria-describedby`, junto com a dica do campo. O gráfico saiu do DOM e o `role="status"` passou a mostrar "Corrija os campos destacados para ver a simulação.". Com valores válidos, voltou "Simulação atualizada: taxa mensal equivalente de 0,9489%.".
>    - **Teclado:** Enter (tecla real) no `<summary>` "Tabela Price: ver as 60 parcelas" abriu o `<details>`. O foco ficou no `summary`, com `:focus-visible` e contorno `solid 3px`.
>    - **Console:** só os avisos do Next de CSS pré-carregado. Nenhum erro.
>    - **Lighthouse 12.8.2 Accessibility** (`npx --yes lighthouse http://localhost:3000/financas/simulador --only-categories=accessibility --chrome-flags="--headless=new"`): nota **100**, nenhuma auditoria reprovada.
>    - Pendentes para o estudante, por exigirem um humano: ouvir com leitor de tela o anúncio do `role="status"` e o nome do gráfico, e rodar a extensão WAVE, que não pode ser executada pela linha de comando. A responsividade foi conferida só em 1366 px (o `viewBox` com `width="100%"` já tinha sido testado pelo subagente).

### Exigência específica de documentação desta atividade

> **Como a IA auxiliou na dedução das fórmulas financeiras**
>
> As fórmulas de partida vieram da instrução do agente coordenador (Prompt 2); o subagente as deduziu e as conferiu com formas fechadas independentes:
>
> - **Taxa mensal equivalente (juros compostos).** Capitalizar 12 meses à taxa mensal precisa render o mesmo que 1 ano à taxa anual: (1 + i)^12 = 1 + a, logo **i = (1 + a)^(1/12) − 1**. Para a = 12% a.a.: i = 1,12^(1/12) − 1 ≈ 0,0094888 (0,9489% a.m.), e não 1% (que seria a taxa proporcional, nominal).
> - **Price (parcela constante).** O valor emprestado é o valor presente das n parcelas iguais: P = PMT·[(1+i)^−1 + … + (1+i)^−n]. Somando a progressão geométrica: P = PMT·(1 − (1+i)^−n)/i, logo **PMT = P·i / (1 − (1+i)^−n)** (equivalente a P·i·(1+i)^n / ((1+i)^n − 1)). Com i = 0 a expressão vira 0/0; o limite é **P/n**, tratado à parte em `parcelaPrice`. Mês a mês: Jₖ = i·Sₖ₋₁, Aₖ = PMT − Jₖ, Sₖ = Sₖ₋₁ − Aₖ. Forma fechada do saldo, usada na conferência: Sₖ = P(1+i)^k − PMT·((1+i)^k − 1)/i.
> - **SAC (amortização constante).** A = P/n, Sₖ = P − k·A, Jₖ = i·Sₖ₋₁ = i·P·(n − k + 1)/n e parcelaₖ = A + Jₖ. Daí: **1ª parcela = P/n + i·P**, **última = (P/n)(1 + i)** e **total de juros = (i·P/n)·(n + (n−1) + … + 1) = i·P·(n + 1)/2**.
> - **Resíduo de arredondamento.** No último mês os dois sistemas amortizam exatamente o saldo restante, para que o saldo final seja 0 (e não algo como 1e−11).
>
> **Conta à mão** (P = R$ 100.000, 12% a.a., n = 120): (1+i)^120 = 1,12^10 ≈ 3,1058482; PMT = 100.000 × 0,0094888 × 3,1058482 / 2,1058482 ≈ 948,879 × 1,474872 ≈ **R$ 1.399,47**; juros Price = 120 × 1.399,47 − 100.000 ≈ **R$ 67.936,6**; SAC: 1ª = 833,33 + 948,88 = **R$ 1.782,21**, última = 833,33 × 1,0094888 ≈ **R$ 841,24**, juros = 948,879 × 121/2 ≈ **R$ 57.407,2**. Todos batem com a saída do código abaixo.
>
> **Intervenções para converter a saída numérica em atributos geométricos escaláveis do `<svg>`** (feitas pelo subagente durante a sessão; a revisão manual cabe ao estudante):
>
> 1. **Sistema de coordenadas fixo:** `viewBox="0 0 800 400"` com `width="100%"`, `h-auto` e `preserveAspectRatio="xMidYMid meet"`. Todas as contas usam unidades do `viewBox`, e o navegador escala o desenho para a largura do contêiner. `vector-effect="non-scaling-stroke"` mantém a espessura da linha constante ao escalar.
> 2. **Margens** (`topo 20, direita 24, base 56, esquerda 96`) reservam espaço para os rótulos em R$ e para os títulos dos eixos; a área útil vai de x = 96 a 776 e de y = 20 a 344.
> 3. **Escala linear genérica** `criarEscala(d0, d1, r0, r1)` = r0 + (v − d0)/(d1 − d0)·(r1 − r0). Eixo X: mês 0..n → 96..776. O vetor de saldo recebe o mês 0 (saldo = P) na frente, para a linha partir do valor emprestado: n + 1 pontos.
> 4. **Inversão do eixo Y:** no SVG o y cresce para baixo, então a escala de saldo é criada com a faixa invertida, `criarEscala(0, maximoY, yBase = 344, yTopo = 20)`: saldo 0 fica embaixo e o máximo, em cima.
> 5. **Topo "redondo" e marcas:** `maximoY` é arredondado para cima até um múltiplo de 1, 2, 2,5 ou 5 × 10^k, para que as marcas sejam legíveis (R$ 0, 20 mil, …, 100 mil). As marcas são geradas por `i * passo` (sem acúmulo de erro), e o eixo dos meses usa passo inteiro.
> 6. **Serialização:** cada ponto vira `"x,y"` com `toFixed(2)`, e os pontos são unidos por espaço no atributo `points` (até 361 pontos por linha).
> 7. **Rótulos e acessibilidade:** formatação compacta em pt-BR no eixo Y (com a correção `minimumFractionDigits: 0`), SAC tracejado (`stroke-dasharray="8 5"`) para não depender só da cor, legenda dentro do SVG, `role="img"` + `aria-labelledby` apontando para `<title>` e `<desc>`, e `<desc>` com os valores do mês do meio.
>
> **Conferência geométrica manual:** no mês 60, o saldo SAC é R$ 50.000, então y = 344 − (50.000/100.000)·324 = **182**; o saldo Price é R$ 63.798,83, então y = 344 − 0,6379883·324 ≈ **137,29**; x = 96 + (60/120)·680 = **436**. São exatamente os pontos `[436, 182]` e `[436, 137.29]` impressos pelo teste.
>
> **Validação numérica com Node:**
>
> ```text
> $ cd "/c/Users/Pichau/AppData/Local/Temp/atv2-eslint" && node --no-warnings validar-amortizacao.mjs
> ```
>
> (Sem `--no-warnings`, o Node também emite `[MODULE_TYPELESS_PACKAGE_JSON] Warning`, porque o `package.json` não declara `"type": "module"` e o arquivo é reinterpretado como ESM. Isso não afeta o resultado.)
>
> <details>
> <summary>Script <code>validar-amortizacao.mjs</code> (temporário, apagado após a execução)</summary>
>
> ```js
> import {
>   taxaMensalEquivalente,
>   parcelaPrice,
>   simular,
>   validarEntradas,
>   formatarMoeda,
> } from "file:///C:/Users/Pichau/Downloads/alex-final/lib/amortizacao.js";
>
> const P = 100000, a = 12, n = 120;
> const r = simular({ principal: P, taxaAnual: a, prazo: n });
> const i = r.taxaMensal;
> const soma = (t, k) => t.reduce((s, l) => s + l[k], 0);
>
> console.log("== Conferência à mão (fórmulas fechadas, independentes das tabelas) ==");
> const iMao = Math.pow(1.12, 1 / 12) - 1;
> const fatorN = Math.pow(1.12, 10);
> const pmtMao = (P * iMao * fatorN) / (fatorN - 1);
> console.log("i = 1,12^(1/12) - 1           =", iMao.toFixed(10));
> console.log("(1+i)^120 = 1,12^10           =", fatorN.toFixed(10));
> console.log("PMT = P·i·(1+i)^n/((1+i)^n-1) =", pmtMao.toFixed(6));
> console.log("SAC 1ª = P/n + P·i            =", (P / n + P * iMao).toFixed(6));
> console.log("SAC última = (P/n)·(1+i)      =", ((P / n) * (1 + iMao)).toFixed(6));
> console.log("SAC juros = i·P·(n+1)/2       =", ((iMao * P * (n + 1)) / 2).toFixed(6));
> console.log("Price juros = n·PMT - P       =", (n * pmtMao - P).toFixed(6));
> const f60 = Math.pow(1.12, 5);
> console.log("Price saldo mês 60 = P(1+i)^60 - PMT((1+i)^60-1)/i =", (P * f60 - (pmtMao * (f60 - 1)) / iMao).toFixed(6));
> console.log("SAC saldo mês 60 = P - 60·P/n =", (P - (60 * P) / n).toFixed(6));
> console.log("Tabela: saldo Price mês 60 =", r_saldo60("price"), "| SAC =", r_saldo60("sac"));
> function r_saldo60(s) { return simular({ principal: P, taxaAnual: a, prazo: n })[s].tabela[59].saldo.toFixed(6); }
>
> console.log("\n== Saída de lib/amortizacao.js ==");
> console.log("taxaMensalEquivalente(12)     =", taxaMensalEquivalente(12).toFixed(10));
> for (const sistema of ["price", "sac"]) {
>   const { tabela, resumo } = r[sistema];
>   const parcelas = tabela.map((l) => l.parcela);
>   const amort = tabela.map((l) => l.amortizacao);
>   console.log(`-- ${sistema.toUpperCase()} --`);
>   console.log("  linhas:", tabela.length, "| saldo final:", tabela.at(-1).saldo, "| saldo mês 119:", tabela[118].saldo.toFixed(6));
>   console.log("  soma amortizações:", soma(tabela, "amortizacao").toFixed(6), "| P - soma:", (P - soma(tabela, "amortizacao")).toExponential(3));
>   console.log("  parcela min/max:", Math.min(...parcelas).toFixed(6), "/", Math.max(...parcelas).toFixed(6));
>   console.log("  amortização min/max:", Math.min(...amort).toFixed(6), "/", Math.max(...amort).toFixed(6));
>   console.log("  1ª:", resumo.primeiraParcela.toFixed(6), "| última:", resumo.ultimaParcela.toFixed(6), "| juros:", resumo.totalJuros.toFixed(6));
>   console.log("  formatado:", formatarMoeda(resumo.primeiraParcela), "|", formatarMoeda(resumo.ultimaParcela), "|", formatarMoeda(resumo.totalJuros));
>   const consistente = tabela.every((l) => Math.abs(l.parcela - l.juros - l.amortizacao) < 1e-9);
>   console.log("  parcela = juros + amortização em todas as linhas:", consistente);
> }
>
> console.log("\n== Diferenças código x conta à mão ==");
> console.log("Price 1ª:", Math.abs(r.price.resumo.primeiraParcela - pmtMao).toExponential(3));
> console.log("Price juros:", Math.abs(r.price.resumo.totalJuros - (n * pmtMao - P)).toExponential(3));
> console.log("SAC juros:", Math.abs(r.sac.resumo.totalJuros - (iMao * P * (n + 1)) / 2).toExponential(3));
>
> console.log("\n== Taxa zero ==");
> const z = simular({ principal: 1200, taxaAnual: 0, prazo: 12 });
> console.log("parcelaPrice(1200, 0, 12) =", parcelaPrice(1200, 0, 12), "| juros Price:", z.price.resumo.totalJuros, "| juros SAC:", z.sac.resumo.totalJuros, "| saldo final:", z.price.tabela.at(-1).saldo, z.sac.tabela.at(-1).saldo);
>
> console.log("\n== Validação ==");
> const casos = [
>   { valor: "100000", taxa: "12", prazo: "120" },
>   { valor: "-500", taxa: "12", prazo: "120" },
>   { valor: "1000,50", taxa: "-1", prazo: "5" },
>   { valor: "", taxa: "abc", prazo: "12.5" },
>   { valor: "1.000,00", taxa: "9,5", prazo: "361" },
>   { valor: "0", taxa: "0", prazo: "360" },
>   { valor: "100.000", taxa: "12.5", prazo: "6" },
>   { valor: "1.000.000,99", taxa: "0,5", prazo: "1.000" },
>   { valor: "10,000.50", taxa: "1e3", prazo: "-12" },
> ];
> for (const c of casos) {
>   const v = validarEntradas(c);
>   console.log(JSON.stringify(c), "->", v.valido ? `válido ${JSON.stringify(v.dados)}` : JSON.stringify(v.erros));
> }
> ```
>
> </details>
>
> Saída literal:
>
> ```text
> == Conferência à mão (fórmulas fechadas, independentes das tabelas) ==
> i = 1,12^(1/12) - 1           = 0.0094887929
> (1+i)^120 = 1,12^10           = 3.1058482083
> PMT = P·i·(1+i)^n/((1+i)^n-1) = 1399.471739
> SAC 1ª = P/n + P·i            = 1782.212627
> SAC última = (P/n)·(1+i)      = 841.240661
> SAC juros = i·P·(n+1)/2       = 57407.197254
> Price juros = n·PMT - P       = 67936.608641
> Price saldo mês 60 = P(1+i)^60 - PMT((1+i)^60-1)/i = 63798.830316
> SAC saldo mês 60 = P - 60·P/n = 50000.000000
> Tabela: saldo Price mês 60 = 63798.830316 | SAC = 50000.000000
>
> == Saída de lib/amortizacao.js ==
> taxaMensalEquivalente(12)     = 0.0094887929
> -- PRICE --
>   linhas: 120 | saldo final: 0 | saldo mês 119: 1386.317261
>   soma amortizações: 100000.000000 | P - soma: -5.821e-11
>   parcela min/max: 1399.471739 / 1399.471739
>   amortização min/max: 450.592445 / 1386.317261
>   1ª: 1399.471739 | última: 1399.471739 | juros: 67936.608641
>   formatado: R$ 1.399,47 | R$ 1.399,47 | R$ 67.936,61
>   parcela = juros + amortização em todas as linhas: true
> -- SAC --
>   linhas: 120 | saldo final: 0 | saldo mês 119: 833.333333
>   soma amortizações: 100000.000000 | P - soma: 0.000e+0
>   parcela min/max: 841.240661 / 1782.212627
>   amortização min/max: 833.333333 / 833.333333
>   1ª: 1782.212627 | última: 841.240661 | juros: 57407.197254
>   formatado: R$ 1.782,21 | R$ 841,24 | R$ 57.407,20
>   parcela = juros + amortização em todas as linhas: true
>
> == Diferenças código x conta à mão ==
> Price 1ª: 5.002e-12
> Price juros: 5.093e-10
> SAC juros: 3.638e-11
>
> == Taxa zero ==
> parcelaPrice(1200, 0, 12) = 100 | juros Price: 0 | juros SAC: 0 | saldo final: 0 0
>
> == Validação ==
> {"valor":"100000","taxa":"12","prazo":"120"} -> válido {"principal":100000,"taxaAnual":12,"prazo":120}
> {"valor":"-500","taxa":"12","prazo":"120"} -> {"valor":"O valor do empréstimo deve ser maior que zero; valores negativos não são permitidos."}
> {"valor":"1000,50","taxa":"-1","prazo":"5"} -> {"taxa":"A taxa de juros não pode ser negativa.","prazo":"O prazo deve estar entre 6 e 360 meses (30 anos)."}
> {"valor":"","taxa":"abc","prazo":"12.5"} -> {"valor":"Informe o valor do empréstimo.","taxa":"Use apenas números, com vírgula para as casas decimais (ex.: 12 ou 12,5).","prazo":"O prazo deve ser um número inteiro de meses, sem casas decimais."}
> {"valor":"1.000,00","taxa":"9,5","prazo":"361"} -> {"prazo":"O prazo deve estar entre 6 e 360 meses (30 anos)."}
> {"valor":"0","taxa":"0","prazo":"360"} -> {"valor":"O valor do empréstimo deve ser maior que zero; valores negativos não são permitidos."}
> {"valor":"100.000","taxa":"12.5","prazo":"6"} -> válido {"principal":100000,"taxaAnual":12.5,"prazo":6}
> {"valor":"1.000.000,99","taxa":"0,5","prazo":"1.000"} -> {"prazo":"O prazo deve estar entre 6 e 360 meses (30 anos)."}
> {"valor":"10,000.50","taxa":"1e3","prazo":"-12"} -> {"valor":"Use apenas números, com vírgula para os centavos (ex.: 150000, 150000,50 ou 150.000,50).","taxa":"Use apenas números, com vírgula para as casas decimais (ex.: 12 ou 12,5).","prazo":"O prazo deve estar entre 6 e 360 meses (30 anos)."}
> ```
>
> **Conclusões:** o saldo final é 0 nos dois sistemas; a soma das amortizações é P (diferença de −5,8e−11 na Price, 0 no SAC); a parcela Price é constante (mín = máx = 1.399,471739); a amortização SAC é constante (mín = máx = 833,333333); e os valores das tabelas coincidem com as formas fechadas e a conta à mão (diferenças ≤ 5,1e−10). Com taxa 0, Price e SAC dão parcela P/n e juros 0.

## 4. DECLARAÇÃO DE INTEGRIDADE ACADÊMICA

Declaro que a descrição acima representa com precisão a extensão do uso de ferramentas de IA na elaboração desta atividade, assumindo integral responsabilidade técnica e conceitual sobre todo o código-fonte entregue.

**Assinatura do Estudante:** Christian de Oliveira Silva