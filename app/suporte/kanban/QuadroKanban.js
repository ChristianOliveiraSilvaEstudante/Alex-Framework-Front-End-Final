"use client";

import { useChamados } from "../context/ChamadosContext";
import { ESTAGIOS, ROTULOS_ESTAGIO } from "../context/chamadosReducer";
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

export default function QuadroKanban() {
  const { estado } = useChamados();
  const ultima = estado.log.at(-1);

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

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {ESTAGIOS.map((estagio) => {
          const chamados = estado.chamados.filter((c) => c.estagio === estagio);
          const idColuna = `coluna-${estagio}`;
          return (
            <section
              key={estagio}
              aria-labelledby={idColuna}
              className={`rounded-lg border border-t-4 border-slate-200 bg-slate-100 p-3 ${COR_COLUNA[estagio]}`}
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
                      <CartaoChamado chamado={c} />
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
