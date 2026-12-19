"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const VisualizadorAnalytics = dynamic(() => import("@/components/VisualizadorAnalytics"), {
  ssr: false,
  loading: () => (
    <p role="status" className="flex items-center gap-3 py-6 text-slate-700">
      <span
        aria-hidden="true"
        className="inline-block size-5 animate-spin rounded-full border-2 border-slate-300 border-t-blue-700"
      />
      Carregando gráficos interativos…
    </p>
  ),
});

export default function BotaoAnalytics({ fotos }) {
  const [exibir, setExibir] = useState(false);

  return (
    <section aria-labelledby="titulo-analytics" className="cartao space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="titulo-analytics"
            className="font-(family-name:--font-titulo) text-2xl font-semibold"
          >
            Engajamento da galeria
          </h2>
          <p className="text-sm text-slate-600">
            O módulo de gráficos só é baixado depois que você pedir para exibi-lo.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primario"
          aria-expanded={exibir}
          aria-controls="painel-analytics"
          onClick={() => setExibir((atual) => !atual)}
        >
          {exibir ? "Ocultar Gráficos Interativos" : "Exibir Gráficos Interativos"}
        </button>
      </div>
      <div id="painel-analytics">{exibir && <VisualizadorAnalytics fotos={fotos} />}</div>
    </section>
  );
}
