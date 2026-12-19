import Simulador from "./Simulador";

export const metadata = {
  title: "Simulador Price vs. SAC — Caderno Next.js",
  description: "Compare a Tabela Price e o Sistema de Amortização Constante (SAC) mês a mês.",
};

export default function PaginaSimulador() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm font-medium text-slate-600">Atividade 2</p>
        <h1 className="text-2xl font-bold text-slate-900">Simulador de Empréstimos: Price x SAC</h1>
        <p className="max-w-3xl text-slate-700">
          Informe o valor, a taxa de juros anual e o prazo. A simulação é recalculada a cada alteração e compara a
          Tabela Price (parcelas fixas) com o Sistema de Amortização Constante (parcelas decrescentes).
        </p>
      </header>
      <Simulador />
    </div>
  );
}
