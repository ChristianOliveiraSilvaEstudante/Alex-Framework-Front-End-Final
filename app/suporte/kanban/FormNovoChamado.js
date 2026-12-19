"use client";

import { useRef, useState } from "react";
import { useChamados } from "../context/ChamadosContext";
import { PRIORIDADES, criarChamado } from "../context/chamadosReducer";
import { ROTULOS_PRIORIDADE } from "./formatacao";

export default function FormNovoChamado() {
  const { dispatch } = useChamados();
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [prioridade, setPrioridade] = useState("MEDIA");
  const [erroTitulo, setErroTitulo] = useState("");
  const tituloRef = useRef(null);

  function enviar(evento) {
    evento.preventDefault();
    dispatch(criarChamado({ titulo, descricao, prioridade }));
    if (!titulo.trim()) {
      setErroTitulo("Informe um título para o chamado.");
      tituloRef.current?.focus();
      return;
    }
    setErroTitulo("");
    setTitulo("");
    setDescricao("");
    setPrioridade("MEDIA");
  }

  return (
    <form onSubmit={enviar} noValidate className="cartao space-y-3" aria-labelledby="titulo-novo-chamado">
      <h2 id="titulo-novo-chamado" className="text-lg font-semibold">
        Abrir novo chamado
      </h2>
      <div className="grid gap-3 md:grid-cols-[2fr_1fr]">
        <div className="space-y-1">
          <label htmlFor="novo-titulo" className="block text-sm font-medium">
            Título <span aria-hidden="true">*</span>
          </label>
          <input
            id="novo-titulo"
            ref={tituloRef}
            className="campo"
            value={titulo}
            onChange={(e) => {
              setTitulo(e.target.value);
              if (erroTitulo && e.target.value.trim()) setErroTitulo("");
            }}
            aria-required="true"
            aria-invalid={erroTitulo ? "true" : undefined}
            aria-describedby={erroTitulo ? "novo-titulo-erro" : undefined}
          />
          {erroTitulo && (
            <p id="novo-titulo-erro" className="text-sm text-red-700">
              {erroTitulo}
            </p>
          )}
        </div>
        <div className="space-y-1">
          <label htmlFor="novo-prioridade" className="block text-sm font-medium">
            Prioridade
          </label>
          <select
            id="novo-prioridade"
            className="campo"
            value={prioridade}
            onChange={(e) => setPrioridade(e.target.value)}
          >
            {PRIORIDADES.map((p) => (
              <option key={p} value={p}>
                {ROTULOS_PRIORIDADE[p]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="space-y-1">
        <label htmlFor="novo-descricao" className="block text-sm font-medium">
          Descrição
        </label>
        <textarea
          id="novo-descricao"
          className="campo"
          rows={2}
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primario">
        Abrir chamado
      </button>
    </form>
  );
}
