import { ChamadosProvider } from "../context/ChamadosContext";
import { ROTULOS_ESTAGIO, TRANSICOES } from "../context/chamadosReducer";
import QuadroKanban from "./QuadroKanban";

export const metadata = {
  title: "Kanban de Atendimento — Atividade 3",
};

export default function PaginaKanban() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Kanban de Atendimento</h1>
        <p className="text-slate-700">
          Chamados controlados por uma máquina de estados finita em <code>useReducer</code>, compartilhada via Context
          API. Transições fora da tabela abaixo são rejeitadas e registradas no histórico.
        </p>
        <details className="text-sm text-slate-700">
          <summary className="cursor-pointer font-medium">Tabela de transições permitidas</summary>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            {Object.entries(TRANSICOES).map(([origem, destinos]) => (
              <li key={origem}>
                <strong>{ROTULOS_ESTAGIO[origem]}</strong> →{" "}
                {destinos.length ? destinos.map((d) => ROTULOS_ESTAGIO[d]).join(" ou ") : "nenhum (estágio final)"}
                {origem === "EM_ATENDIMENTO" && " (Concluído exige solução preenchida)"}
              </li>
            ))}
          </ul>
        </details>
      </header>

      <ChamadosProvider>
        <QuadroKanban />
      </ChamadosProvider>
    </div>
  );
}
