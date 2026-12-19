import AvaliacaoRubrica from "@/components/AvaliacaoRubrica";

export const metadata = {
  title: "Avaliação por Rubricas — Atividade 8",
};

export default function PaginaRubrica() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Avaliação por Rubricas</h1>
        <p className="text-slate-600">
          Informe as notas de 0 a 10 de cada critério. A média ponderada e a situação são
          calculadas automaticamente.
        </p>
      </header>
      <AvaliacaoRubrica />
    </div>
  );
}
