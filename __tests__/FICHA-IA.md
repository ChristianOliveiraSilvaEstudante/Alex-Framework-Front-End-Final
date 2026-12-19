# FICHA DE AUDITORIA E DECLARAÇÃO DE USO DE IA GENERATIVA

**Unidade Curricular:** Frameworks Front-End — IFMS Campus Três Lagoas
**Atividade Prática Correspondente:** Atividade nº [ 8 ] — Suíte de Testes Automatizados com Jest e React Testing Library
**Estudante:** Christian de Oliveira Silva
**R.A.:** 13676 **Data de Conclusão:** 18/12/2026

**Ferramenta(s) de IA Utilizada(s):**

- [ ] ChatGPT (OpenAI)
- [ ] GitHub Copilot
- [x] Claude (Anthropic)
- [ ] Gemini (Google)
- [x] Cursor AI
- [ ] Outra: _______________________

**Versão/Modelo Específico do Sistema:** Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 8)

## 1. HISTÓRICO CRONOLÓGICO DE PROMPTS UTILIZADOS

(Transcrição literal de todos os comandos, instruções de sistema e réplicas fornecidos à ferramenta)

- **Prompt 1 (Contextualização inicial):** (com o PDF `lista-atividades-praticas-frameworks-frontend.pdf` anexado — na época esse PDF estava na raiz do projeto; depois foi movido para `docs/enunciado.pdf`) "@lista-atividades-praticas-frameworks-frontend.pdf  leia a atividade, entenda o que é pra ser feita e faça um planejamento pensando no modelo de respostas de IA q o professor pediu, enquanto isso eu vou criando o repo e passar para vc inserir no rmeote do git local"

- **Prompt 2 (Geração de lógica de código):** mensagens do estudante ao agente coordenador:
  - "perfeito, faça"
  - "eu fiz melhor, coloquei em modo multitask, pense em o que vc pode executar em paralelo, cada atividade poderia ser um agente? se sim, faça."

  A partir delas, o agente coordenador delegou a seguinte **instrução ao subagente da Atividade 8** (transcrição literal e completa):

````text
Você implementa a ATIVIDADE 8 de um caderno de atividades de Next.js (disciplina Frameworks Front-End, IFMS). Outros 9 agentes estão trabalhando EM PARALELO no mesmo diretório, cada um numa atividade diferente.

## Projeto (já configurado)
- Caminho: C:\Users\Pichau\Downloads\alex-final (shell bash no Windows; use /c/Users/Pichau/Downloads/alex-final no bash).
- Next.js 15.5.31 (App Router), React 19.1, JavaScript (sem TypeScript), Tailwind v4, alias `@/*` para a raiz.
- `app/layout.js` já tem navegação e `<main>`; `app/globals.css` define `:focus-visible` e as classes `.btn`, `.btn-primario`, `.campo` (com estilo para `[aria-invalid="true"]`) e `.cartao`. Use essas classes + Tailwind.
- Enunciado completo em docs/enunciado.pdf. Modelo da ficha em docs/FICHA-IA-MODELO.md. Prompts literais do estudante em docs/PROMPTS-DO-ESTUDANTE.md.
- Jest 29 + jest-environment-jsdom + @testing-library/react 16 + @testing-library/jest-dom + @testing-library/user-event 14 já instalados. `jest.config.js` (usa next/jest, testEnvironment jsdom, setupFilesAfterEnv jest.setup.js, moduleNameMapper @/) e `jest.setup.js` (importa @testing-library/jest-dom) já existem. Script `npm test` = `jest`.

