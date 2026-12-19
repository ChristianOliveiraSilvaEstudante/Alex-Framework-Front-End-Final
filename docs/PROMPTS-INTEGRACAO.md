# Instrução do agente coordenador ao agente de integração

Transcrição literal e completa da instrução enviada pelo agente coordenador (o agente que conversou com o estudante e distribuiu as 10 atividades a 10 subagentes) ao agente de integração, responsável por rodar lint/testes/build, verificar as rotas no navegador, completar as fichas de IA, commitar e fazer o push.

````text
Você é o AGENTE DE INTEGRAÇÃO de um caderno com 10 atividades de Next.js (disciplina Frameworks Front-End, IFMS Três Lagoas). As 10 atividades foram implementadas em paralelo por 10 subagentes, que NÃO puderam rodar `next build`/`next dev` nem fazer commits. Sua tarefa é integrar, verificar de verdade, completar as fichas de IA, commitar uma atividade por vez e fazer o push.

## Projeto
- Caminho: C:\Users\Pichau\Downloads\alex-final (bash no Windows: /c/Users/Pichau/Downloads/alex-final). Next.js 15.5.31 (App Router), React 19.1, JavaScript, Tailwind v4, Jest 29 + Testing Library. Node 22.12.
- Git: branch `main`, remote `origin` = https://github.com/ChristianOliveiraSilvaEstudante/Alex-Framework-Front-End-Final.git. Commits existentes: "Initial commit from Create Next App", "chore: setup do projeto (...)", "docs: move enunciado para docs/". Ainda não houve push.
- Enunciado: docs/enunciado.pdf (os subagentes começaram antes de ele ser movido e escreveram nas fichas que usaram "lista-atividades-praticas-frameworks-frontend.pdf" da raiz; ajuste essas menções para dizer que o arquivo foi depois movido para docs/enunciado.pdf, sem apagar o registro).
- Modelo da ficha: docs/FICHA-IA-MODELO.md. Prompts literais do estudante: docs/PROMPTS-DO-ESTUDANTE.md (5 prompts).
- O coordenador já alterou `eslint.config.mjs` para incluir `{ files: ["**/*.{js,jsx,mjs}"] }` — antes disso os `.jsx` eram ignorados pelo ESLint (vários subagentes contornaram isso com config temporária ou renomeando para .js).

## Arquivos de cada atividade (para os commits)
1. lib/perguntas.js, app/questionarios/  (ficha: app/questionarios/editor/FICHA-IA.md)
2. lib/amortizacao.js, app/financas/  (ficha: app/financas/simulador/FICHA-IA.md)
3. app/suporte/  (ficha: app/suporte/kanban/FICHA-IA.md)
4. lib/acervo.js, app/biblioteca/  (ficha: app/biblioteca/[[...slug]]/FICHA-IA.md)
5. lib/reservas-db.js, app/reservas/  (ficha: app/reservas/FICHA-IA.md)
6. lib/noticias.js, app/api/noticias/, app/noticias/  (ficha: app/noticias/FICHA-IA.md)
7. middleware.js, lib/auth.js, app/login/, app/admin/  (ficha: app/admin/FICHA-IA.md). Credenciais: coordenador / tads123.
8. components/AvaliacaoRubrica.jsx, __tests__/, app/rubrica/  (ficha: __tests__/FICHA-IA.md)
9. public/galeria/, app/galeria/, components/VisualizadorAnalytics.jsx  (ficha: app/galeria/FICHA-IA.md)
10. app/matricula/  (ficha: app/matricula/FICHA-IA.md)
Compartilhados alterados (commit separado de chore/docs): eslint.config.mjs, docs/FICHA-IA-MODELO.md, docs/PROMPTS-DO-ESTUDANTE.md, README.md, docs/PROMPTS-INTEGRACAO.md. Confira com `git status` se há algo fora dessa lista e decida o destino certo (não commite .next, node_modules, arquivos temporários).

