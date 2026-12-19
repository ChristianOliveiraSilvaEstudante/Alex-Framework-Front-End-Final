export const DURACAO_RESERVA_MINUTOS = 60;

const PADRAO_DATA_HORA = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;

const salas = [
  { id: "lab-1", nome: "Laboratório de Informática 1", capacidade: 30 },
  { id: "lab-2", nome: "Laboratório de Informática 2", capacidade: 25 },
  { id: "sala-201", nome: "Sala de Aula 201", capacidade: 40 },
  { id: "auditorio", nome: "Auditório", capacidade: 120 },
];

function criarBase() {
  return {
    instancia: crypto.randomUUID(),
    proximoId: 3,
    reservas: [
      { id: "1", salaId: "lab-1", dataHora: "2027-02-01T08:00", responsavel: "Coordenação do TADS" },
      { id: "2", salaId: "auditorio", dataHora: "2027-02-01T19:00", responsavel: "Prof.ª Mariana Souza" },
    ],
  };
}

// globalThis preserva a base entre recargas de módulo (HMR) no servidor de desenvolvimento.
const base = globalThis.__reservasDb ?? (globalThis.__reservasDb = criarBase());

export function idDaBase() {
  return base.instancia;
}

export function listarSalas() {
  return salas.map((sala) => ({ ...sala }));
}

export function buscarSala(salaId) {
  return salas.find((sala) => sala.id === salaId) ?? null;
}

export function listarReservas() {
  return base.reservas.map((reserva) => ({ ...reserva }));
}

/** Converte "AAAA-MM-DDTHH:mm" em minutos absolutos; retorna null se a data for inválida. */
export function paraMinutos(dataHora) {
  const partes = PADRAO_DATA_HORA.exec(dataHora ?? "");
  if (!partes) return null;
  const [ano, mes, dia, hora, minuto] = partes.slice(1).map(Number);
  const data = new Date(Date.UTC(ano, mes - 1, dia, hora, minuto));
  const valida =
    data.getUTCFullYear() === ano &&
    data.getUTCMonth() === mes - 1 &&
    data.getUTCDate() === dia &&
    data.getUTCHours() === hora &&
    data.getUTCMinutes() === minuto;
  return valida ? data.getTime() / 60000 : null;
}

/** Há conflito quando a mesma sala já tem reserva cujo intervalo de 1 h se sobrepõe ao solicitado. */
export function existeConflito(reservas, salaId, dataHora) {
  const inicio = paraMinutos(dataHora);
  if (inicio === null) return false;
  return reservas.some((reserva) => {
    if (reserva.salaId !== salaId) return false;
    const inicioExistente = paraMinutos(reserva.dataHora);
    return Math.abs(inicioExistente - inicio) < DURACAO_RESERVA_MINUTOS;
  });
}

export function verificarConflito(salaId, dataHora) {
  return existeConflito(base.reservas, salaId, dataHora);
}

export function validarReserva({ salaId, dataHora, responsavel }, agora = new Date()) {
  const erros = {};

  if (!salaId) erros.salaId = "Selecione uma sala.";
  else if (!buscarSala(salaId)) erros.salaId = "Sala inexistente.";

  const minutos = paraMinutos(dataHora);
  const minutosAgora =
    Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate(), agora.getHours(), agora.getMinutes()) / 60000;
  if (!dataHora) erros.dataHora = "Informe a data e o horário.";
  else if (minutos === null) erros.dataHora = "Data/hora inválida (use o seletor do campo).";
  else if (minutos < minutosAgora) erros.dataHora = "Não é possível reservar no passado.";

  const nome = (responsavel ?? "").trim();
  if (nome.length < 3) erros.responsavel = "Informe o nome do responsável (mínimo de 3 caracteres).";
  else if (nome.length > 80) erros.responsavel = "O nome do responsável deve ter no máximo 80 caracteres.";

  return erros;
}

export function criarReserva({ salaId, dataHora, responsavel }) {
  const reserva = {
    id: String(base.proximoId++),
    salaId,
    dataHora,
    responsavel: responsavel.trim(),
  };
  base.reservas = [...base.reservas, reserva];
  return { ...reserva };
}
