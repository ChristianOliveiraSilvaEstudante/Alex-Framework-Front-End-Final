import { useId } from "react";
import { formatarMoeda } from "@/lib/amortizacao";

const LARGURA = 800;
const ALTURA = 400;
const MARGEM = { topo: 20, direita: 24, base: 56, esquerda: 96 };

const formatadorEixo = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  notation: "compact",
  minimumFractionDigits: 0,
  maximumFractionDigits: 1,
});

const SERIES = [
  { chave: "price", rotulo: "Price", cor: "var(--serie-1)", traco: undefined },
  { chave: "sac", rotulo: "SAC", cor: "var(--serie-2)", traco: "8 5" },
];

function criarEscala(dominioMin, dominioMax, faixaMin, faixaMax) {
  const amplitude = dominioMax - dominioMin || 1;
  return (valor) => faixaMin + ((valor - dominioMin) / amplitude) * (faixaMax - faixaMin);
}

function passoArredondado(maximo, quantidadeMarcas) {
  const bruto = maximo / quantidadeMarcas;
  const potencia = Math.pow(10, Math.floor(Math.log10(bruto)));
  const fator = [1, 2, 2.5, 5, 10].find((f) => f * potencia >= bruto);
  return fator * potencia;
}

function gerarMarcas(maximo, quantidadeMarcas, { inteiras = false } = {}) {
  let passo = passoArredondado(maximo, quantidadeMarcas);
  if (inteiras) passo = Math.max(1, Math.round(passo));
  const quantidade = Math.ceil(maximo / passo - 1e-9);
  return Array.from({ length: quantidade + 1 }, (_, i) => i * passo);
}

function pontosDaSerie(saldos, escalaX, escalaY) {
  return saldos.map((saldo, mes) => `${escalaX(mes).toFixed(2)},${escalaY(saldo).toFixed(2)}`).join(" ");
}

export default function GraficoSaldo({ principal, tabelaPrice, tabelaSac }) {
  const id = useId();
  const idTitulo = `${id}-titulo`;
  const idDescricao = `${id}-descricao`;

  const prazo = tabelaPrice.length;
  const saldos = {
    price: [principal, ...tabelaPrice.map((linha) => linha.saldo)],
    sac: [principal, ...tabelaSac.map((linha) => linha.saldo)],
  };

  const xInicio = MARGEM.esquerda;
  const xFim = LARGURA - MARGEM.direita;
  const yBase = ALTURA - MARGEM.base;
  const yTopo = MARGEM.topo;

  const marcasY = gerarMarcas(principal, 5);
  const maximoY = marcasY[marcasY.length - 1];
  const escalaX = criarEscala(0, prazo, xInicio, xFim);
  const escalaY = criarEscala(0, maximoY, yBase, yTopo);

  const marcasX = gerarMarcas(prazo, 6, { inteiras: true }).filter((m) => m <= prazo);

  const meio = Math.floor(prazo / 2);
  const linhasCoincidem = Math.abs(saldos.price[meio] - saldos.sac[meio]) < 0.005;
  const descricao =
    `Eixo horizontal: meses de 0 a ${prazo}. Eixo vertical: saldo devedor em reais, de 0 a ${formatarMoeda(maximoY)}. ` +
    `Ambas as linhas começam em ${formatarMoeda(principal)} e terminam em zero no mês ${prazo}. ` +
    `No mês ${meio}, o saldo devedor é ${formatarMoeda(saldos.price[meio])} na Tabela Price e ` +
    `${formatarMoeda(saldos.sac[meio])} no SAC. ` +
    (linhasCoincidem
      ? "Sem juros, as duas linhas coincidem, pois as parcelas dos dois sistemas são iguais."
      : "A linha do SAC é reta, pois a amortização é constante; a da Price é curva e fica acima, pois amortiza menos no início.");

  return (
    <figure className="cartao">
      <svg
        viewBox={`0 0 ${LARGURA} ${ALTURA}`}
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-labelledby={`${idTitulo} ${idDescricao}`}
        className="h-auto"
      >
        <title id={idTitulo}>Evolução do saldo devedor mês a mês: Price x SAC</title>
        <desc id={idDescricao}>{descricao}</desc>

        <g aria-hidden="true">
          {marcasY.map((valor) => (
            <g key={`y-${valor}`}>
              <line x1={xInicio} x2={xFim} y1={escalaY(valor)} y2={escalaY(valor)} style={{ stroke: "var(--grafico-grade)" }} />
              <text x={xInicio - 8} y={escalaY(valor)} textAnchor="end" dominantBaseline="middle" fontSize="12" style={{ fill: "var(--grafico-texto)" }}>
                {formatadorEixo.format(valor)}
              </text>
            </g>
          ))}

          {marcasX.map((mes) => (
            <g key={`x-${mes}`}>
              <line x1={escalaX(mes)} x2={escalaX(mes)} y1={yBase} y2={yBase + 6} style={{ stroke: "var(--grafico-eixo)" }} />
              <text x={escalaX(mes)} y={yBase + 20} textAnchor="middle" fontSize="12" style={{ fill: "var(--grafico-texto)" }}>
                {mes}
              </text>
            </g>
          ))}

          <line x1={xInicio} x2={xInicio} y1={yTopo} y2={yBase} style={{ stroke: "var(--grafico-eixo)" }} />
          <line x1={xInicio} x2={xFim} y1={yBase} y2={yBase} style={{ stroke: "var(--grafico-eixo)" }} />

          <text x={(xInicio + xFim) / 2} y={ALTURA - 8} textAnchor="middle" fontSize="13" style={{ fill: "var(--grafico-titulo)" }}>
            Mês
          </text>
          <text
            x={16}
            y={(yTopo + yBase) / 2}
            textAnchor="middle"
            fontSize="13"
            style={{ fill: "var(--grafico-titulo)" }}
            transform={`rotate(-90 16 ${(yTopo + yBase) / 2})`}
          >
            Saldo devedor (R$)
          </text>

          {SERIES.map((serie) => (
            <polyline
              key={serie.chave}
              points={pontosDaSerie(saldos[serie.chave], escalaX, escalaY)}
              fill="none"
              style={{ stroke: serie.cor }}
              strokeWidth="2.5"
              strokeDasharray={serie.traco}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}

          <g transform={`translate(${xFim - 170} ${yTopo + 6})`}>
            <rect width="170" height="52" rx="6" style={{ fill: "var(--superficie)", stroke: "var(--borda-forte)" }} />
            {SERIES.map((serie, indice) => (
              <g key={serie.chave} transform={`translate(12 ${18 + indice * 20})`}>
                <line x1="0" x2="32" y1="0" y2="0" style={{ stroke: serie.cor }} strokeWidth="2.5" strokeDasharray={serie.traco} />
                <text x="42" y="0" dominantBaseline="middle" fontSize="13" style={{ fill: "var(--grafico-titulo)" }}>
                  {serie.rotulo}
                </text>
              </g>
            ))}
          </g>
        </g>
      </svg>
      <figcaption className="mt-2 text-sm text-slate-600">
        Linha contínua azul: Tabela Price. Linha tracejada laranja: SAC. A cor não é o único diferenciador.
      </figcaption>
    </figure>
  );
}
