export const grupos = [
  { id: "estado", titulo: "Estado e interação" },
  { id: "rotas", titulo: "Rotas e dados" },
  { id: "servidor", titulo: "Servidor e segurança" },
  { id: "qualidade", titulo: "Qualidade e acessibilidade" },
];

export const atividades = [
  {
    numero: 1,
    titulo: "Editor de Questionários",
    href: "/questionarios/editor",
    grupo: "estado",
    descricao: "Duas colunas, pré-visualização ao vivo e mutações imutáveis.",
  },
  {
    numero: 2,
    titulo: "Simulador Price vs. SAC",
    href: "/financas/simulador",
    grupo: "estado",
    descricao: "Amortização comparada com gráfico em SVG puro.",
  },
  {
    numero: 3,
    titulo: "Kanban de Atendimento",
    href: "/suporte/kanban",
    grupo: "estado",
    descricao: "useReducer como máquina de estados, Context API e arrastar e soltar.",
  },
  {
    numero: 4,
    titulo: "Catálogo da Biblioteca",
    href: "/biblioteca",
    grupo: "rotas",
    descricao: "Rota catch-all opcional, filtros na URL e breadcrumbs.",
  },
  {
    numero: 5,
    titulo: "Reserva de Salas",
    href: "/reservas",
    grupo: "servidor",
    descricao: "Server Action, revalidateTag e UI otimista com rollback.",
  },
  {
    numero: 6,
    titulo: "Feed de Notícias",
    href: "/noticias",
    grupo: "rotas",
    descricao: "Route Handler paginado e rolagem infinita com IntersectionObserver.",
  },
  {
    numero: 7,
    titulo: "Central Administrativa",
    href: "/admin/dashboard",
    grupo: "servidor",
    descricao: "Middleware no Edge, cookie HttpOnly, login e logout.",
  },
  {
    numero: 8,
    titulo: "Avaliação por Rubricas",
    href: "/rubrica",
    grupo: "qualidade",
    descricao: "Média ponderada com 6 testes Jest e Testing Library.",
  },
  {
    numero: 9,
    titulo: "Galeria Multimídia",
    href: "/galeria",
    grupo: "qualidade",
    descricao: "next/image, next/font e carregamento sob demanda com next/dynamic.",
  },
  {
    numero: 10,
    titulo: "Formulário de Matrícula",
    href: "/matricula",
    grupo: "qualidade",
    descricao: "WCAG 2.1 AA, ARIA de erros e foco gerenciado.",
  },
];

export function atividadesDoGrupo(grupoId) {
  return atividades.filter((a) => a.grupo === grupoId);
}

export function atividadeDaRota(pathname) {
  if (pathname === "/login") return atividades.find((a) => a.numero === 7);
  return atividades.find((a) => pathname === a.href || pathname.startsWith(`${a.href}/`));
}
