export const PRAZO_MINIMO = 6;
export const PRAZO_MAXIMO = 360;

export function taxaMensalEquivalente(taxaAnualPercentual) {
  const a = taxaAnualPercentual / 100;
  return Math.pow(1 + a, 1 / 12) - 1;
}

export function parcelaPrice(principal, taxaMensal, prazo) {
  if (taxaMensal === 0) return principal / prazo;
  return (principal * taxaMensal) / (1 - Math.pow(1 + taxaMensal, -prazo));
}

function resumir(tabela) {
  const totalJuros = tabela.reduce((soma, linha) => soma + linha.juros, 0);
  const totalPago = tabela.reduce((soma, linha) => soma + linha.parcela, 0);
  return {
    primeiraParcela: tabela[0].parcela,
    ultimaParcela: tabela[tabela.length - 1].parcela,
    totalJuros,
    totalPago,
  };
}

export function tabelaPrice(principal, taxaMensal, prazo) {
  const parcela = parcelaPrice(principal, taxaMensal, prazo);
  const tabela = [];
  let saldo = principal;
  for (let mes = 1; mes <= prazo; mes++) {
    const juros = saldo * taxaMensal;
    let amortizacao = parcela - juros;
    if (mes === prazo) amortizacao = saldo;
    saldo = mes === prazo ? 0 : saldo - amortizacao;
    tabela.push({ mes, parcela: juros + amortizacao, juros, amortizacao, saldo });
  }
  return tabela;
}

export function tabelaSac(principal, taxaMensal, prazo) {
  const amortizacaoConstante = principal / prazo;
  const tabela = [];
  let saldo = principal;
  for (let mes = 1; mes <= prazo; mes++) {
    const juros = saldo * taxaMensal;
    const amortizacao = mes === prazo ? saldo : amortizacaoConstante;
    saldo = mes === prazo ? 0 : saldo - amortizacao;
    tabela.push({ mes, parcela: juros + amortizacao, juros, amortizacao, saldo });
  }
  return tabela;
}

export function simular({ principal, taxaAnual, prazo }) {
  const taxaMensal = taxaMensalEquivalente(taxaAnual);
  const price = tabelaPrice(principal, taxaMensal, prazo);
  const sac = tabelaSac(principal, taxaMensal, prazo);
  return {
    taxaMensal,
    price: { tabela: price, resumo: resumir(price) },
    sac: { tabela: sac, resumo: resumir(sac) },
  };
}

// Padrão pt-BR: pontos em grupos de 3 dígitos são milhar ("100.000" ou "1.000,50"); fora disso, o ponto é decimal.
function lerNumero(texto) {
  let normalizado = String(texto).trim();
  if (normalizado === "") return { vazio: true, valor: NaN };
  if (normalizado.includes(",")) {
    if (!/^-?\d{1,3}(\.\d{3})*,\d+$|^-?\d+,\d+$/.test(normalizado)) return { vazio: false, valor: NaN };
    normalizado = normalizado.replace(/\./g, "").replace(",", ".");
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(normalizado)) {
    normalizado = normalizado.replace(/\./g, "");
  }
  if (!/^-?\d+(\.\d+)?$/.test(normalizado)) return { vazio: false, valor: NaN };
  return { vazio: false, valor: Number(normalizado) };
}

export function validarEntradas({ valor, taxa, prazo }) {
  const erros = {};

  const v = lerNumero(valor);
  if (v.vazio) erros.valor = "Informe o valor do empréstimo.";
  else if (Number.isNaN(v.valor)) erros.valor = "Use apenas números, com vírgula para os centavos (ex.: 150000, 150000,50 ou 150.000,50).";
  else if (v.valor <= 0) erros.valor = "O valor do empréstimo deve ser maior que zero; valores negativos não são permitidos.";
  else if (v.valor > 1e10) erros.valor = "O valor máximo aceito é R$ 10.000.000.000,00.";

  const t = lerNumero(taxa);
  if (t.vazio) erros.taxa = "Informe a taxa de juros anual (use 0 para empréstimo sem juros).";
  else if (Number.isNaN(t.valor)) erros.taxa = "Use apenas números, com vírgula para as casas decimais (ex.: 12 ou 12,5).";
  else if (t.valor < 0) erros.taxa = "A taxa de juros não pode ser negativa.";
  else if (t.valor > 1000) erros.taxa = "A taxa anual deve ser de no máximo 1000%.";

  const p = lerNumero(prazo);
  if (p.vazio) erros.prazo = `Informe o prazo em meses (entre ${PRAZO_MINIMO} e ${PRAZO_MAXIMO}).`;
  else if (Number.isNaN(p.valor) || !Number.isInteger(p.valor))
    erros.prazo = "O prazo deve ser um número inteiro de meses, sem casas decimais.";
  else if (p.valor < PRAZO_MINIMO || p.valor > PRAZO_MAXIMO)
    erros.prazo = `O prazo deve estar entre ${PRAZO_MINIMO} e ${PRAZO_MAXIMO} meses (30 anos).`;

  const valido = Object.keys(erros).length === 0;
  return {
    erros,
    valido,
    dados: valido ? { principal: v.valor, taxaAnual: t.valor, prazo: p.valor } : null,
  };
}

const formatadorMoeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const formatadorPercentual = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
});

export function formatarMoeda(valor) {
  return formatadorMoeda.format(Math.abs(valor) < 0.005 ? 0 : valor);
}

export function formatarPercentual(fracao) {
  return formatadorPercentual.format(fracao);
}
