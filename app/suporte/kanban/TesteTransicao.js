"use client";

import { useState } from "react";
import { useChamados } from "../context/ChamadosContext";
import { ESTAGIOS, ROTULOS_ESTAGIO, moverChamado } from "../context/chamadosReducer";

export default function TesteTransicao() {
  const { estado, dispatch } = useChamados();
  const [chamadoId, setChamadoId] = useState(String(estado.chamados[0]?.id ?? ""));
  const [destino, setDestino] = useState("EM_ATENDIMENTO");
  const [solucao, setSolucao] = useState("");

  function enviar(evento) {
    evento.preventDefault();
    dispatch(moverChamado(Number(chamadoId), destino, solucao));
  }

  return (
    <details className="cartao">
      <summary className="cursor-pointer text-lg font-semibold">
        Testar a máquina de estados com qualquer destino
      </summary>
      <p className="mt-2 text-sm text-slate-600">
        Os cartões só oferecem destinos válidos. Aqui é possível disparar qualquer transição para conferir que o
        reducer rejeita as inválidas e registra o motivo no histórico.
      </p>
      <form onSubmit={enviar} className="mt-3 grid gap-3 md:grid-cols-[1fr_1fr_2fr_auto] md:items-end">
        <div className="space-y-1">
          <label htmlFor="teste-chamado" className="block text-sm font-medium">
            Chamado
          </label>
          <select
            id="teste-chamado"
            className="campo"
            value={chamadoId}
            onChange={(e) => setChamadoId(e.target.value)}
          >
            {estado.chamados.map((c) => (
              <option key={c.id} value={c.id}>
                #{c.id} ({ROTULOS_ESTAGIO[c.estagio]})
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label htmlFor="teste-destino" className="block text-sm font-medium">
            Destino
          </label>
          <select id="teste-destino" className="campo" value={destino} onChange={(e) => setDestino(e.target.value)}>
            {ESTAGIOS.map((e) => (
              <option key={e} value={e}>
                {ROTULOS_ESTAGIO[e]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label htmlFor="teste-solucao" className="block text-sm font-medium">
            Solução (opcional)
          </label>
          <input id="teste-solucao" className="campo" value={solucao} onChange={(e) => setSolucao(e.target.value)} />
        </div>
        <button type="submit" className="btn">
          Disparar transição
        </button>
      </form>
    </details>
  );
}
