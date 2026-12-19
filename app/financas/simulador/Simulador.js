"use client";

import { useMemo, useState } from "react";
import {
  PRAZO_MAXIMO,
  PRAZO_MINIMO,
  formatarMoeda,
  formatarPercentual,
  simular,
  validarEntradas,
} from "@/lib/amortizacao";
import GraficoSaldo from "./GraficoSaldo";
import TabelaDetalhada from "./TabelaDetalhada";

const CAMPOS = [
  {
    nome: "valor",
    rotulo: "Valor do empréstimo (R$)",
    ajuda: "Valor positivo. Ex.: 100000, 100000,50 ou 100.000,50",
    inputMode: "decimal",
  },
  {
    nome: "taxa",
    rotulo: "Taxa de juros anual (%)",
    ajuda: "Taxa efetiva ao ano, maior ou igual a zero. Ex.: 12 ou 9,5",
    inputMode: "decimal",
  },
  {
    nome: "prazo",
    rotulo: "Prazo (meses)",
    ajuda: `Número inteiro entre ${PRAZO_MINIMO} e ${PRAZO_MAXIMO}.`,
    inputMode: "numeric",
  },
];

export default function Simulador() {
  const [entradas, setEntradas] = useState({ valor: "100000", taxa: "12", prazo: "120" });

  const { erros, valido, dados, resultado } = useMemo(() => {
    const validacao = validarEntradas(entradas);
    return { ...validacao, resultado: validacao.valido ? simular(validacao.dados) : null };
  }, [entradas]);

  function alterarCampo(evento) {
    const { name, value } = evento.target;
    setEntradas((atuais) => ({ ...atuais, [name]: value }));
  }

  return (
    <div className="space-y-6">
      <form className="cartao grid gap-4 sm:grid-cols-3" noValidate onSubmit={(e) => e.preventDefault()}>
        {CAMPOS.map((campo) => {
          const idCampo = `campo-${campo.nome}`;
          const idAjuda = `${idCampo}-ajuda`;
          const idErro = `${idCampo}-erro`;
          const erro = erros[campo.nome];
          return (
            <div key={campo.nome} className="space-y-1">
              <label htmlFor={idCampo} className="block text-sm font-medium text-slate-800">
                {campo.rotulo}
              </label>
              <input
                id={idCampo}
                name={campo.nome}
                type="text"
                inputMode={campo.inputMode}
                autoComplete="off"
                required
                className="campo"
                value={entradas[campo.nome]}
                onChange={alterarCampo}
                aria-invalid={erro ? "true" : "false"}
                aria-describedby={erro ? `${idErro} ${idAjuda}` : idAjuda}
              />
              <p id={idAjuda} className="text-xs text-slate-600">
                {campo.ajuda}
              </p>
              {erro && (
                <p id={idErro} className="text-sm font-medium text-red-700">
                  {erro}
                </p>
              )}
            </div>
          );
        })}
      </form>

      <p role="status" className="text-sm text-slate-700">
        {valido
          ? `Simulação atualizada: taxa mensal equivalente de ${formatarPercentual(resultado.taxaMensal)}.`
          : "Corrija os campos destacados para ver a simulação."}
      </p>

      {resultado && (
        <>
          <section aria-labelledby="titulo-comparativo" className="cartao overflow-x-auto">
            <h2 id="titulo-comparativo" className="mb-3 text-lg font-semibold text-slate-900">
              Comparativo lado a lado
            </h2>
            <table className="w-full min-w-[28rem] text-left text-sm">
              <caption className="sr-only">
                Primeira parcela, última parcela, total de juros e total pago na Tabela Price e no SAC
              </caption>
              <thead>
                <tr className="border-b border-slate-300">
                  <th scope="col" className="py-2 pr-4">Indicador</th>
                  <th scope="col" className="py-2 pr-4 text-right">Tabela Price</th>
                  <th scope="col" className="py-2 pr-4 text-right">SAC</th>
                  <th scope="col" className="py-2 text-right">Diferença (Price − SAC)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Primeira parcela", "primeiraParcela"],
                  ["Última parcela", "ultimaParcela"],
                  ["Total de juros", "totalJuros"],
                  ["Total pago", "totalPago"],
                ].map(([rotulo, chave]) => (
                  <tr key={chave} className="border-b border-slate-100">
                    <th scope="row" className="py-2 pr-4 font-medium">{rotulo}</th>
                    <td className="py-2 pr-4 text-right tabular-nums">{formatarMoeda(resultado.price.resumo[chave])}</td>
                    <td className="py-2 pr-4 text-right tabular-nums">{formatarMoeda(resultado.sac.resumo[chave])}</td>
                    <td className="py-2 text-right tabular-nums">
                      {formatarMoeda(resultado.price.resumo[chave] - resultado.sac.resumo[chave])}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section aria-labelledby="titulo-grafico" className="space-y-3">
            <h2 id="titulo-grafico" className="text-lg font-semibold text-slate-900">
              Evolução do saldo devedor
            </h2>
            <GraficoSaldo
              principal={dados.principal}
              tabelaPrice={resultado.price.tabela}
              tabelaSac={resultado.sac.tabela}
            />
          </section>

          <section aria-labelledby="titulo-tabelas" className="space-y-3">
            <h2 id="titulo-tabelas" className="text-lg font-semibold text-slate-900">
              Tabelas mês a mês
            </h2>
            <TabelaDetalhada titulo="Tabela Price" tabela={resultado.price.tabela} />
            <TabelaDetalhada titulo="SAC" tabela={resultado.sac.tabela} />
          </section>
        </>
      )}
    </div>
  );
}
