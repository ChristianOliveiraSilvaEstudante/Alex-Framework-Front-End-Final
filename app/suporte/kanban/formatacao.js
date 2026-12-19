const formatador = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "medium",
  timeZone: "America/Campo_Grande",
});

export function formatarDataHora(iso) {
  return formatador.format(new Date(iso));
}

export const ROTULOS_PRIORIDADE = { BAIXA: "Baixa", MEDIA: "Média", ALTA: "Alta" };
