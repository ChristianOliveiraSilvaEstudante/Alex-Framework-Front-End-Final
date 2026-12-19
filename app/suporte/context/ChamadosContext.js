"use client";

import { createContext, useContext, useMemo, useReducer } from "react";
import { chamadosReducer, criarEstadoInicial } from "./chamadosReducer";

const ChamadosContext = createContext(null);

export function ChamadosProvider({ children }) {
  const [estado, dispatch] = useReducer(chamadosReducer, undefined, criarEstadoInicial);
  const valor = useMemo(() => ({ estado, dispatch }), [estado]);

  return <ChamadosContext.Provider value={valor}>{children}</ChamadosContext.Provider>;
}

export function useChamados() {
  const contexto = useContext(ChamadosContext);
  if (contexto === null) {
    throw new Error("useChamados() deve ser usado dentro de <ChamadosProvider>.");
  }
  return contexto;
}
