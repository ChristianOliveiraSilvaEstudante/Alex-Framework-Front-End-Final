"use client";

import { useId, useMemo, useRef, useState } from "react";

const DIAS = 30;
const LARGURA = 640;

const SERIES = [
  { id: "acessos", rotulo: "Acessos totais", cor: "var(--serie-1)", fundo: "var(--serie-1-fundo)" },
  { id: "unicos", rotulo: "Visitantes únicos", cor: "var(--serie-3)", fundo: "var(--serie-3-fundo)" },
];

const numero = new Intl.NumberFormat("pt-BR");
const dataCurta = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" });
const dataLonga = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });

// mulberry32: semente fixa para que os dados simulados sejam estáveis entre renderizações.
function geradorPseudoAleatorio(semente) {
  let estado = semente >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gerarDados(fotos) {
  const aleatorio = geradorPseudoAleatorio(2026);

  const visualizacoesPorFoto = fotos.map((foto, indice) => ({
    ...foto,
    visualizacoes: Math.round(900 + aleatorio() * 4100 + (indice === 0 ? 2600 : 0)),
  }));

  const acessosPorDia = Array.from({ length: DIAS }, (_, indice) => {
    const data = new Date(2026, 10, 18 + indice);
    const fimDeSemana = data.getDay() === 0 || data.getDay() === 6;
    const acessos = Math.round(320 + indice * 9 + (fimDeSemana ? 180 : 0) + aleatorio() * 140);
    const unicos = Math.round(acessos * (0.55 + aleatorio() * 0.15));
    return { data, acessos, unicos };
  });

  return { visualizacoesPorFoto, acessosPorDia };
}

function mediaMovel(valores, janela) {
  return valores.map((_, indice) => {
    const inicio = Math.max(0, indice - janela + 1);
    const trecho = valores.slice(inicio, indice + 1);
    return trecho.reduce((soma, valor) => soma + valor, 0) / trecho.length;
  });
}

function escalaLinear(dominioMin, dominioMax, imagemMin, imagemMax) {
  const razao = (imagemMax - imagemMin) / (dominioMax - dominioMin || 1);
  return (valor) => imagemMin + (valor - dominioMin) * razao;
}

function passoArredondado(bruto) {
  const potencia = 10 ** Math.floor(Math.log10(bruto));
  const fracao = bruto / potencia;
  const fator = fracao <= 1 ? 1 : fracao <= 2 ? 2 : fracao <= 5 ? 5 : 10;
  return fator * potencia;
}

function marcasEixo(maximo, quantidade = 4) {
  const passo = passoArredondado(maximo / quantidade);
  const topo = Math.ceil(maximo / passo) * passo;
  return Array.from({ length: Math.round(topo / passo) + 1 }, (_, indice) => indice * passo);
}

function Dica({ x, y, linhas, limite }) {
  const largura = 190;
  const altura = 18 * linhas.length + 14;
  const xCaixa = Math.min(Math.max(x - largura / 2, 4), limite - largura - 4);
  const yCaixa = y - altura - 12 < 4 ? y + 14 : y - altura - 12;

  return (
    <g pointerEvents="none" aria-hidden="true">
      <rect x={xCaixa} y={yCaixa} width={largura} height={altura} rx={6} fill="#0f172a" opacity={0.94} />
      {linhas.map((linha, indice) => (
        <text
          key={linha}
          x={xCaixa + 10}
          y={yCaixa + 22 + indice * 18}
          fill="#fff"
          fontSize={12}
          fontWeight={indice === 0 ? 600 : 400}
        >
          {linha}
        </text>
      ))}
    </g>
  );
}

function GraficoBarras({ dados }) {
  const [ativo, setAtivo] = useState(null);
  const idTitulo = useId();
  const idDescricao = useId();

  const margem = { topo: 12, direita: 24, base: 36, esquerda: 172 };
  const alturaBarra = 24;
  const espaco = 10;
  const altura = margem.topo + dados.length * (alturaBarra + espaco) + margem.base;
  const marcas = marcasEixo(Math.max(...dados.map((d) => d.visualizacoes)));
  const x = escalaLinear(0, marcas.at(-1), margem.esquerda, LARGURA - margem.direita);
  const total = dados.reduce((soma, d) => soma + d.visualizacoes, 0);
  const yBarra = (indice) => margem.topo + indice * (alturaBarra + espaco);

  return (
    <figure className="space-y-2">
      <figcaption id={idTitulo} className="font-semibold text-slate-900">
        Visualizações por foto nos últimos {DIAS} dias
      </figcaption>
      <svg
        viewBox={`0 0 ${LARGURA} ${altura}`}
        role="group"
        aria-labelledby={idTitulo}
        aria-describedby={idDescricao}
        className="h-auto w-full"
      >
        <desc id={idDescricao}>
          Gráfico de barras horizontais. Use Tab para percorrer as barras; cada uma anuncia o total
          de visualizações da foto.
        </desc>
        {marcas.map((marca) => (
          <g key={marca} aria-hidden="true">
            <line
              x1={x(marca)}
              x2={x(marca)}
              y1={margem.topo - 4}
              y2={altura - margem.base}
              style={{ stroke: "var(--grafico-grade)" }}
            />
            <text
              x={x(marca)}
              y={altura - margem.base + 18}
              textAnchor="middle"
              fontSize={11}
              style={{ fill: "var(--grafico-texto)" }}
            >
              {numero.format(marca)}
            </text>
          </g>
        ))}
        {dados.map((d, indice) => {
          const selecionada = ativo === indice;
          return (
            <g key={d.id}>
              <text
                x={margem.esquerda - 10}
                y={yBarra(indice) + alturaBarra / 2 + 4}
                textAnchor="end"
                fontSize={12}
                style={{ fill: "var(--grafico-titulo)" }}
                aria-hidden="true"
              >
                {d.titulo}
              </text>
              <rect
                x={margem.esquerda}
                y={yBarra(indice)}
                width={x(d.visualizacoes) - margem.esquerda}
                height={alturaBarra}
                rx={4}
                style={{
                  fill: selecionada ? "var(--serie-destaque)" : "var(--serie-barra)",
                  stroke: selecionada ? "var(--grafico-titulo)" : "none",
                }}
                strokeWidth={2}
                tabIndex={0}
                role="img"
                aria-label={`${d.titulo}: ${numero.format(d.visualizacoes)} visualizações`}
                onFocus={() => setAtivo(indice)}
                onBlur={() => setAtivo(null)}
                onMouseEnter={() => setAtivo(indice)}
                onMouseLeave={() => setAtivo(null)}
                className="cursor-pointer outline-none"
              />
            </g>
          );
        })}
        {ativo !== null && (
          <Dica
            x={x(dados[ativo].visualizacoes)}
            y={yBarra(ativo)}
            limite={LARGURA}
            linhas={[
              dados[ativo].titulo,
              `${numero.format(dados[ativo].visualizacoes)} visualizações`,
              `${((dados[ativo].visualizacoes / total) * 100).toFixed(1).replace(".", ",")}% do total`,
            ]}
          />
        )}
      </svg>
    </figure>
  );
}

function GraficoLinha({ dados, serie }) {
  const [ativo, setAtivo] = useState(null);
  const svgRef = useRef(null);
  const idTitulo = useId();
  const idDescricao = useId();

  const margem = { topo: 20, direita: 20, base: 40, esquerda: 52 };
  const altura = 300;
  const valores = dados.map((d) => d[serie.id]);
  const tendencia = mediaMovel(valores, 7);
  const marcas = marcasEixo(Math.max(...valores));
  const x = escalaLinear(0, dados.length - 1, margem.esquerda, LARGURA - margem.direita);
  const y = escalaLinear(0, marcas.at(-1), altura - margem.base, margem.topo);

  const pontos = valores.map((valor, indice) => `${x(indice)},${y(valor)}`).join(" ");
  const pontosTendencia = tendencia.map((valor, indice) => `${x(indice)},${y(valor)}`).join(" ");
  const area = `M${x(0)},${y(0)} L${pontos.replaceAll(" ", " L")} L${x(dados.length - 1)},${y(0)} Z`;

  function moverPara(indice) {
    setAtivo(Math.min(Math.max(indice, 0), dados.length - 1));
  }

  function aoPressionarTecla(evento) {
    const atual = ativo ?? dados.length - 1;
    const acoes = {
      ArrowRight: () => moverPara(atual + 1),
      ArrowLeft: () => moverPara(atual - 1),
      Home: () => moverPara(0),
      End: () => moverPara(dados.length - 1),
    };
    if (acoes[evento.key]) {
      evento.preventDefault();
      acoes[evento.key]();
    }
  }

  function aoMoverMouse(evento) {
    const caixa = svgRef.current.getBoundingClientRect();
    const xViewBox = ((evento.clientX - caixa.left) / caixa.width) * LARGURA;
    const proporcao = (xViewBox - margem.esquerda) / (LARGURA - margem.esquerda - margem.direita);
    moverPara(Math.round(proporcao * (dados.length - 1)));
  }

  const pontoAtivo = ativo === null ? null : dados[ativo];
  const descricaoAtiva =
    pontoAtivo &&
    `${dataLonga.format(pontoAtivo.data)}: ${numero.format(pontoAtivo[serie.id])} ${serie.rotulo.toLowerCase()}; média de 7 dias ${numero.format(Math.round(tendencia[ativo]))}.`;

  return (
    <figure className="space-y-2">
      <figcaption id={idTitulo} className="font-semibold text-slate-900">
        {serie.rotulo} por dia
      </figcaption>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${LARGURA} ${altura}`}
        tabIndex={0}
        role="group"
        aria-labelledby={idTitulo}
        aria-describedby={idDescricao}
        onKeyDown={aoPressionarTecla}
        onFocus={() => ativo === null && moverPara(dados.length - 1)}
        onBlur={() => setAtivo(null)}
        onMouseMove={aoMoverMouse}
        onMouseLeave={() => setAtivo(null)}
        className="h-auto w-full cursor-crosshair rounded-md"
      >
        <desc id={idDescricao}>
          Gráfico de linha com {dados.length} dias. Com o foco no gráfico, use as setas esquerda e
          direita para navegar entre os dias, Home para o primeiro e End para o último.
        </desc>
        <g aria-hidden="true">
          {marcas.map((marca) => (
            <g key={marca}>
              <line x1={margem.esquerda} x2={LARGURA - margem.direita} y1={y(marca)} y2={y(marca)} style={{ stroke: "var(--grafico-grade)" }} />
              <text
                x={margem.esquerda - 8}
                y={y(marca) + 4}
                textAnchor="end"
                fontSize={11}
                style={{ fill: "var(--grafico-texto)" }}
              >
                {numero.format(marca)}
              </text>
            </g>
          ))}
          {dados.map((d, indice) =>
            indice % 5 === 0 || indice === dados.length - 1 ? (
              <text
                key={indice}
                x={x(indice)}
                y={altura - margem.base + 20}
                textAnchor="middle"
                fontSize={11}
                style={{ fill: "var(--grafico-texto)" }}
              >
                {dataCurta.format(d.data)}
              </text>
            ) : null,
          )}
          <path d={area} style={{ fill: serie.fundo }} opacity={0.7} />
          <polyline points={pontos} fill="none" style={{ stroke: serie.cor }} strokeWidth={2.5} strokeLinejoin="round" />
          <polyline
            points={pontosTendencia}
            fill="none"
            style={{ stroke: "var(--grafico-titulo)" }}
            strokeWidth={1.5}
            strokeDasharray="5 4"
          />
          {valores.map((valor, indice) => (
            <circle
              key={indice}
              cx={x(indice)}
              cy={y(valor)}
              r={ativo === indice ? 6 : 3}
              style={{ fill: ativo === indice ? serie.cor : "var(--superficie)", stroke: serie.cor }}
              strokeWidth={2}
            />
          ))}
          {pontoAtivo && (
            <>
              <line
                x1={x(ativo)}
                x2={x(ativo)}
                y1={margem.topo}
                y2={altura - margem.base}
                style={{ stroke: "var(--grafico-eixo)" }}
                strokeDasharray="3 3"
              />
              <Dica
                x={x(ativo)}
                y={y(valores[ativo])}
                limite={LARGURA}
                linhas={[
                  dataLonga.format(pontoAtivo.data),
                  `${serie.rotulo}: ${numero.format(valores[ativo])}`,
                  `Média 7 dias: ${numero.format(Math.round(tendencia[ativo]))}`,
                ]}
              />
            </>
          )}
        </g>
      </svg>
      <p className="flex flex-wrap gap-4 text-xs text-slate-600" aria-hidden="true">
        <span className="flex items-center gap-1">
          <span className="inline-block h-0.5 w-5" style={{ background: serie.cor }} /> {serie.rotulo}
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-5 border-t-2 border-dashed border-slate-900" /> Média móvel de 7 dias
        </span>
      </p>
      <p aria-live="polite" className="sr-only">
        {descricaoAtiva}
      </p>
    </figure>
  );
}

function TabelaDados({ visualizacoesPorFoto, acessosPorDia }) {
  return (
    <details className="rounded-md border border-slate-200 p-3">
      <summary className="cursor-pointer font-semibold">Ver dados em tabela</summary>
      <div className="mt-3 grid gap-6 md:grid-cols-2">
        <table className="w-full text-left text-sm">
          <caption className="mb-1 text-left font-semibold">Visualizações por foto</caption>
          <thead>
            <tr className="border-b border-slate-200">
              <th scope="col">Foto</th>
              <th scope="col" className="text-right">Visualizações</th>
            </tr>
          </thead>
          <tbody>
            {visualizacoesPorFoto.map((d) => (
              <tr key={d.id} className="border-b border-slate-100">
                <th scope="row" className="font-normal">{d.titulo}</th>
                <td className="text-right tabular-nums">{numero.format(d.visualizacoes)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className="w-full text-left text-sm">
          <caption className="mb-1 text-left font-semibold">Acessos por dia</caption>
          <thead>
            <tr className="border-b border-slate-200">
              <th scope="col">Data</th>
              <th scope="col" className="text-right">Acessos</th>
              <th scope="col" className="text-right">Únicos</th>
            </tr>
          </thead>
          <tbody>
            {acessosPorDia.map((d) => (
              <tr key={d.data.toISOString()} className="border-b border-slate-100">
                <th scope="row" className="font-normal">{dataCurta.format(d.data)}</th>
                <td className="text-right tabular-nums">{numero.format(d.acessos)}</td>
                <td className="text-right tabular-nums">{numero.format(d.unicos)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export default function VisualizadorAnalytics({ fotos }) {
  const { visualizacoesPorFoto, acessosPorDia } = useMemo(() => gerarDados(fotos), [fotos]);
  const [serieId, setSerieId] = useState(SERIES[0].id);
  const serie = SERIES.find((s) => s.id === serieId);

  const valores = acessosPorDia.map((d) => d[serieId]);
  const total = valores.reduce((soma, valor) => soma + valor, 0);
  const indicePico = valores.indexOf(Math.max(...valores));
  const maisVista = visualizacoesPorFoto.reduce((melhor, d) => (d.visualizacoes > melhor.visualizacoes ? d : melhor));

  const indicadores = [
    { rotulo: `${serie.rotulo} em ${DIAS} dias`, valor: numero.format(total) },
    { rotulo: "Média diária", valor: numero.format(Math.round(total / DIAS)) },
    { rotulo: "Pico", valor: `${numero.format(valores[indicePico])} em ${dataCurta.format(acessosPorDia[indicePico].data)}` },
    { rotulo: "Foto mais vista", valor: maisVista.titulo },
  ];

  return (
    <div className="space-y-6">
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {indicadores.map((indicador) => (
          <div key={indicador.rotulo} className="rounded-md bg-slate-50 p-3">
            <dt className="text-xs uppercase tracking-wide text-slate-600">{indicador.rotulo}</dt>
            <dd className="text-lg font-semibold text-slate-900">{indicador.valor}</dd>
          </div>
        ))}
      </dl>

      <GraficoBarras dados={visualizacoesPorFoto} />

      <fieldset className="flex flex-wrap gap-4">
        <legend className="mb-2 font-semibold">Série do gráfico de linha</legend>
        {SERIES.map((s) => (
          <label key={s.id} className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="serie-analytics"
              value={s.id}
              checked={serieId === s.id}
              onChange={() => setSerieId(s.id)}
            />
            {s.rotulo}
          </label>
        ))}
      </fieldset>

      <GraficoLinha dados={acessosPorDia} serie={serie} />

      <TabelaDados visualizacoesPorFoto={visualizacoesPorFoto} acessosPorDia={acessosPorDia} />
    </div>
  );
}