## Regras de convivência (obrigatórias)
- Crie/edite SOMENTE os arquivos da sua atividade (listados abaixo). NÃO edite package.json, package-lock.json, app/layout.js, app/globals.css, app/page.js, lib/atividades.js, next.config.mjs, eslint configs nem arquivos de outras atividades. Não instale pacotes. EXCEÇÃO: você é o dono de jest.config.js e jest.setup.js e pode corrigi-los se o Jest não funcionar (ex.: se a versão instalada do jest-dom exigir outro import, use o import correto). Se faltar um pacote, NÃO instale: relate no retorno.
- NÃO rode comandos git que alterem estado (add, commit, stash, checkout, reset). Um agente de integração fará os commits depois.
- NÃO rode `next build` nem `next dev` (há agentes em paralelo usando a mesma pasta .next). Rode o Jest só no seu teste: `npx jest __tests__/AvaliacaoRubrica.test.jsx` (configure o jest para ignorar `.next/` e `node_modules/` se necessário). Lint com `npx eslint <seus arquivos>`.
- Textos da interface em português do Brasil. Identificadores em português, coerentes com o enunciado. Comentários só quando necessários.

## Requisitos da Atividade 8 — Suíte de Testes Automatizados com Jest e React Testing Library
Local: `components/AvaliacaoRubrica.jsx` e `__tests__/AvaliacaoRubrica.test.jsx` (+ `app/rubrica/page.js` que exibe o componente — a rota /rubrica já está no menu).
- Componente ('use client'): três critérios com inputs de 0 a 10 — Domínio do Conteúdo (peso 4), Clareza da Apresentação (peso 3), Qualidade do Artefato (peso 3). Cada input com <label> associado. A média ponderada é calculada automaticamente na tela (ex.: formatada com 1–2 casas) com mensagem 'Aprovado' (>= 6.0) ou 'Reprovado' (< 6.0). O resultado fica numa região com role="status" (aria-live polite). Valores fora do intervalo (ex.: 11 ou negativo) ficam bloqueados: o input recebe aria-invalid="true", aparece mensagem de erro com role="alert" ligada por aria-describedby, e a média/situação não é calculada enquanto houver erro.
- Exatamente estes 6 testes (pode agrupar em describe): 1) renderização inicial zerada; 2) cálculo correto da média ponderada após preenchimento; 3) 'Aprovado' com nota limítrofe 6.0; 4) 'Reprovado' com nota abaixo de 6.0; 5) bloqueio e mensagem de erro para valores fora do intervalo (11 e negativo); 6) acessibilidade: o resultado possui role='status' ou role='alert'. Use apenas seletores acessíveis (getByRole, getByLabelText, findByRole) — sem getByText genérico nem busca por classe CSS — e `userEvent.setup()` com await (testes assíncronos).

## Ficha de IA (obrigatória — sem ela a atividade vale zero)
Crie `__tests__/FICHA-IA.md` seguindo EXATAMENTE as seções de docs/FICHA-IA-MODELO.md (certifique-se de que o Jest não tenta rodar .md — ele não roda por padrão):
- Nome, R.A., data e assinatura ficam em branco (____). Ferramentas: Claude (Anthropic) e Cursor AI marcados. Modelo: "Claude Opus 5.5 no Cursor (modo Multitask: agente coordenador + subagente da Atividade 8)".
- Seção 1: Prompt 1 = transcrição literal do prompt 1 de docs/PROMPTS-DO-ESTUDANTE.md. Prompt 2 = transcrição literal dos prompts 3 e 4 do estudante + transcrição LITERAL e COMPLETA deste texto que você recebeu (em bloco de código), identificado como "instrução delegada pelo agente coordenador ao subagente". Prompt 3 = refinamentos/depurações que REALMENTE aconteceram (ex.: falha de teste ou erro de config com a mensagem literal e o que foi corrigido). Se não houve, diga isso com honestidade. Não invente prompts nem erros.
- Seção 2: intervalos de linhas REAIS dos arquivos finais. A tabela de autoria manual do estudante fica para ele preencher.
- Seção 3a/3b: só o que realmente aconteceu e foi verificado. Cole a saída do `npx jest` com os 6 testes passando. Pendências de navegador → "pendente: verificação pelo agente de integração".
- Exigência específica desta atividade: descrever os prompts usados para formular os testes assíncronos e os seletores acessíveis (getByRole, getByLabelText), e indicar se foi preciso corrigir seletores frágeis (getByText genérico, classe CSS). Audite com `rg -n "getByText|querySelector|className" __tests__` e cole o resultado. Faça também um teste de sanidade: quebre temporariamente o peso no componente, rode o Jest e confirme que o teste 2 falha, depois restaure (registre a saída).

