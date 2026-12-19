export const TIPOS = {
  TEXTO: "texto",
  MULTIPLA_ESCOLHA: "multipla-escolha",
  ESCALA: "escala",
};

export const ROTULOS_TIPO = {
  [TIPOS.TEXTO]: "Texto livre",
  [TIPOS.MULTIPLA_ESCOLHA]: "Múltipla escolha",
  [TIPOS.ESCALA]: "Escala de 1 a 5",
};

export const VALORES_ESCALA = [1, 2, 3, 4, 5];

export const MINIMO_OPCOES = 2;

export function gerarId(prefixo) {
  return `${prefixo}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function criarOpcao(texto = "") {
  return { id: gerarId("opcao"), texto };
}

export function criarPergunta(dados = {}) {
  return {
    id: gerarId("pergunta"),
    enunciado: "",
    tipo: TIPOS.TEXTO,
    obrigatoria: false,
    opcoes: [criarOpcao("Opção 1"), criarOpcao("Opção 2")],
    ...dados,
  };
}

export function adicionar(lista, pergunta = criarPergunta()) {
  return [...lista, pergunta];
}

export function remover(lista, id) {
  return lista.filter((pergunta) => pergunta.id !== id);
}

export function copiarPergunta(pergunta) {
  return {
    ...pergunta,
    id: gerarId("pergunta"),
    enunciado: pergunta.enunciado ? `${pergunta.enunciado} (cópia)` : "",
    opcoes: pergunta.opcoes.map((opcao) => ({ ...opcao, id: gerarId("opcao") })),
  };
}

export function duplicar(lista, id) {
  const indice = lista.findIndex((pergunta) => pergunta.id === id);
  if (indice === -1) return lista;
  return [
    ...lista.slice(0, indice + 1),
    copiarPergunta(lista[indice]),
    ...lista.slice(indice + 1),
  ];
}

export function mover(lista, id, direcao) {
  const origem = lista.findIndex((pergunta) => pergunta.id === id);
  const destino = origem + direcao;
  if (origem === -1 || destino < 0 || destino >= lista.length) return lista;
  return lista.map((pergunta, indice) => {
    if (indice === origem) return lista[destino];
    if (indice === destino) return lista[origem];
    return pergunta;
  });
}

export function atualizarCampo(lista, id, campo, valor) {
  return lista.map((pergunta) =>
    pergunta.id === id ? { ...pergunta, [campo]: valor } : pergunta,
  );
}

export function adicionarOpcao(lista, idPergunta) {
  return lista.map((pergunta) =>
    pergunta.id === idPergunta
      ? {
          ...pergunta,
          opcoes: [...pergunta.opcoes, criarOpcao(`Opção ${pergunta.opcoes.length + 1}`)],
        }
      : pergunta,
  );
}

export function removerOpcao(lista, idPergunta, idOpcao) {
  return lista.map((pergunta) =>
    pergunta.id === idPergunta && pergunta.opcoes.length > MINIMO_OPCOES
      ? { ...pergunta, opcoes: pergunta.opcoes.filter((opcao) => opcao.id !== idOpcao) }
      : pergunta,
  );
}

export function editarOpcao(lista, idPergunta, idOpcao, texto) {
  return lista.map((pergunta) =>
    pergunta.id === idPergunta
      ? {
          ...pergunta,
          opcoes: pergunta.opcoes.map((opcao) =>
            opcao.id === idOpcao ? { ...opcao, texto } : opcao,
          ),
        }
      : pergunta,
  );
}
