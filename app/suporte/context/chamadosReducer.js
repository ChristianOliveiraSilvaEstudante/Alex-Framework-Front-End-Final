export const ESTAGIOS = ["ABERTO", "TRIAGEM", "EM_ATENDIMENTO", "CONCLUIDO"];

export const ROTULOS_ESTAGIO = {
  ABERTO: "Aberto",
  TRIAGEM: "Triagem",
  EM_ATENDIMENTO: "Em atendimento",
  CONCLUIDO: "Concluído",
};

export const TRANSICOES = {
  ABERTO: ["TRIAGEM"],
  TRIAGEM: ["EM_ATENDIMENTO", "ABERTO"],
  EM_ATENDIMENTO: ["CONCLUIDO", "TRIAGEM"],
  CONCLUIDO: [],
};

export const PRIORIDADES = ["BAIXA", "MEDIA", "ALTA"];

export const CRIAR_CHAMADO = "CRIAR_CHAMADO";
export const MOVER_CHAMADO = "MOVER_CHAMADO";

export function transicaoPermitida(origem, destino) {
  return (TRANSICOES[origem] ?? []).includes(destino);
}

export function criarChamado({ titulo, descricao = "", prioridade = "MEDIA" }) {
  return {
    type: CRIAR_CHAMADO,
    payload: { titulo, descricao, prioridade, dataHora: new Date().toISOString() },
  };
}

export function moverChamado(id, destino, solucao = "") {
  return {
    type: MOVER_CHAMADO,
    payload: { id, destino, solucao, dataHora: new Date().toISOString() },
  };
}

export function criarEstadoInicial() {
  return {
    proximoId: 6,
    proximoSeqLog: 1,
    chamados: [
      {
        id: 1,
        titulo: "Impressora do laboratório 3 sem conexão",
        descricao: "A impressora não aparece na rede desde segunda-feira.",
        prioridade: "MEDIA",
        estagio: "ABERTO",
        solucao: "",
        criadoEm: "2026-12-14T11:20:00.000Z",
      },
      {
        id: 2,
        titulo: "Senha do SUAP expirada",
        descricao: "Estudante não consegue redefinir a senha pelo e-mail institucional.",
        prioridade: "ALTA",
        estagio: "ABERTO",
        solucao: "",
        criadoEm: "2026-12-15T13:05:00.000Z",
      },
      {
        id: 3,
        titulo: "Projetor da sala 12 piscando",
        descricao: "Imagem some a cada poucos minutos durante a aula.",
        prioridade: "BAIXA",
        estagio: "TRIAGEM",
        solucao: "",
        criadoEm: "2026-12-15T17:40:00.000Z",
      },
      {
        id: 4,
        titulo: "Wi-Fi instável no bloco B",
        descricao: "Quedas frequentes no período noturno.",
        prioridade: "ALTA",
        estagio: "EM_ATENDIMENTO",
        solucao: "",
        criadoEm: "2026-12-16T22:10:00.000Z",
      },
      {
        id: 5,
        titulo: "Instalação do Node.js no laboratório 1",
        descricao: "Professor solicitou Node 22 em todas as máquinas.",
        prioridade: "MEDIA",
        estagio: "CONCLUIDO",
        solucao: "Node 22 LTS instalado via imagem padrão do laboratório.",
        criadoEm: "2026-12-12T12:00:00.000Z",
      },
    ],
    log: [],
  };
}

function registrar(estado, entrada) {
  return {
    ...estado,
    proximoSeqLog: estado.proximoSeqLog + 1,
    log: [...estado.log, { seq: estado.proximoSeqLog, ...entrada }],
  };
}

function rejeitar(estado, entrada, motivo) {
  return registrar(estado, { ...entrada, resultado: "REJEITADA", motivo });
}

function reduzirCriacao(estado, payload) {
  const titulo = (payload.titulo ?? "").trim();
  const base = {
    acao: CRIAR_CHAMADO,
    dataHora: payload.dataHora,
    chamadoId: null,
    titulo,
    de: null,
    para: "ABERTO",
  };

  if (!titulo) {
    return rejeitar(estado, base, "O título do chamado é obrigatório.");
  }
  if (!PRIORIDADES.includes(payload.prioridade)) {
    return rejeitar(estado, base, `Prioridade inválida: ${payload.prioridade}.`);
  }

  const novo = {
    id: estado.proximoId,
    titulo,
    descricao: (payload.descricao ?? "").trim(),
    prioridade: payload.prioridade,
    estagio: "ABERTO",
    solucao: "",
    criadoEm: payload.dataHora,
  };

  return registrar(
    { ...estado, proximoId: estado.proximoId + 1, chamados: [...estado.chamados, novo] },
    { ...base, chamadoId: novo.id, resultado: "ACEITA", motivo: "Chamado aberto." }
  );
}

function reduzirMovimentacao(estado, payload) {
  const { id, destino, dataHora } = payload;
  const chamado = estado.chamados.find((c) => c.id === id);
  const base = {
    acao: MOVER_CHAMADO,
    dataHora,
    chamadoId: id,
    titulo: chamado?.titulo ?? "",
    de: chamado?.estagio ?? null,
    para: destino,
  };

  if (!chamado) {
    return rejeitar(estado, base, `Chamado #${id} não existe.`);
  }
  if (!ESTAGIOS.includes(destino)) {
    return rejeitar(estado, base, `Estágio de destino desconhecido: ${destino}.`);
  }
  if (!transicaoPermitida(chamado.estagio, destino)) {
    const validos = TRANSICOES[chamado.estagio];
    const listaValidos = validos.length ? validos.join(", ") : "nenhum (estágio final)";
    return rejeitar(
      estado,
      base,
      `Transição ${chamado.estagio} → ${destino} não permitida. Destinos válidos a partir de ${chamado.estagio}: ${listaValidos}.`
    );
  }

  const solucao = (payload.solucao ?? "").trim();
  if (destino === "CONCLUIDO" && !solucao) {
    return rejeitar(estado, base, "Para concluir, o campo 'solucao' deve estar preenchido.");
  }

  const chamados = estado.chamados.map((c) =>
    c.id === id ? { ...c, estagio: destino, solucao: destino === "CONCLUIDO" ? solucao : c.solucao } : c
  );

  return registrar(
    { ...estado, chamados },
    { ...base, resultado: "ACEITA", motivo: destino === "CONCLUIDO" ? `Solução: ${solucao}` : "" }
  );
}

export function chamadosReducer(estado, acao) {
  switch (acao.type) {
    case CRIAR_CHAMADO:
      return reduzirCriacao(estado, acao.payload);
    case MOVER_CHAMADO:
      return reduzirMovimentacao(estado, acao.payload);
    default:
      throw new Error(`Ação desconhecida no chamadosReducer: ${acao.type}`);
  }
}
