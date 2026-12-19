"use client";

import { useSyncExternalStore } from "react";

const CHAVE = "tema";

function temaAtual() {
  return document.documentElement.classList.contains("dark") ? "escuro" : "claro";
}

function assinar(callback) {
  const observador = new MutationObserver(callback);
  observador.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observador.disconnect();
}

export default function BotaoTema() {
  const tema = useSyncExternalStore(assinar, temaAtual, () => null);
  const escuro = tema === "escuro";

  function alternar() {
    const proximo = escuro ? "claro" : "escuro";
    document.documentElement.classList.toggle("dark", proximo === "escuro");
    try {
      localStorage.setItem(CHAVE, proximo);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-pressed={tema === null ? undefined : escuro}
      aria-label="Modo escuro"
      className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
    >
      <span aria-hidden="true">{escuro ? "☾" : "☀"}</span>
      <span aria-hidden="true" className="hidden sm:inline">
        Modo escuro
      </span>
    </button>
  );
}
