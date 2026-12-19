# Caderno de Atividades Práticas — Next.js

Unidade Curricular **Frameworks Front-End** — IFMS Campus Três Lagoas (TADS).
Estudante: **Christian de Oliveira Silva** — R.A. **13676**.

Dez atividades práticas feitas com Next.js 15 (App Router), React 19, JavaScript, Tailwind CSS v4 e Jest + Testing Library. Cada atividade tem a sua **Ficha de Auditoria e Declaração de Uso de IA Generativa** (`FICHA-IA.md`) na própria pasta.

## Atividades

| Nº | Atividade | Rota | Arquivos principais | Ficha de IA |
| -- | --------- | ---- | ------------------- | ----------- |
| 1 | Editor de Questionários com renderização condicional declarativa | `/questionarios/editor` | `app/questionarios/editor/page.js`, `lib/perguntas.js` | [FICHA-IA.md](app/questionarios/editor/FICHA-IA.md) |
| 2 | Simulador de Empréstimos Price x SAC | `/financas/simulador` | `app/financas/simulador/` (`Simulador.js`, `GraficoSaldo.jsx`, `TabelaDetalhada.js`), `lib/amortizacao.js` | [FICHA-IA.md](app/financas/simulador/FICHA-IA.md) |
| 3 | Kanban de Atendimento com máquina de estados | `/suporte/kanban` | `app/suporte/kanban/` (`QuadroKanban.js`, `CartaoChamado.js`, `LogTransicoes.js`, `TesteTransicao.js`) | [FICHA-IA.md](app/suporte/kanban/FICHA-IA.md) |
| 4 | Catálogo Hierárquico com catch-all opcional e filtros na URL | `/biblioteca/[[...slug]]` | `app/biblioteca/[[...slug]]/page.js`, `FiltrosAcervo.js`, `TrilhaNavegacao.js`, `lib/acervo.js` | [FICHA-IA.md](app/biblioteca/%5B%5B...slug%5D%5D/FICHA-IA.md) |
| 5 | Reserva de Salas com Server Actions, `useOptimistic` e `revalidateTag` | `/reservas` | `app/reservas/` (`actions.js`, `FormularioReserva.js`), `lib/reservas-db.js` | [FICHA-IA.md](app/reservas/FICHA-IA.md) |
| 6 | Feed de Notícias com rolagem infinita | `/noticias` e `/api/noticias` | `app/noticias/useInfiniteScroll.js`, `FeedInfinito.jsx`, `app/api/noticias/route.js`, `lib/noticias.js` | [FICHA-IA.md](app/noticias/FICHA-IA.md) |
| 7 | Central Administrativa com middleware e cookie HttpOnly | `/login` e `/admin/dashboard` | `middleware.js`, `lib/auth.js`, `app/login/`, `app/admin/` | [FICHA-IA.md](app/admin/FICHA-IA.md) |
| 8 | Avaliação por Rubricas com testes automatizados | `/rubrica` | `components/AvaliacaoRubrica.jsx`, `__tests__/AvaliacaoRubrica.test.jsx`, `app/rubrica/page.js` | [FICHA-IA.md](__tests__/FICHA-IA.md) |
| 9 | Galeria Multimídia com `next/image`, `next/font` e `next/dynamic` | `/galeria` | `app/galeria/` (`page.js`, `BotaoAnalytics.jsx`, `fotos.js`), `components/VisualizadorAnalytics.jsx`, `public/galeria/` | [FICHA-IA.md](app/galeria/FICHA-IA.md) |
| 10 | Formulário de Matrícula acessível (ARIA e foco programático) | `/matricula` | `app/matricula/FormularioMatricula.jsx`, `validacao.js` | [FICHA-IA.md](app/matricula/FICHA-IA.md) |

## Layout e tema

- **Painel (`/`):** indicadores e cartões das atividades, agrupados por tema.
- **Barra lateral** (telas a partir de 1024 px): navegação agrupada, com a atividade atual destacada (`components/layout/BarraLateral.jsx`).
- **Cabeçalho:** trilha da página, menu dropdown "Atividades" e botão de modo escuro (`components/layout/Cabecalho.jsx`, `MenuAtividades.jsx`, `BotaoTema.jsx`). O dropdown abre com clique ou seta para baixo, navega pelas setas, Home e End, e fecha com Esc (o foco volta ao botão), com clique fora ou ao trocar de página.
- **Modo escuro:** classe `dark` no `<html>`, guardada em `localStorage` (ou o tema do sistema, se ainda não houver escolha). Um script no `<head>` aplica o tema antes da primeira pintura, para a página não piscar no claro. Como o Tailwind v4 resolve as cores por variáveis CSS, `app/globals.css` redefine a paleta (slate, red, green, amber, blue) dentro de `.dark`, e as páginas de todas as atividades escurecem sem precisar de classes `dark:` uma a uma.

## Como rodar

Requer Node.js 18.18 ou superior (desenvolvido com Node 22.12).

```bash
npm install      # instala as dependências
npm run dev      # servidor de desenvolvimento em http://localhost:3000
npm test         # testes da Atividade 8 (Jest + Testing Library)
npm run build    # build de produção
npm run start    # serve o build de produção
npm run lint     # ESLint (next/core-web-vitals, incluindo .jsx)
```

## Credenciais da Atividade 7

A Central Administrativa (`/admin/dashboard`) é protegida pelo `middleware.js`. Sem sessão, ele redireciona para `/login?redirect=/admin/dashboard`. As credenciais simuladas são:

- Usuário: `coordenador`
- Senha: `tads123`

O token de sessão fica no cookie `auth_token` (HttpOnly, SameSite=Lax, 1 h), assinado com HMAC-SHA256. Em produção, defina a variável `AUTH_SECRET` (por exemplo em `.env.local`). Sem ela, é usado um segredo de desenvolvimento.

## Observação sobre Next 15 e `middleware.js`

O projeto usa **Next.js 15.5**, em que a interceptação de rotas é feita pelo arquivo `middleware.js` na raiz, executado no Edge Runtime. No Next 16, esse arquivo foi renomeado para `proxy.js`. Por isso o enunciado pode citar um nome ou outro, e aqui foi mantido o `middleware.js`, que é o nome correto para a versão instalada. `lib/auth.js` usa apenas APIs Web (`crypto.subtle`, `TextEncoder`, `btoa`/`atob`), e o `next build` não emite avisos de API do Node no Edge.

## Prompts e documentação de IA

- `docs/enunciado.pdf`: enunciado da lista de atividades.
- `docs/FICHA-IA-MODELO.md`: modelo da ficha de IA usado em todas as atividades.
- `docs/PROMPTS-DO-ESTUDANTE.md`: transcrição literal dos prompts enviados pelo estudante.
- `docs/PROMPTS-INTEGRACAO.md`: instrução literal do agente coordenador ao agente de integração (lint, testes, build, verificação no navegador, fichas e commits).
- As instruções delegadas a cada subagente estão transcritas na seção 1 da `FICHA-IA.md` de cada atividade.
