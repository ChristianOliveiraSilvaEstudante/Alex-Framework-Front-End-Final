export const CAMINHO_BASE = "/biblioteca";

export const ORDENACAO_PADRAO = "titulo";

export const ORDENACOES = [
  { valor: "titulo", rotulo: "Título (A–Z)" },
  { valor: "ano-asc", rotulo: "Ano (mais antigo primeiro)" },
  { valor: "ano-desc", rotulo: "Ano (mais recente primeiro)" },
];

export const SITUACOES = [
  { valor: "sim", rotulo: "Somente disponíveis" },
  { valor: "nao", rotulo: "Somente emprestados" },
];

export const categorias = {
  rotulo: "Biblioteca",
  filhos: {
    exatas: {
      rotulo: "Ciências Exatas",
      filhos: {
        computacao: {
          rotulo: "Computação",
          filhos: {
            livros: { rotulo: "Livros" },
            periodicos: { rotulo: "Periódicos" },
          },
        },
        matematica: { rotulo: "Matemática" },
      },
    },
    humanas: {
      rotulo: "Ciências Humanas",
      filhos: {
        historia: { rotulo: "História" },
        letras: { rotulo: "Letras" },
      },
    },
    biologicas: {
      rotulo: "Ciências Biológicas",
      filhos: {
        ecologia: { rotulo: "Ecologia" },
        genetica: { rotulo: "Genética" },
      },
    },
  },
};

export const acervo = [
  { id: "ac-01", titulo: "Estruturas de Dados e Algoritmos com JavaScript", autor: "Loiane Groner", ano: 2019, disponivel: true, categoria: "exatas/computacao/livros" },
  { id: "ac-02", titulo: "Código Limpo", autor: "Robert C. Martin", ano: 2009, disponivel: false, categoria: "exatas/computacao/livros" },
  { id: "ac-03", titulo: "Algoritmos: Teoria e Prática", autor: "Thomas H. Cormen et al.", ano: 2012, disponivel: true, categoria: "exatas/computacao/livros" },
  { id: "ac-04", titulo: "Engenharia de Software", autor: "Ian Sommerville", ano: 2019, disponivel: true, categoria: "exatas/computacao/livros" },
  { id: "ac-05", titulo: "Padrões de Projeto", autor: "Erich Gamma et al.", ano: 2000, disponivel: false, categoria: "exatas/computacao/livros" },
  { id: "ac-06", titulo: "Aprendendo React", autor: "Alex Banks e Eve Porcello", ano: 2017, disponivel: true, categoria: "exatas/computacao/livros" },
  { id: "ac-07", titulo: "Redes de Computadores", autor: "Andrew S. Tanenbaum", ano: 2021, disponivel: true, categoria: "exatas/computacao/livros" },
  { id: "ac-08", titulo: "Revista Brasileira de Informática na Educação", autor: "Sociedade Brasileira de Computação", ano: 2023, disponivel: true, categoria: "exatas/computacao/periodicos" },
  { id: "ac-09", titulo: "Communications of the ACM", autor: "Association for Computing Machinery", ano: 2024, disponivel: true, categoria: "exatas/computacao/periodicos" },
  { id: "ac-10", titulo: "IEEE Software", autor: "IEEE Computer Society", ano: 2022, disponivel: false, categoria: "exatas/computacao/periodicos" },
  { id: "ac-11", titulo: "Journal of the Brazilian Computer Society", autor: "Sociedade Brasileira de Computação", ano: 2021, disponivel: true, categoria: "exatas/computacao/periodicos" },
  { id: "ac-12", titulo: "Cálculo, Volume 1", autor: "James Stewart", ano: 2013, disponivel: false, categoria: "exatas/matematica" },
  { id: "ac-13", titulo: "Álgebra Linear com Aplicações", autor: "Howard Anton e Chris Rorres", ano: 2012, disponivel: true, categoria: "exatas/matematica" },
  { id: "ac-14", titulo: "Matemática Discreta e suas Aplicações", autor: "Kenneth H. Rosen", ano: 2009, disponivel: true, categoria: "exatas/matematica" },
  { id: "ac-15", titulo: "Estatística Básica", autor: "Wilton Bussab e Pedro Morettin", ano: 2017, disponivel: true, categoria: "exatas/matematica" },
  { id: "ac-16", titulo: "Raízes do Brasil", autor: "Sérgio Buarque de Holanda", ano: 1936, disponivel: true, categoria: "humanas/historia" },
  { id: "ac-17", titulo: "Casa-Grande & Senzala", autor: "Gilberto Freyre", ano: 1933, disponivel: false, categoria: "humanas/historia" },
  { id: "ac-18", titulo: "Formação do Brasil Contemporâneo", autor: "Caio Prado Júnior", ano: 1942, disponivel: true, categoria: "humanas/historia" },
  { id: "ac-19", titulo: "Era dos Extremos", autor: "Eric Hobsbawm", ano: 1995, disponivel: true, categoria: "humanas/historia" },
  { id: "ac-20", titulo: "O Povo Brasileiro", autor: "Darcy Ribeiro", ano: 1995, disponivel: false, categoria: "humanas/historia" },
  { id: "ac-21", titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899, disponivel: true, categoria: "humanas/letras" },
  { id: "ac-22", titulo: "Grande Sertão: Veredas", autor: "João Guimarães Rosa", ano: 1956, disponivel: false, categoria: "humanas/letras" },
  { id: "ac-23", titulo: "Vidas Secas", autor: "Graciliano Ramos", ano: 1938, disponivel: true, categoria: "humanas/letras" },
  { id: "ac-24", titulo: "A Hora da Estrela", autor: "Clarice Lispector", ano: 1977, disponivel: true, categoria: "humanas/letras" },
  { id: "ac-25", titulo: "Memórias Póstumas de Brás Cubas", autor: "Machado de Assis", ano: 1881, disponivel: true, categoria: "humanas/letras" },
  { id: "ac-26", titulo: "Fundamentos de Ecologia", autor: "Eugene P. Odum e Gary W. Barrett", ano: 2007, disponivel: true, categoria: "biologicas/ecologia" },
  { id: "ac-27", titulo: "Ecologia: de Indivíduos a Ecossistemas", autor: "Michael Begon et al.", ano: 2007, disponivel: false, categoria: "biologicas/ecologia" },
  { id: "ac-28", titulo: "Primavera Silenciosa", autor: "Rachel Carson", ano: 1962, disponivel: true, categoria: "biologicas/ecologia" },
  { id: "ac-29", titulo: "Introdução à Genética", autor: "Anthony J. F. Griffiths et al.", ano: 2016, disponivel: true, categoria: "biologicas/genetica" },
  { id: "ac-30", titulo: "O Gene Egoísta", autor: "Richard Dawkins", ano: 1976, disponivel: true, categoria: "biologicas/genetica" },
  { id: "ac-31", titulo: "Fundamentos de Genética", autor: "D. Peter Snustad e Michael J. Simmons", ano: 2017, disponivel: false, categoria: "biologicas/genetica" },
];