## Retorno
Responda com: arquivos criados/alterados, verificações executadas e resultados, e pendências para o agente de integração.
````

- **Prompt 3 (Depuração de erro / Refinamento):** não houve nenhum prompt adicional do estudante nem do coordenador para esta atividade. Os refinamentos abaixo foram feitos pelo próprio subagente durante a execução da instrução acima:
  1. **Erros no primeiro rascunho do teste, corrigidos antes da primeira execução.** No teste 4 o rascunho continha a asserção sem sentido `expect(resultado).not.toHaveTextContent(/aprovado/i.source.replace("", "^"));`, que foi trocada por `expect(resultado).not.toHaveTextContent("Situação: Aprovado");`. No teste 5 o valor esperado após corrigir as notas estava errado (`"Média ponderada: 3,80"`); o cálculo correto é (8×4 + 7×3 + 0×3) / 10 = 5,30, e o valor foi trocado para `"Média ponderada: 5,30"`. Depois disso, a primeira execução do Jest já passou nos 6 testes.
  2. **ESLint ignorando arquivos `.jsx`.** `npx eslint components/AvaliacaoRubrica.jsx __tests__/AvaliacaoRubrica.test.jsx app/rubrica/page.js` retornou literalmente:
     ```
     C:\Users\Pichau\Downloads\alex-final\__tests__\AvaliacaoRubrica.test.jsx
       0:0  warning  File ignored because no matching configuration was supplied

     C:\Users\Pichau\Downloads\alex-final\components\AvaliacaoRubrica.jsx
       0:0  warning  File ignored because no matching configuration was supplied

     ✖ 2 problems (0 errors, 2 warnings)
     ```
     O `eslint.config.mjs` do projeto (que esta atividade não pode editar) não inclui `**/*.jsx`. Para lintar de verdade, foi usada uma configuração temporária fora do repositório (`$TMP/eslint-ativ8.config.mjs`, apagada em seguida) contendo `import base from "file:///C:/Users/Pichau/Downloads/alex-final/eslint.config.mjs"; export default [...base, { files: ["**/*.jsx"] }];`. Com ela, o ESLint terminou com 0 erros e 0 avisos, e `--print-config` confirmou que as regras `react-hooks/rules-of-hooks` e `@next/next/no-img-element` estavam ativas no `.jsx`.
  3. **Configuração do Jest.** Nenhuma alteração foi necessária: a versão instalada `@testing-library/jest-dom@8.0.0` aceita o `import "@testing-library/jest-dom";` já presente em `jest.setup.js`, e o `next/jest` já ignora `node_modules/` e `.next/` (`npx jest --listTests` listou apenas `__tests__\AvaliacaoRubrica.test.jsx` e nenhum `.md`).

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
| `components/AvaliacaoRubrica.jsx` | 1 a 15 | Diretiva `'use client'`, imports, critérios com pesos (4, 3, 3), limites 0–10, média de aprovação 6 e estado inicial zerado |
| `components/AvaliacaoRubrica.jsx` | 17 a 26 | `validarNota`: rejeita campo vazio e valores fora de 0–10 |
| `components/AvaliacaoRubrica.jsx` | 28 a 40 | `calcularMediaPonderada` (soma ponderada ÷ soma dos pesos, arredondada a 2 casas) e formatador `pt-BR` |
| `components/AvaliacaoRubrica.jsx` | 42 a 55 | Componente: estado das notas, erros derivados, bloqueio da média quando há erro, situação Aprovado/Reprovado |
| `components/AvaliacaoRubrica.jsx` | 57 a 94 | Formulário com `<label htmlFor>`, `input type="number"`, `aria-invalid`, `aria-describedby` e mensagem `role="alert"` |
| `components/AvaliacaoRubrica.jsx` | 96 a 122 | Região de resultado `role="status"` / `aria-live="polite"` / `aria-atomic`, nomeada pelo título "Resultado" |
| `__tests__/AvaliacaoRubrica.test.jsx` | 1 a 24 | Imports e utilitários `obterCampos` (getByLabelText), `preencherNotas` (userEvent `clear` + `type` com await) e `obterResultado` (getByRole status) |
| `__tests__/AvaliacaoRubrica.test.jsx` | 27 a 37 | Teste 1 — renderização inicial zerada |
| `__tests__/AvaliacaoRubrica.test.jsx` | 39 a 47 | Teste 2 — média ponderada 8/7/5 = 6,80 |
| `__tests__/AvaliacaoRubrica.test.jsx` | 49 a 59 | Teste 3 — limítrofe 9/3/5 = 6,00 → Aprovado |
| `__tests__/AvaliacaoRubrica.test.jsx` | 61 a 71 | Teste 4 — 5,9/6/6 = 5,96 → Reprovado |
| `__tests__/AvaliacaoRubrica.test.jsx` | 73 a 97 | Teste 5 — 11 e −1 bloqueados com `aria-invalid`, `role="alert"` e descrição acessível; média volta após correção |
| `__tests__/AvaliacaoRubrica.test.jsx` | 99 a 110 | Teste 6 — resultado em `role="status"` com `aria-live="polite"` |
| `app/rubrica/page.js` | 1 a 20 | Página (Server Component) da rota `/rubrica` que exibe o componente |

