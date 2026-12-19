"use client";

import { useState } from "react";
import { useChamados } from "../context/ChamadosContext";
import { ESTAGIOS, ROTULOS_ESTAGIO, moverChamado, transicaoPermitida } from "../context/chamadosReducer";
import CartaoChamado from "./CartaoChamado";
import FormNovoChamado from "./FormNovoChamado";
import LogTransicoes from "./LogTransicoes";
import TesteTransicao from "./TesteTransicao";

const COR_COLUNA = {
  ABERTO: "border-t-sky-500",
  TRIAGEM: "border-t-amber-500",
  EM_ATENDIMENTO: "border-t-violet-500",
  CONCLUIDO: "border-t-green-600",
};

function mensagemUltimaTransicao(entrada) {
  if (!entrada) return "";
  const alvo = entrada.chamadoId !== null ? `Chamado #${entrada.chamadoId}` : "Novo chamado";
  if (entrada.resultado === "REJEITADA") return `Transição rejeitada — ${alvo}: ${entrada.motivo}`;
  if (entrada.acao === "CRIAR_CHAMADO") return `${alvo} aberto: ${entrada.titulo}.`;
  return `${alvo} movido de ${ROTULOS_ESTAGIO[entrada.de]} para ${ROTULOS_ESTAGIO[entrada.para]}.`;
}

function estiloAlvo(arraste, estagio, sobre) {
  if (!arraste || arraste.estagio === estagio) return "";
  if (!transicaoPermitida(arraste.estagio, estagio)) return "opacity-60 outline-2 outline-dashed outline-red-400";
  return sobre
    ? "outline-2 outline-dashed outline-green-500 bg-green-50"
    : "outline-2 outline-dashed outline-green-500";
}

export default function QuadroKanban() {
  const { estado, dispatch } = useChamados();
  const ultima = estado.log.at(-1);
  const [arraste, setArraste] = useState(null);
  const [colunaSobre, setColunaSobre] = useState(null);
  const [pedidoSolucao, setPedidoSolucao] = useState(null);

  function soltar(evento, destino) {
    evento.preventDefault();
    const origem = arraste;
    setArraste(null);
    setColunaSobre(null);
    if (!origem || origem.estagio === destino) return;

    dispatch(moverChamado(origem.id, destino, destino === "CONCLUIDO" ? origem.solucao : ""));
    if (destino === "CONCLUIDO" && transicaoPermitida(origem.estagio, destino) && !origem.solucao.trim()) {
      setPedidoSolucao({ id: origem.id, vez: Date.now() });
    }
  }

  return (
    <div className="space-y-6">
      <FormNovoChamado />

      <p
        role="status"
        aria-live="polite"
        className={`min-h-6 text-sm font-medium ${ultima?.resultado === "REJEITADA" ? "text-red-700" : "text-green-800"}`}
      >
        {mensagemUltimaTransicao(ultima)}
      </p>

      <p className="text-sm text-slate-600">
        Arraste um cartão pela alça <span aria-hidden="true">⠿</span> até outra coluna ou use os botões do
        cartão. Durante o arraste, colunas permitidas ficam com contorno verde e as proibidas, em vermelho; soltar
        numa coluna proibida é recusado pelo reducer e registrado no log.
      </p>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {ESTAGIOS.map((estagio) => {
          const chamados = estado.chamados.filter((c) => c.estagio === estagio);
          const idColuna = `coluna-${estagio}`;
          return (
            <section
              key={estagio}
              aria-labelledby={idColuna}
              onDragOver={(evento) => {
                if (!arraste) return;
                evento.preventDefault();
                evento.dataTransfer.dropEffect = "move";
                if (colunaSobre !== estagio) setColunaSobre(estagio);
              }}
              onDragLeave={(evento) => {
                if (!evento.currentTarget.contains(evento.relatedTarget)) setColunaSobre(null);
              }}
              onDrop={(evento) => soltar(evento, estagio)}
              className={`rounded-lg border border-t-4 border-slate-200 bg-slate-100 p-3 transition-colors ${COR_COLUNA[estagio]} ${estiloAlvo(arraste, estagio, colunaSobre === estagio)}`}
            >
              <h2 id={idColuna} className="mb-3 flex items-center justify-between font-semibold">
                {ROTULOS_ESTAGIO[estagio]}
                <span className="rounded-full bg-white px-2 text-sm text-slate-700">
                  {chamados.length}
                  <span className="sr-only"> chamado(s)</span>
                </span>
              </h2>
              {chamados.length === 0 ? (
                <p className="text-sm text-slate-500">Nenhum chamado neste estágio.</p>
              ) : (
                <ul className="space-y-3">
                  {chamados.map((c) => (
                    <li key={c.id}>
                      <CartaoChamado
                        chamado={c}
                        arrastando={arraste?.id === c.id}
                        onIniciarArraste={setArraste}
                        onFinalizarArraste={() => {
                          setArraste(null);
                          setColunaSobre(null);
                        }}
                        pedidoSolucao={pedidoSolucao?.id === c.id ? pedidoSolucao.vez : null}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      <TesteTransicao />
      <LogTransicoes />
    </div>
  );
}
