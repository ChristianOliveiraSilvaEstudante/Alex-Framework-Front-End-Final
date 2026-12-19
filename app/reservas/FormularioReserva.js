"use client";

import { startTransition, useOptimistic, useState, useTransition } from "react";
import { reservarSala } from "./actions";

const ROTULO_OTIMISTA = "Agendada (Processando...)";
const ORDEM_CAMPOS = ["salaId", "dataHora", "responsavel"];

function formatarDataHora(dataHora) {
  if (!dataHora) return "Data não informada";
  const [data, hora] = dataHora.split("T");
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano} às ${hora}`;
}

function adicionarReserva(reservasAtuais, novaReserva) {
  return [...reservasAtuais, novaReserva];
}

export default function FormularioReserva({ salas, reservas }) {
  const [reservasExibidas, adicionarOtimista] = useOptimistic(reservas, adicionarReserva);
  const [enviando, iniciarTransicao] = useTransition();
  const [resultado, setResultado] = useState(null);
  const [erros, setErros] = useState({});

  function enviar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const formData = new FormData(formulario);
    setResultado(null);
    setErros({});

    iniciarTransicao(async () => {
      adicionarOtimista({
        id: `otimista-${Date.now()}`,
        salaId: String(formData.get("salaId") ?? ""),
        dataHora: String(formData.get("dataHora") ?? ""),
        responsavel: String(formData.get("responsavel") ?? "").trim(),
        processando: true,
      });

      let resposta;
      try {
        resposta = await reservarSala(formData);
      } catch {
        resposta = { success: false, message: "Falha de comunicação com o servidor. Tente novamente." };
      }

      startTransition(() => {
        setResultado({ sucesso: resposta.success, mensagem: resposta.message });
        setErros(resposta.erros ?? {});
        if (resposta.success) formulario.reset();
      });

      // O botão fica desabilitado durante o envio e o navegador joga o foco para o <body>.
      const primeiroComErro = ORDEM_CAMPOS.find((nome) => resposta.erros?.[nome]);
      const campoFoco = resposta.success ? "salaId" : (primeiroComErro ?? "dataHora");
      formulario.elements.namedItem(campoFoco)?.focus();
    });
  }

  const reservasPorSala = salas.map((sala) => ({
    ...sala,
    reservas: reservasExibidas
      .filter((reserva) => reserva.salaId === sala.id)
      .sort((a, b) => a.dataHora.localeCompare(b.dataHora)),
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
      <form onSubmit={enviar} noValidate className="cartao space-y-4 self-start" aria-labelledby="titulo-form">
        <h2 id="titulo-form" className="text-lg font-semibold">
          Nova reserva
        </h2>

        <div>
          <label htmlFor="salaId" className="mb-1 block text-sm font-medium">
            Sala
          </label>
          <select
            id="salaId"
            name="salaId"
            className="campo"
            defaultValue=""
            aria-required="true"
            aria-invalid={erros.salaId ? "true" : undefined}
            aria-describedby={erros.salaId ? "erro-salaId" : undefined}
          >
            <option value="" disabled>
              Selecione...
            </option>
            {salas.map((sala) => (
              <option key={sala.id} value={sala.id}>
                {sala.nome} ({sala.capacidade} lugares)
              </option>
            ))}
          </select>
          {erros.salaId && (
            <p id="erro-salaId" className="mt-1 text-sm text-red-700">
              {erros.salaId}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="dataHora" className="mb-1 block text-sm font-medium">
            Data e horário de início
          </label>
          <input
            id="dataHora"
            name="dataHora"
            type="datetime-local"
            className="campo"
            aria-required="true"
            aria-invalid={erros.dataHora ? "true" : undefined}
            aria-describedby={erros.dataHora ? "erro-dataHora" : undefined}
          />
          {erros.dataHora && (
            <p id="erro-dataHora" className="mt-1 text-sm text-red-700">
              {erros.dataHora}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="responsavel" className="mb-1 block text-sm font-medium">
            Responsável
          </label>
          <input
            id="responsavel"
            name="responsavel"
            type="text"
            autoComplete="name"
            maxLength={80}
            className="campo"
            aria-required="true"
            aria-invalid={erros.responsavel ? "true" : undefined}
            aria-describedby={erros.responsavel ? "erro-responsavel" : undefined}
          />
          {erros.responsavel && (
            <p id="erro-responsavel" className="mt-1 text-sm text-red-700">
              {erros.responsavel}
            </p>
          )}
        </div>

        <button type="submit" className="btn btn-primario" disabled={enviando}>
          {enviando ? "Reservando..." : "Reservar sala"}
        </button>

        <p role="status" className="text-sm text-slate-600">
          {enviando ? "Enviando reserva ao servidor..." : ""}
        </p>

        {resultado && !resultado.sucesso && (
          <div role="alert" className="rounded-md border-2 border-red-700 bg-red-50 p-3 font-semibold text-red-800">
            {resultado.mensagem}
          </div>
        )}
        {resultado?.sucesso && (
          <div role="status" className="rounded-md border border-green-700 bg-green-50 p-3 text-green-800">
            {resultado.mensagem}
          </div>
        )}

        <p className="text-xs text-slate-500">
          Dica para testar o conflito: o Laboratório de Informática 1 já está reservado em 01/02/2027 às
          08:00.
        </p>
      </form>

      <section aria-labelledby="titulo-lista" className="space-y-4">
        <h2 id="titulo-lista" className="text-lg font-semibold">
          Reservas por sala
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {reservasPorSala.map((sala) => (
            <li key={sala.id} className="cartao">
              <h3 className="font-semibold">{sala.nome}</h3>
              <p className="text-xs text-slate-500">
                {sala.reservas.length === 0
                  ? "Nenhuma reserva"
                  : `${sala.reservas.length} reserva(s)`}
              </p>
              {sala.reservas.length > 0 && (
                <ul className="mt-2 space-y-2">
                  {sala.reservas.map((reserva) => (
                    <li
                      key={reserva.id}
                      aria-busy={reserva.processando ? "true" : undefined}
                      className={`rounded-md border p-2 text-sm ${
                        reserva.processando ? "border-amber-400 bg-amber-50" : "border-slate-200"
                      }`}
                    >
                      <span className="block font-medium">{formatarDataHora(reserva.dataHora)}</span>
                      <span className="block text-slate-600">{reserva.responsavel || "—"}</span>
                      <span
                        className={`mt-1 inline-block rounded px-2 py-0.5 text-xs font-semibold ${
                          reserva.processando ? "bg-amber-200 text-amber-900" : "bg-green-100 text-green-800"
                        }`}
                      >
                        {reserva.processando ? ROTULO_OTIMISTA : "Confirmada"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
