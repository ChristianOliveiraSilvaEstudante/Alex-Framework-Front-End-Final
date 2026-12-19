"use server";

import { revalidateTag } from "next/cache";
import { buscarSala, criarReserva, validarReserva, verificarConflito } from "@/lib/reservas-db";

const LATENCIA_SIMULADA_MS = 1000;

function esperar(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

export async function reservarSala(formData) {
  const dados = {
    salaId: String(formData.get("salaId") ?? "").trim(),
    dataHora: String(formData.get("dataHora") ?? "").trim(),
    responsavel: String(formData.get("responsavel") ?? ""),
  };

  await esperar(LATENCIA_SIMULADA_MS);

  const erros = validarReserva(dados);
  if (Object.keys(erros).length > 0) {
    return { success: false, message: "Não foi possível reservar: verifique os campos destacados.", erros };
  }

  // Verificação e gravação ficam juntas, sem await entre elas, para que duas
  // requisições simultâneas não passem ambas pela checagem de conflito.
  if (verificarConflito(dados.salaId, dados.dataHora)) {
    return { success: false, message: "Conflito de horário" };
  }

  const reserva = criarReserva(dados);
  revalidateTag("lista-reservas");

  return {
    success: true,
    message: `Reserva confirmada: ${buscarSala(reserva.salaId).nome} para ${reserva.responsavel}.`,
    reserva,
  };
}
