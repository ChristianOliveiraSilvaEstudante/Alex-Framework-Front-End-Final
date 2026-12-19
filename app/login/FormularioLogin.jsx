"use client";

import { useActionState } from "react";
import { entrar } from "./actions";

const ESTADO_INICIAL = { erro: null, usuario: "" };

export default function FormularioLogin({ destino }) {
  const [estado, acao, pendente] = useActionState(entrar, ESTADO_INICIAL);
  const temErro = Boolean(estado.erro);

  return (
    <form action={acao} className="cartao w-full space-y-4 p-6" aria-describedby={temErro ? "erro-login" : undefined}>
      <input type="hidden" name="redirect" value={destino} />

      <div className="space-y-1">
        <label htmlFor="usuario" className="block text-sm font-medium text-slate-800">
          Usuário
        </label>
        <input
          id="usuario"
          name="usuario"
          type="text"
          autoComplete="username"
          required
          defaultValue={estado.usuario}
          aria-invalid={temErro}
          className="campo"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="senha" className="block text-sm font-medium text-slate-800">
          Senha
        </label>
        <input
          id="senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={temErro}
          className="campo"
        />
      </div>

      {temErro && (
        <p id="erro-login" role="alert" className="text-sm font-medium text-red-700">
          {estado.erro}
        </p>
      )}

      <button type="submit" className="btn btn-primario w-full justify-center py-2" disabled={pendente}>
        {pendente ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