const comparadorDeTexto = new Intl.Collator("pt-BR", { sensitivity: "base" });

function hrefDe(segmentos) {
  return segmentos.length ? `${CAMINHO_BASE}/${segmentos.join("/")}` : CAMINHO_BASE;
}

function filhoDe(no, segmento) {
  return no.filhos && Object.hasOwn(no.filhos, segmento) ? no.filhos[segmento] : null;
}

export function resolverCaminho(slug = []) {
  let no = categorias;
  const trilha = [{ rotulo: categorias.rotulo, href: CAMINHO_BASE }];

  for (const [indice, segmento] of slug.entries()) {
    no = filhoDe(no, segmento);
    if (!no) return null;
    trilha.push({ rotulo: no.rotulo, href: hrefDe(slug.slice(0, indice + 1)) });
  }

  return {
    caminho: slug.join("/"),
    rotulo: no.rotulo,
    trilha,
    subcategorias: Object.entries(no.filhos ?? {}).map(([segmento, filho]) => ({
      segmento,
      rotulo: filho.rotulo,
      caminho: [...slug, segmento].join("/"),
      href: hrefDe([...slug, segmento]),
    })),
  };
}

export function rotuloDaCategoria(caminho) {
  const segmentos = caminho.split("/");
  const resolvido = resolverCaminho(segmentos);
  if (!resolvido) return caminho;
  return resolvido.trilha
    .slice(1)
    .map((elo) => elo.rotulo)
    .join(" › ");
}

export function itensDoRamo(itens, caminho) {
  if (!caminho) return itens;
  return itens.filter(
    (item) => item.categoria === caminho || item.categoria.startsWith(`${caminho}/`),
  );
}

function primeiroValor(valor) {
  return Array.isArray(valor) ? valor[0] : valor;
}

export function normalizarFiltros(bruto = {}) {
  const ano = primeiroValor(bruto.ano);
  const disponivel = primeiroValor(bruto.disponivel);
  const ordenacao = primeiroValor(bruto.ordenacao);

  return {
    ano: /^\d{1,4}$/.test(ano ?? "") ? Number(ano) : null,
    disponivel: SITUACOES.some((s) => s.valor === disponivel) ? disponivel : null,
    ordenacao: ORDENACOES.some((o) => o.valor === ordenacao) ? ordenacao : ORDENACAO_PADRAO,
  };
}

export function temFiltrosAtivos(filtros) {
  return (
    filtros.ano !== null || filtros.disponivel !== null || filtros.ordenacao !== ORDENACAO_PADRAO
  );
}

export function filtrarAcervo(itens, { ano = null, disponivel = null } = {}) {
  return itens.filter((item) => {
    if (ano !== null && item.ano !== ano) return false;
    if (disponivel === "sim" && !item.disponivel) return false;
    if (disponivel === "nao" && item.disponivel) return false;
    return true;
  });
}

export function ordenarAcervo(itens, ordenacao = ORDENACAO_PADRAO) {
  const porTitulo = (a, b) => comparadorDeTexto.compare(a.titulo, b.titulo);
  const comparadores = {
    titulo: porTitulo,
    "ano-asc": (a, b) => a.ano - b.ano || porTitulo(a, b),
    "ano-desc": (a, b) => b.ano - a.ano || porTitulo(a, b),
  };
  return [...itens].sort(comparadores[ordenacao] ?? porTitulo);
}

export function anosDisponiveis(itens) {
  return [...new Set(itens.map((item) => item.ano))].sort((a, b) => b - a);
}

export function consultarAcervo(slug, filtrosBrutos, itens = acervo) {
  const categoria = resolverCaminho(slug);
  if (!categoria) return null;

  const filtros = normalizarFiltros(filtrosBrutos);
  const doRamo = itensDoRamo(itens, categoria.caminho);

  return {
    categoria,
    filtros,
    totalDoRamo: doRamo.length,
    anos: anosDisponiveis(doRamo),
    itens: ordenarAcervo(filtrarAcervo(doRamo, filtros), filtros.ordenacao),
    subcategorias: categoria.subcategorias.map((sub) => ({
      ...sub,
      total: itensDoRamo(itens, sub.caminho).length,
    })),
  };
}
