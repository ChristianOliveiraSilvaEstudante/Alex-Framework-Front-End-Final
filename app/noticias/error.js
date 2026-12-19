"use client";

import { useEffect } from "react";

export default function ErroNoticias({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section role="alert" className="cartao mx-auto max-w-3xl border-red-300 bg-red-50">
      <h1 className="text-xl font-bold text-red-800">Não foi possível carregar o feed de notícias</h1>
      <p className="mt-2 text-red-800">Ocorreu um erro inesperado ao montar esta página.</p>
      <button type="button" className="btn btn-primario mt-4" onClick={() => reset()}>
        Tentar novamente
      </button>
    </section>
  );
}
