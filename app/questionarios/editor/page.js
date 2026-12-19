"use client";

import { useState } from "react";
import {
  MINIMO_OPCOES,
  ROTULOS_TIPO,
  TIPOS,
  VALORES_ESCALA,
  adicionar,
  adicionarOpcao,
  atualizarCampo,
  criarPergunta,
  duplicar,
  editarOpcao,
  mover,
  remover,
  removerOpcao,
} from "@/lib/perguntas";

const perguntasIniciais = [
  {
    id: "pergunta-inicial-1",
    enunciado: "Qual é o seu nome?",
    tipo: TIPOS.TEXTO,
    obrigatoria: true,
    opcoes: [
      { id: "opcao-inicial-1a", texto: "Opção 1" },
      { id: "opcao-inicial-1b", texto: "Opção 2" },
    ],
  },
  {
    id: "pergunta-inicial-2",
    enunciado: "Qual turno você prefere?",
    tipo: TIPOS.MULTIPLA_ESCOLHA,
    obrigatoria: false,
    opcoes: [
      { id: "opcao-inicial-2a", texto: "Matutino" },
      { id: "opcao-inicial-2b", texto: "Vespertino" },
      { id: "opcao-inicial-2c", texto: "Noturno" },
    ],
  },
  {
    id: "pergunta-inicial-3",
    enunciado: "Como você avalia a disciplina?",
    tipo: TIPOS.ESCALA,
    obrigatoria: true,
    opcoes: [
      { id: "opcao-inicial-3a", texto: "Opção 1" },
      { id: "opcao-inicial-3b", texto: "Opção 2" },
    ],
  },
];