**Blocos/Funções de autoria EXCLUSIVA e MANUAL do estudante:**

| Arquivo | Linhas | Descrição |
| ------- | ------ | --------- |
| — | — | Nenhum bloco de autoria exclusivamente manual; todo o código foi gerado pela IA e revisado pelo estudante. |

## 3. RELATÓRIO DE AUDITORIA E VALIDAÇÃO TÉCNICA DO ESTUDANTE

**a) A ferramenta de IA sugeriu algum código defasado, com erros de sintaxe ou baseado na biblioteca antiga (Page Router em vez de App Router)?**

- [x] Sim
- [ ] Não

Caso afirmativo, qual foi o erro gerado e como você realizou a correção manual?

> Não houve código defasado nem de Pages Router: a página está em `app/rubrica/page.js` (App Router), o componente usa `'use client'` e os testes usam a API atual (`userEvent.setup()` do user-event 14, `render`/`screen` do RTL 16). Houve, porém, dois erros de lógica no primeiro rascunho do teste, sem erro de sintaxe: uma asserção sem sentido no teste 4 (`/aprovado/i.source.replace("", "^")`) e o valor esperado errado `3,80` (o correto é `5,30`) no teste 5. Os dois foram corrigidos pelo próprio subagente antes da primeira execução, como descrito no Prompt 3. O estudante deve revisar essa correção.

**b) Como você verificou empiricamente que o código gerado atende a todos os requisitos técnicos e de acessibilidade solicitados na atividade?**

