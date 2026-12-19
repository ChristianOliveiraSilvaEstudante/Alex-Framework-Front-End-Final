"use client";

import { useId, useState } from "react";
import { useChamados } from "../context/ChamadosContext";
import { ESTAGIOS, ROTULOS_ESTAGIO, TRANSICOES, moverChamado } from "../context/chamadosReducer";
import { ROTULOS_PRIORIDADE, formatarDataHora } from "./formatacao";

const ESTILO_PRIORIDADE = {
  BAIXA: "bg-slate-100 text-slate-700",
  MEDIA: "bg-amber-100 text-amber-900",
  ALTA: "bg-red-100 text-red-800",
};

function rotuloBotao(origem, destino) {
  if (destino === "CONCLUIDO") return "Concluir chamado";
  const avanca = ESTAGIOS.indexOf(destino) > ESTAGIOS.indexOf(origem);
  return `${avanca ? "Mover para" : "Devolver para"} ${ROTULOS_ESTAGIO[destino]}`;
}

export default function CartaoChamado({ chamado }) {
  const { dispatch } = useChamados();
  const [solucao, setSolucao] = useState("");
  const [erroSolucao, setErroSolucao] = useState("");
  const idBase = useId();
  const idTitulo = `${idBase}-titulo`;
  const idSolucao = `${idBase}-solucao`;
  const idErro = `${idBase}-erro`;

  const destinos = TRANSICOES[chamado.estagio];
  const podeConcluir = destinos.includes("CONCLUIDO");

  function mover(destino) {
    const concluindo = destino === "CONCLUIDO";
    setErroSolucao(concluindo && !solucao.trim() ? "Descreva a solução antes de concluir." : "");
    dispatch(moverChamado(chamado.id, destino, concluindo ? solucao : ""));
  }

  return (
    <article className="cartao space-y-3 shadow-sm" aria-labelledby={idTitulo}>
      <header className="space-y-1">
        <h3 id={idTitulo} className="font-semibold leading-snug">
          <span className="text-slate-500">#{chamado.id}</span> {chamado.titulo}
        </h3>
        <p className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className={`rounded px-2 py-0.5 font-medium ${ESTILO_PRIORIDADE[chamado.prioridade]}`}>
            Prioridade {ROTULOS_PRIORIDADE[chamado.prioridade]}
          </span>
          <span>
            Aberto em <time dateTime={chamado.criadoEm}>{formatarDataHora(chamado.criadoEm)}</time>
          </span>
        </p>
      </header>

      {chamado.descricao && <p className="text-sm text-slate-700">{chamado.descricao}</p>}

      {chamado.estagio === "CONCLUIDO" && (
        <p className="rounded bg-green-50 p-2 text-sm text-green-900">
          <strong>Solução:</strong> {chamado.solucao}
        </p>
      )}

      {podeConcluir && (
        <div className="space-y-1">
          <label htmlFor={idSolucao} className="block text-sm font-medium">
            Solução aplicada <span className="text-slate-500">(obrigatória para concluir)</span>
          </label>
          <textarea
            id={idSolucao}
            className="campo text-sm"
            rows={2}
            value={solucao}
            onChange={(e) => {
              setSolucao(e.target.value);
              if (erroSolucao && e.target.value.trim()) setErroSolucao("");
            }}
            aria-invalid={erroSolucao ? "true" : undefined}
            aria-describedby={erroSolucao ? idErro : undefined}
          />
          {erroSolucao && (
            <p id={idErro} className="text-sm text-red-700">
              {erroSolucao}
            </p>
          )}
        </div>
      )}

      {destinos.length > 0 ? (
        <div className="flex flex-wrap gap-2" role="group" aria-label={`Movimentar chamado #${chamado.id}`}>
          {destinos.map((destino) => (
            <button
              key={destino}
              type="button"
              className={destino === "CONCLUIDO" ? "btn btn-primario" : "btn"}
              onClick={() => mover(destino)}
            >
              {rotuloBotao(chamado.estagio, destino)}
            </button>
          ))}
        </div>
      ) : (
        <p className="text-xs text-slate-500">Estágio final: sem transições disponíveis.</p>
      )}
    </article>
  );
}
