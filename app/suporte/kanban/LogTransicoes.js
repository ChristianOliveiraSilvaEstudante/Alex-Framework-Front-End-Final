"use client";

import { useChamados } from "../context/ChamadosContext";
import { ROTULOS_ESTAGIO } from "../context/chamadosReducer";
import { formatarDataHora } from "./formatacao";

const ROTULOS_ACAO = { CRIAR_CHAMADO: "Criação", MOVER_CHAMADO: "Movimentação" };

function rotuloEstagio(estagio) {
  return ROTULOS_ESTAGIO[estagio] ?? estagio ?? "—";
}

export default function LogTransicoes() {
  const { estado } = useChamados();
  const { log } = estado;
  const rejeitadas = log.filter((e) => e.resultado === "REJEITADA").length;

  return (
    <details className="cartao" open>
      <summary className="cursor-pointer text-lg font-semibold">
        Histórico de transições da sessão ({log.length} registradas, {rejeitadas} rejeitadas)
      </summary>
      {log.length === 0 ? (
        <p className="mt-3 text-sm text-slate-600">
          Nenhuma transição disparada ainda. Movimente um cartão ou abra um chamado.
        </p>
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Log cronológico de transições, da mais antiga para a mais recente</caption>
            <thead className="border-b border-slate-200 text-slate-600">
              <tr>
                <th scope="col" className="py-2 pr-3">#</th>
                <th scope="col" className="py-2 pr-3">Data/hora</th>
                <th scope="col" className="py-2 pr-3">Ação</th>
                <th scope="col" className="py-2 pr-3">Chamado</th>
                <th scope="col" className="py-2 pr-3">De → Para</th>
                <th scope="col" className="py-2 pr-3">Resultado</th>
                <th scope="col" className="py-2">Motivo / detalhe</th>
              </tr>
            </thead>
            <tbody>
              {log.map((e) => (
                <tr key={e.seq} className="border-b border-slate-100 align-top">
                  <td className="py-2 pr-3">{e.seq}</td>
                  <td className="py-2 pr-3 whitespace-nowrap">
                    <time dateTime={e.dataHora}>{formatarDataHora(e.dataHora)}</time>
                  </td>
                  <td className="py-2 pr-3">{ROTULOS_ACAO[e.acao]}</td>
                  <td className="py-2 pr-3">
                    {e.chamadoId !== null ? `#${e.chamadoId} ` : ""}
                    {e.titulo || "(sem título)"}
                  </td>
                  <td className="py-2 pr-3 whitespace-nowrap">
                    {rotuloEstagio(e.de)} → {rotuloEstagio(e.para)}
                  </td>
                  <td className="py-2 pr-3">
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold ${
                        e.resultado === "ACEITA" ? "bg-green-100 text-green-900" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {e.resultado === "ACEITA" ? "Aceita" : "Rejeitada"}
                    </span>
                  </td>
                  <td className="py-2">{e.motivo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </details>
  );
}