> 1. **Jest:** `npx jest __tests__/AvaliacaoRubrica.test.jsx` com os 6 testes passando (saída final, após o teste de sanidade):
>
> ```
> PASS __tests__/AvaliacaoRubrica.test.jsx
>   AvaliacaoRubrica
>     √ 1) renderiza os três critérios zerados e a média inicial 0,00 (115 ms)
>     √ 2) calcula a média ponderada com pesos 4, 3 e 3 após o preenchimento (351 ms)
>     √ 3) exibe 'Aprovado' com a nota limítrofe 6,0 (330 ms)
>     √ 4) exibe 'Reprovado' com nota abaixo de 6,0 (354 ms)
>     √ 5) bloqueia o cálculo e mostra erro para valores fora do intervalo (11 e negativo) (500 ms)
>     √ 6) o resultado fica numa região acessível com role='status' e aria-live (416 ms)
>
> Test Suites: 1 passed, 1 total
> Tests:       6 passed, 6 total
> Snapshots:   0 total
> Time:        3.513 s, estimated 4 s
> Ran all test suites matching /__tests__\\AvaliacaoRubrica.test.jsx/i.
> jest exit: 0
> ```
>
> (O Node 22 também imprime o aviso `[DEP0040] DeprecationWarning: The punycode module is deprecated`, vindo das dependências do jsdom; ele não afeta os testes.)
>
> 2. **Teste de sanidade (mutação):** o peso de Domínio do Conteúdo foi trocado temporariamente de `peso: 4` para `peso: 3` em `components/AvaliacaoRubrica.jsx`. O teste 2 falhou como esperado (e também os testes 3, 4 e 5, que dependem dos pesos):
>
> ```
> FAIL __tests__/AvaliacaoRubrica.test.jsx
>   AvaliacaoRubrica
>     √ 1) renderiza os três critérios zerados e a média inicial 0,00 (187 ms)
>     × 2) calcula a média ponderada com pesos 4, 3 e 3 após o preenchimento (373 ms)
>     × 3) exibe 'Aprovado' com a nota limítrofe 6,0 (327 ms)
>     × 4) exibe 'Reprovado' com nota abaixo de 6,0 (376 ms)
>     × 5) bloqueia o cálculo e mostra erro para valores fora do intervalo (11 e negativo) (474 ms)
>     √ 6) o resultado fica numa região acessível com role='status' e aria-live (395 ms)
>
>   ● AvaliacaoRubrica › 2) calcula a média ponderada com pesos 4, 3 e 3 após o preenchimento
>
>     expect(element).toHaveTextContent()
>
>     Expected element to have text content:
>       Média ponderada: 6,80
>     Received:
>       ResultadoMédia ponderada: 6,67Situação: Aprovado
>
> Test Suites: 1 failed, 1 total
> Tests:       4 failed, 2 passed, 6 total
> ```
>
> Em seguida o peso foi restaurado para `4` e a suíte voltou a passar (saída do item 1).
>
> 3. **Lint:** ESLint com as regras `next/core-web-vitals` nos três arquivos: 0 erros e 0 avisos (ver Prompt 3, item 2).
>
> 4. **Acessibilidade coberta pelos testes:** os campos são encontrados pelo nome do `<label>` (`getByLabelText`), o que prova a associação label↔input. O campo inválido recebe `aria-invalid="true"`, o erro aparece com `role="alert"` e é a descrição acessível do campo (`toHaveAccessibleDescription`, que prova o vínculo por `aria-describedby`). O resultado é uma região `role="status"` com `aria-live="polite"` e nome acessível "Resultado".
>
> 5. **Verificação pelo agente de integração (18/12/2026):**
>    - `npx eslint .` no projeto inteiro (agora incluindo `components/AvaliacaoRubrica.jsx` e `__tests__/AvaliacaoRubrica.test.jsx`): 0 erros e 0 avisos.
>    - `npm test` na raiz:
>
>      ```text
>      PASS __tests__/AvaliacaoRubrica.test.jsx
>        AvaliacaoRubrica
>          √ 1) renderiza os três critérios zerados e a média inicial 0,00 (97 ms)
>          √ 2) calcula a média ponderada com pesos 4, 3 e 3 após o preenchimento (339 ms)
>          √ 3) exibe 'Aprovado' com a nota limítrofe 6,0 (343 ms)
>          √ 4) exibe 'Reprovado' com nota abaixo de 6,0 (341 ms)
>          √ 5) bloqueia o cálculo e mostra erro para valores fora do intervalo (11 e negativo) (484 ms)
>          √ 6) o resultado fica numa região acessível com role='status' e aria-live (396 ms)
>
>      Test Suites: 1 passed, 1 total
>      Tests:       6 passed, 6 total
>      ```
>
>    - `npm run build` sem erros, e `curl` em `/rubrica` (com `npm run start`) devolveu `200`.
>    - **Navegador** (Playwright em Chromium headless, teclas reais): a página mostrou os três campos `type="number"` com `min=0` e `max=10` ("Domínio do Conteúdo (peso 4)", "Clareza da Apresentação (peso 3)", "Qualidade do Artefato (peso 3)") e a região `role="status"` com `aria-live="polite"`, que começou com "Média ponderada: 0,00 / Situação: Reprovado".
>    - Com o foco no primeiro campo, foram digitados "8", Tab, "6", Tab, "5". O primeiro campo já tinha "0", então ficou "80", e o status passou a "Média ponderada: — (corrija as notas inválidas para calcular a média)". Isso confirmou a validação fora do intervalo também no navegador. O foco percorreu os campos em ordem, com `:focus-visible`.
>    - Corrigido o primeiro campo para 8, o status mostrou "Média ponderada: 6,50 / Situação: Aprovado" ((8×4 + 6×3 + 5×3) / 10 = 6,5), sem nenhum `aria-invalid`.
>    - O console não registrou nenhum erro.
>    - **Lighthouse 12.8.2 Accessibility** (`npx --yes lighthouse http://localhost:3000/rubrica --only-categories=accessibility --chrome-flags="--headless=new"`): nota **100**, nenhuma auditoria reprovada.
>    - Pendente para o estudante: ouvir com um leitor de tela (NVDA etc.) o anúncio da região `aria-live`, o que o agente não tem como verificar.