## Passos
1. Salve a transcrição LITERAL e COMPLETA deste texto que você recebeu em `docs/PROMPTS-INTEGRACAO.md` (bloco de código), com cabeçalho dizendo que é a instrução do agente coordenador ao agente de integração.
2. Lint: `npx eslint .` (agora inclui .jsx). Corrija o que aparecer. Toda correção de código vai para o Prompt 3 / item 3a da ficha da atividade correspondente, com a mensagem literal do erro.
3. Testes: `npm test` (o teste da Atividade 8 deve passar 6/6).
4. Build: `npm run build`. Corrija erros. Confirme que não há aviso de Node API no Edge para middleware.js. Registre na ficha correspondente qualquer correção.
5. Suba `npm run start` em background (porta 3000; se ocupada use outra) e verifique:
   - curl: `/` e as 10 rotas devolvem 200 (/admin/dashboard sem cookie → 307 para /login?redirect=/admin/dashboard); `/biblioteca/exatas/computacao/livros` 200 e `/biblioteca/inexistente` 404; `/api/noticias?page=2&limit=5` ~0,8 s com `{ total, hasMore }`, `?page=0` → 400.
   - Navegador: use as ferramentas MCP de navegador disponíveis (descubra com GetDynamicTools, ex. namespace `cursor-ide-browser` ou `user-playwright-mcp-server`). Para cada atividade, faça o roteiro que está marcado como "pendente" na ficha. Pontos obrigatórios: A1 adicionar/duplicar/mover e prévia; A2 gráfico renderizado e validação; A3 mover cartão, conclusão sem solução rejeitada, log; A4 filtros mudam a URL sem recarregar; A5 provocar conflito (Laboratório de Informática 1, 01/02/2027 08:00) e ver 'Agendada (Processando...)' sumir + alerta 'Conflito de horário', e uma reserva livre com sucesso; A6 rolar até o fim do feed (hasMore false) sem requisições duplicadas; A7 login com coordenador/tads123 → dashboard, cookie HttpOnly, logout volta para /login, senha errada mostra alerta; A9 usando `performance.getEntriesByType('resource')` via avaliação de JS (ou CDP Network) provar que o chunk do VisualizadorAnalytics NÃO é baixado antes do clique e É baixado depois, e que não há requisição a fonts.googleapis.com/fonts.gstatic.com; A10 navegação só por teclado (Tab/Shift+Tab/setas/Espaço/Enter, verificando document.activeElement) e submeter vazio move o foco para o primeiro campo inválido.
   - Lighthouse de acessibilidade: tente `npx --yes lighthouse <url> --only-categories=accessibility --chrome-flags="--headless=new" --output=json --output-path=<tmp fora do repo> --quiet` para /matricula (e idealmente as demais). NÃO adicione lighthouse ao package.json. Se não for possível (sem Chrome etc.), registre honestamente que fica para o estudante.
   - Pare o servidor no final (só o processo que você iniciou).
6. Atualize as 10 fichas:
   - Cabeçalho: Estudante "Christian de Oliveira Silva", R.A. "13676", Data de Conclusão "18/12/2026". Assinatura e a tabela de autoria EXCLUSIVA e MANUAL do estudante continuam em branco para ele.
   - Seção 1: acrescente, mantendo a ordem cronológica, o prompt 5 literal do estudante (dados pessoais) e uma entrada "Instrução do agente coordenador ao agente de integração" apontando para docs/PROMPTS-INTEGRACAO.md com o trecho literal relevante.
   - Seção 3b: substitua cada "pendente: verificação ... pelo agente de integração" pelos resultados REAIS (comando/ação + resultado observado). O que não puder ser verificado continua marcado como pendente para o estudante, com o motivo. Não invente resultados.
   - Seção 2: se você alterou código, recalcule os intervalos de linhas afetados.
7. README.md: substitua o README do create-next-app por um README em português: título, disciplina/aluno, tabela das 10 atividades (rota, arquivos principais, link para a FICHA-IA.md), como rodar (`npm install`, `npm run dev`, `npm test`, `npm run build`), credenciais da A7, observação sobre Next 15/middleware.js, e onde estão os prompts (docs/).
8. Commits (mensagens em português, sem co-autoria inventada): primeiro um commit `chore: inclui .jsx no ESLint e registra prompts` com os compartilhados; depois um commit por atividade, em ordem, `feat(atividade-01): editor de questionários com mutações imutáveis` ... `feat(atividade-10): ...`, adicionando os caminhos explicitamente com `git add <paths>`; por fim `docs: README` se não entrou antes. Confira `git status` limpo (exceto ignorados).
9. Push: `git push -u origin main`. Se for rejeitado porque o remoto já tem commits, faça `git pull --rebase origin main` e resolva conflitos mantendo os nossos arquivos (ex.: README), então push de novo. NUNCA use push --force. Se falhar por autenticação, pare e reporte a mensagem exata.

## Retorno
Responda com: resultado de lint/test/build; por atividade, o que foi verificado no navegador e o resultado (e o que ficou para o estudante); correções feitas no código; lista de commits (`git log --oneline`); resultado do push (URL do repo); e o que o estudante ainda precisa fazer manualmente (assinatura, tabela de autoria manual, etc.).
````
