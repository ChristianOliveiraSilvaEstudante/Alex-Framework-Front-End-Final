export const TOTAL_NOTICIAS = 45;
export const LIMITE_PADRAO = 5;
export const LIMITE_MAXIMO = 20;

const CATEGORIAS = ["Tecnologia", "Educação", "Ciência", "Cultura", "Esportes", "Meio Ambiente"];

const SUJEITOS = [
  "IFMS Campus Três Lagoas",
  "Grupo de pesquisa em computação",
  "Estudantes de TADS",
  "Prefeitura de Três Lagoas",
  "Laboratório de robótica",
  "Equipe de extensão universitária",
  "Biblioteca do campus",
  "Comunidade de desenvolvedores web",
  "Coordenação do curso",
];

const ACOES = [
  "anuncia nova edição de hackathon regional",
  "apresenta resultados de projeto de extensão",
  "abre inscrições para minicurso gratuito",
  "recebe prêmio em mostra científica",
  "lança plataforma de dados abertos",
  "promove semana de acessibilidade digital",
  "divulga calendário de palestras do semestre",
];

const AUTORES = ["Ana Souza", "Bruno Lima", "Carla Mendes", "Diego Rocha", "Elisa Prado"];

const DATA_BASE_MS = Date.parse("2026-12-18T12:00:00-04:00");
const INTERVALO_MS = 5 * 60 * 60 * 1000;

function gerarNoticia(indice) {
  const numero = indice + 1;
  const categoria = CATEGORIAS[indice % CATEGORIAS.length];
  const titulo = `${SUJEITOS[indice % SUJEITOS.length]} ${ACOES[indice % ACOES.length]}`;
  return Object.freeze({
    id: numero,
    titulo,
    resumo: `Notícia nº ${numero} da editoria de ${categoria}: ${titulo.toLowerCase()}, com detalhes sobre cronograma, participantes e próximos passos.`,
    categoria,
    autor: AUTORES[indice % AUTORES.length],
    publicadaEm: new Date(DATA_BASE_MS - indice * INTERVALO_MS).toISOString(),
  });
}

const NOTICIAS = Object.freeze(Array.from({ length: TOTAL_NOTICIAS }, (_, i) => gerarNoticia(i)));

export function paginarNoticias(page, limit) {
  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError("page deve ser um inteiro positivo.");
  }
  if (!Number.isInteger(limit) || limit < 1 || limit > LIMITE_MAXIMO) {
    throw new RangeError(`limit deve ser um inteiro entre 1 e ${LIMITE_MAXIMO}.`);
  }
  const inicio = (page - 1) * limit;
  return {
    noticias: NOTICIAS.slice(inicio, inicio + limit),
    page,
    limit,
    total: TOTAL_NOTICIAS,
    hasMore: inicio + limit < TOTAL_NOTICIAS,
  };
}

function lerInteiroPositivo(valor, padrao) {
  if (valor === null || valor === undefined || valor === "") return padrao;
  if (!/^\d+$/.test(valor)) return NaN;
  const numero = Number(valor);
  return numero >= 1 ? numero : NaN;
}

export function validarParametrosPaginacao(pageBruto, limitBruto) {
  const page = lerInteiroPositivo(pageBruto, 1);
  const limit = lerInteiroPositivo(limitBruto, LIMITE_PADRAO);
  const erros = [];
  if (Number.isNaN(page) || !Number.isSafeInteger(page)) {
    erros.push("O parâmetro 'page' deve ser um número inteiro positivo.");
  }
  if (Number.isNaN(limit) || limit > LIMITE_MAXIMO) {
    erros.push(`O parâmetro 'limit' deve ser um número inteiro entre 1 e ${LIMITE_MAXIMO}.`);
  }
  if (erros.length > 0) return { ok: false, erros };
  return { ok: true, page, limit };
}

const formatadorData = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "America/Campo_Grande",
});

export function formatarDataPublicacao(iso) {
  return formatadorData.format(new Date(iso));
}