export default function EditorQuestionariosPage() {
  const [perguntas, setPerguntas] = useState(perguntasIniciais);
  const [aviso, setAviso] = useState("");

  function aplicar(novaLista, mensagem) {
    setPerguntas(novaLista);
    setAviso(mensagem);
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Editor de Questionários</h1>
        <p className="text-slate-600">
          Edite as perguntas à esquerda e acompanhe, à direita, como o questionário aparecerá
          para quem for respondê-lo.
        </p>
      </header>

      <p role="status" aria-live="polite" className="sr-only">
        {aviso}
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="titulo-edicao" className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 id="titulo-edicao" className="text-lg font-semibold">
              Painel de edição
            </h2>
            <button
              type="button"
              className="btn btn-primario"
              onClick={() =>
                aplicar(
                  adicionar(perguntas, criarPergunta()),
                  `Pergunta ${perguntas.length + 1} adicionada.`,
                )
              }
            >
              Adicionar pergunta
            </button>
          </div>

          {perguntas.length === 0 && (
            <p className="cartao text-slate-600">
              Nenhuma pergunta. Use “Adicionar pergunta” para começar.
            </p>
          )}

          <ol className="space-y-4">
            {perguntas.map((pergunta, indice) => (
              <li key={pergunta.id}>
                <EditorPergunta
                  pergunta={pergunta}
                  numero={indice + 1}
                  primeira={indice === 0}
                  ultima={indice === perguntas.length - 1}
                  onCampo={(campo, valor) =>
                    setPerguntas(atualizarCampo(perguntas, pergunta.id, campo, valor))
                  }
                  onSubir={() =>
                    aplicar(
                      mover(perguntas, pergunta.id, -1),
                      `Pergunta ${indice + 1} movida para a posição ${indice}.`,
                    )
                  }
                  onDescer={() =>
                    aplicar(
                      mover(perguntas, pergunta.id, 1),
                      `Pergunta ${indice + 1} movida para a posição ${indice + 2}.`,
                    )
                  }
                  onDuplicar={() =>
                    aplicar(
                      duplicar(perguntas, pergunta.id),
                      `Pergunta ${indice + 1} duplicada.`,
                    )
                  }
                  onRemover={() =>
                    aplicar(remover(perguntas, pergunta.id), `Pergunta ${indice + 1} removida.`)
                  }
                  onAdicionarOpcao={() =>
                    aplicar(
                      adicionarOpcao(perguntas, pergunta.id),
                      `Opção adicionada à pergunta ${indice + 1}.`,
                    )
                  }
                  onEditarOpcao={(idOpcao, texto) =>
                    setPerguntas(editarOpcao(perguntas, pergunta.id, idOpcao, texto))
                  }
                  onRemoverOpcao={(idOpcao) =>
                    aplicar(
                      removerOpcao(perguntas, pergunta.id, idOpcao),
                      `Opção removida da pergunta ${indice + 1}.`,
                    )
                  }
                />
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="titulo-previa" className="space-y-4 lg:sticky lg:top-4 lg:self-start">
          <h2 id="titulo-previa" className="text-lg font-semibold">
            Pré-visualização ao vivo
          </h2>
          <PreVisualizacao perguntas={perguntas} />
        </section>
      </div>
    </div>
  );
}

function EditorPergunta({
  pergunta,
  numero,
  primeira,
  ultima,
  onCampo,
  onSubir,
  onDescer,
  onDuplicar,
  onRemover,
  onAdicionarOpcao,
  onEditarOpcao,
  onRemoverOpcao,
}) {
  const prefixo = `editor-${pergunta.id}`;

  return (
    <fieldset className="cartao space-y-3">
      <legend className="px-1 font-semibold">Pergunta {numero}</legend>

      <div className="space-y-1">
        <label htmlFor={`${prefixo}-enunciado`} className="block text-sm font-medium">
          Enunciado
        </label>
        <input
          id={`${prefixo}-enunciado`}
          type="text"
          className="campo"
          value={pergunta.enunciado}
          placeholder="Digite a pergunta"
          onChange={(e) => onCampo("enunciado", e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <div className="min-w-48 flex-1 space-y-1">
          <label htmlFor={`${prefixo}-tipo`} className="block text-sm font-medium">
            Tipo de resposta
          </label>
          <select
            id={`${prefixo}-tipo`}
            className="campo"
            value={pergunta.tipo}
            onChange={(e) => onCampo("tipo", e.target.value)}
          >
            {Object.values(TIPOS).map((tipo) => (
              <option key={tipo} value={tipo}>
                {ROTULOS_TIPO[tipo]}
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-center gap-2 py-1.5 text-sm">
          <input
            type="checkbox"
            checked={pergunta.obrigatoria}
            onChange={(e) => onCampo("obrigatoria", e.target.checked)}
          />
          Resposta obrigatória
        </label>
      </div>

      {pergunta.tipo === TIPOS.MULTIPLA_ESCOLHA && (
        <fieldset className="space-y-2 rounded-md border border-slate-200 p-3">
          <legend className="px-1 text-sm font-medium">Opções de resposta</legend>
          <ul className="space-y-2">
            {pergunta.opcoes.map((opcao, indiceOpcao) => (
              <li key={opcao.id} className="flex gap-2">
                <input
                  type="text"
                  className="campo"
                  aria-label={`Texto da opção ${indiceOpcao + 1} da pergunta ${numero}`}
                  value={opcao.texto}
                  onChange={(e) => onEditarOpcao(opcao.id, e.target.value)}
                />
                <button
                  type="button"
                  className="btn"
                  aria-label={`Remover opção ${indiceOpcao + 1} da pergunta ${numero}`}
                  disabled={pergunta.opcoes.length <= MINIMO_OPCOES}
                  onClick={() => onRemoverOpcao(opcao.id)}
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn"
            aria-label={`Adicionar opção à pergunta ${numero}`}
            onClick={onAdicionarOpcao}
          >
            Adicionar opção
          </button>
        </fieldset>
      )}

      <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
        <button
          type="button"
          className="btn"
          aria-label={`Subir pergunta ${numero}`}
          disabled={primeira}
          onClick={onSubir}
        >
          ↑ Subir
        </button>
        <button
          type="button"
          className="btn"
          aria-label={`Descer pergunta ${numero}`}
          disabled={ultima}
          onClick={onDescer}
        >
          ↓ Descer
        </button>
        <button
          type="button"
          className="btn"
          aria-label={`Duplicar pergunta ${numero}`}
          onClick={onDuplicar}
        >
          Duplicar
        </button>
        <button
          type="button"
          className="btn text-red-700"
          aria-label={`Remover pergunta ${numero}`}
          onClick={onRemover}
        >
          Remover
        </button>
      </div>
    </fieldset>
  );
}

function PreVisualizacao({ perguntas }) {
  const [enviado, setEnviado] = useState(false);

  if (perguntas.length === 0) {
    return <p className="cartao text-slate-600">O questionário ainda não tem perguntas.</p>;
  }

  return (
    <form
      className="cartao space-y-5"
      aria-label="Pré-visualização do questionário"
      onSubmit={(e) => {
        e.preventDefault();
        setEnviado(true);
      }}
      onChange={() => setEnviado(false)}
    >
      {perguntas.map((pergunta, indice) => (
        <CampoResposta key={pergunta.id} pergunta={pergunta} numero={indice + 1} />
      ))}

      <div className="space-y-2">
        <button type="submit" className="btn btn-primario">
          Enviar respostas
        </button>
        <p role="status" className="text-sm text-green-700">
          {enviado && "Tudo certo! (Pré-visualização: nenhuma resposta foi enviada.)"}
        </p>
      </div>
    </form>
  );
}

function TituloPergunta({ pergunta, numero }) {
  return (
    <>
      {numero}.{" "}
      {pergunta.enunciado || <span className="italic text-slate-500">Pergunta sem enunciado</span>}
      {pergunta.obrigatoria && (
        <>
          <span aria-hidden="true" className="text-red-700">
            {" "}
            *
          </span>
          <span className="sr-only"> (obrigatória)</span>
        </>
      )}
    </>
  );
}

function CampoResposta({ pergunta, numero }) {
  const prefixo = `previa-${pergunta.id}`;

  return (
    <div>
      {pergunta.tipo === TIPOS.TEXTO && (
        <div className="space-y-1">
          <label htmlFor={`${prefixo}-texto`} className="block font-medium">
            <TituloPergunta pergunta={pergunta} numero={numero} />
          </label>
          <input
            id={`${prefixo}-texto`}
            name={prefixo}
            type="text"
            className="campo"
            required={pergunta.obrigatoria}
          />
        </div>
      )}

      {pergunta.tipo === TIPOS.MULTIPLA_ESCOLHA && (
        <fieldset className="space-y-1">
          <legend className="font-medium">
            <TituloPergunta pergunta={pergunta} numero={numero} />
          </legend>
          {pergunta.opcoes.map((opcao, indiceOpcao) => (
            <div key={opcao.id} className="flex items-center gap-2">
              <input
                id={`${prefixo}-${opcao.id}`}
                type="radio"
                name={prefixo}
                value={opcao.id}
                required={pergunta.obrigatoria}
              />
              <label htmlFor={`${prefixo}-${opcao.id}`}>
                {opcao.texto || `Opção ${indiceOpcao + 1}`}
              </label>
            </div>
          ))}
        </fieldset>
      )}

      {pergunta.tipo === TIPOS.ESCALA && (
        <fieldset className="space-y-2">
          <legend className="font-medium">
            <TituloPergunta pergunta={pergunta} numero={numero} />
          </legend>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500" aria-hidden="true">
              Pouco
            </span>
            {VALORES_ESCALA.map((valor) => (
              <label key={valor} className="flex flex-col items-center gap-1 text-sm">
                <input type="radio" name={prefixo} value={valor} required={pergunta.obrigatoria} />
                {valor}
              </label>
            ))}
            <span className="text-xs text-slate-500" aria-hidden="true">
              Muito
            </span>
          </div>
        </fieldset>
      )}
    </div>
  );
}