### Exigência específica de documentação desta atividade

> **Prompts usados para formular os testes assíncronos e os seletores acessíveis.** A orientação veio da instrução delegada (Prompt 2), literalmente: *"Use apenas seletores acessíveis (getByRole, getByLabelText, findByRole) — sem getByText genérico nem busca por classe CSS — e `userEvent.setup()` com await (testes assíncronos)."* e *"6) acessibilidade: o resultado possui role='status' ou role='alert'."* Não houve outro prompt sobre testes. Com isso, o subagente:
>
> - criou `const user = userEvent.setup()` em cada teste com interação e usou `await user.clear(...)` / `await user.type(...)` em funções de teste `async`;
> - localizou os inputs só por `getByLabelText(/domínio do conteúdo/i)` etc. e conferiu a quantidade por `getAllByRole("spinbutton")`;
> - localizou o resultado por `getByRole("status", { name: /resultado/i })` e o título interno por `within(resultado).getByRole("heading", ...)`;
> - localizou o erro por `await screen.findByRole("alert")` / `getAllByRole("alert")` e verificou sua ausência com `queryByRole("alert")`;
> - verificou textos só como asserção (`toHaveTextContent`) sobre elementos já obtidos por papel ARIA, nunca como seletor.
>
> **Correção de seletores frágeis.** Não foi preciso corrigir: a IA não chegou a sugerir `getByText` genérico, `querySelector` nem busca por classe CSS nos testes. Auditoria executada:
>
> ```
> $ rg -n "getByText|querySelector|className" __tests__
> rg exit: 1
> ```
>
> (Saída vazia e código de saída 1 do ripgrep = nenhuma ocorrência. Esse comando foi rodado antes de esta ficha existir. Depois de criada, a própria `FICHA-IA.md` passa a aparecer no resultado, porque cita esses termos ao documentar a auditoria. Por isso a auditoria foi repetida restrita ao código de teste, e o resultado continuou vazio:)
>
> ```
> $ rg -n "getByText|querySelector|className" __tests__ --glob '*.jsx'
> rg exit: 1
> ```

## 4. DECLARAÇÃO DE INTEGRIDADE ACADÊMICA

Declaro que a descrição acima representa com precisão a extensão do uso de ferramentas de IA na elaboração desta atividade, assumindo integral responsabilidade técnica e conceitual sobre todo o código-fonte entregue.

**Assinatura do Estudante:** Christian de Oliveira Silva