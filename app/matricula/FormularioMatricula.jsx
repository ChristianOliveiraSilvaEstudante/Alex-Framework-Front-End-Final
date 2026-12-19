"use client";

import { useEffect, useRef, useState } from "react";
import estilos from "./matricula.module.css";
import {
  CURSOS,
  IDADE_MINIMA,
  TURNOS,
  VALORES_INICIAIS,
  calcularIdade,
  descreverQuantidade,
  formatarCpf,
  formatarData,
  listarErros,
  primeiroCampoInvalido,
  rotuloDaOpcao,
  rotuloDoCampo,
  validarCampo,
  validarFormulario,
} from "./validacao";

const DICAS = {
  nome: "Nome e sobrenome, como no documento de identidade.",
  email: "Exemplo: nome@exemplo.com",
  cpf: "Somente números ou no formato 000.000.000-00.",
  nascimento: `Idade mínima de ${IDADE_MINIMA} anos.`,
  termos: "Seus dados serão usados apenas para fins acadêmicos.",
};

const CAMPOS_DE_ESCOLHA = ["curso", "turno", "termos"];

function idDoCampo(campo) {
  return campo === "turno" ? `campo-turno-${TURNOS[0].valor}` : `campo-${campo}`;
}

function idsDescricao(campo, erro) {
  const ids = [];
  if (DICAS[campo]) ids.push(`dica-${campo}`);
  if (erro) ids.push(`erro-${campo}`);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

export default function FormularioMatricula() {
  const [valores, setValores] = useState(VALORES_INICIAIS);
  const [erros, setErros] = useState({});
  const [tentouEnviar, setTentouEnviar] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState("");
  const [matricula, setMatricula] = useState(null);

  const nomeRef = useRef(null);
  const emailRef = useRef(null);
  const cpfRef = useRef(null);
  const nascimentoRef = useRef(null);
  const cursoRef = useRef(null);
  const turnoRef = useRef(null);
  const termosRef = useRef(null);
  const tituloSucessoRef = useRef(null);
  const focoPendente = useRef(null);

  const refs = {
    nome: nomeRef,
    email: emailRef,
    cpf: cpfRef,
    nascimento: nascimentoRef,
    curso: cursoRef,
    turno: turnoRef,
    termos: termosRef,
  };

  // O foco é movido depois da renderização para que o campo já tenha aria-invalid e a mensagem.
  useEffect(() => {
    if (focoPendente.current) {
      focoPendente.current.current?.focus();
      focoPendente.current = null;
    }
  });

  const listaErros = listarErros(erros);

  function revalidar(campo, novosValores) {
    if (!tentouEnviar) return;
    const mensagem = validarCampo(campo, novosValores, new Date());
    const novosErros = { ...erros };
    if (mensagem) novosErros[campo] = mensagem;
    else delete novosErros[campo];

    const antes = Object.keys(erros).length;
    const depois = Object.keys(novosErros).length;
    setErros(novosErros);
    if (antes !== depois) {
      setStatus(
        depois === 0
          ? "Todos os campos foram corrigidos. A matrícula já pode ser enviada."
          : `Ainda há ${descreverQuantidade(depois)}.`,
      );
    }
  }

  function alterar(campo, valor) {
    const novosValores = { ...valores, [campo]: valor };
    setValores(novosValores);
    if (CAMPOS_DE_ESCOLHA.includes(campo)) revalidar(campo, novosValores);
  }

  function focarCampo(campo) {
    refs[campo].current?.focus();
  }

  function enviar(evento) {
    evento.preventDefault();
    if (enviando) return;

    setTentouEnviar(true);
    const novosErros = validarFormulario(valores, new Date());
    setErros(novosErros);

    const primeiro = primeiroCampoInvalido(novosErros);
    if (primeiro) {
      const quantidade = Object.keys(novosErros).length;
      setStatus(
        `Matrícula não enviada: ${descreverQuantidade(quantidade)}. ` +
          `O foco foi movido para o campo ${rotuloDoCampo(primeiro)}.`,
      );
      focoPendente.current = refs[primeiro];
      return;
    }

    setEnviando(true);
    setStatus("Validando e enviando a matrícula…");
    setTimeout(() => {
      focoPendente.current = tituloSucessoRef;
      setEnviando(false);
      setMatricula({ ...valores });
      setStatus("Matrícula enviada com sucesso.");
    }, 800);
  }

  function novaMatricula() {
    focoPendente.current = nomeRef;
    setValores(VALORES_INICIAIS);
    setErros({});
    setTentouEnviar(false);
    setMatricula(null);
    setStatus("Formulário limpo para uma nova matrícula.");
  }

  return (
    <div className={`${estilos.matricula} space-y-6`}>
      <p role="status" aria-live="polite" aria-atomic="true" className="min-h-6 text-sm text-slate-700">
        {status}
      </p>

      {matricula ? (
        <ResumoMatricula matricula={matricula} tituloRef={tituloSucessoRef} onNova={novaMatricula} />
      ) : (
        <>
          {listaErros.length > 0 && (
            <section
              aria-labelledby="titulo-sumario"
              className="rounded-lg border-2 border-red-700 bg-red-50 p-4 text-red-950"
            >
              <h2 id="titulo-sumario" className="text-lg font-semibold">
                Não foi possível enviar: {descreverQuantidade(listaErros.length)}
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {listaErros.map(({ campo, rotulo, mensagem }) => (
                  <li key={campo}>
                    <a
                      href={`#${idDoCampo(campo)}`}
                      className="underline underline-offset-2 hover:no-underline"
                      onClick={(evento) => {
                        evento.preventDefault();
                        focarCampo(campo);
                      }}
                    >
                      {rotulo}: {mensagem}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <form
            noValidate
            onSubmit={enviar}
            aria-labelledby="titulo-formulario"
            aria-busy={enviando ? "true" : undefined}
            className="cartao space-y-5"
          >
            <h2 id="titulo-formulario" className="text-lg font-semibold">
              Dados da matrícula
            </h2>

            <CampoTexto
              campo="nome"
              rotulo="Nome completo"
              ref={nomeRef}
              valor={valores.nome}
              erro={erros.nome}
              autoComplete="name"
              onAlterar={alterar}
              onSair={revalidar}
              valores={valores}
            />
            <CampoTexto
              campo="email"
              rotulo="E-mail"
              tipo="email"
              ref={emailRef}
              valor={valores.email}
              erro={erros.email}
              autoComplete="email"
              onAlterar={alterar}
              onSair={revalidar}
              valores={valores}
            />
            <CampoTexto
              campo="cpf"
              rotulo="CPF"
              ref={cpfRef}
              valor={valores.cpf}
              erro={erros.cpf}
              autoComplete="off"
              inputMode="numeric"
              maxLength={14}
              onAlterar={alterar}
              onSair={revalidar}
              valores={valores}
            />
            <CampoTexto
              campo="nascimento"
              rotulo="Data de nascimento"
              tipo="date"
              ref={nascimentoRef}
              valor={valores.nascimento}
              erro={erros.nascimento}
              autoComplete="bday"
              onAlterar={alterar}
              onSair={revalidar}
              valores={valores}
            />

            <div className="space-y-1">
              <label htmlFor="campo-curso" className="block font-medium">
                Curso <MarcaObrigatorio />
              </label>
              <select
                id="campo-curso"
                ref={cursoRef}
                className="campo"
                value={valores.curso}
                onChange={(evento) => alterar("curso", evento.target.value)}
                aria-required="true"
                aria-invalid={erros.curso ? "true" : undefined}
                aria-describedby={idsDescricao("curso", erros.curso)}
              >
                <option value="">Selecione um curso</option>
                {CURSOS.map((curso) => (
                  <option key={curso.valor} value={curso.valor}>
                    {curso.rotulo}
                  </option>
                ))}
              </select>
              <MensagemErro id="erro-curso" mensagem={erros.curso} />
            </div>

            <fieldset
              role="radiogroup"
              aria-labelledby="legenda-turno"
              aria-required="true"
              aria-invalid={erros.turno ? "true" : undefined}
              aria-describedby={idsDescricao("turno", erros.turno)}
              className={`space-y-2 rounded-md border p-3 ${
                erros.turno ? "border-red-700 bg-red-50" : "border-slate-300"
              }`}
            >
              <legend id="legenda-turno" className="px-1 font-medium">
                Turno <MarcaObrigatorio />
              </legend>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {TURNOS.map((turno, indice) => (
                  <div key={turno.valor} className="flex items-center gap-2">
                    <input
                      id={`campo-turno-${turno.valor}`}
                      ref={indice === 0 ? turnoRef : undefined}
                      type="radio"
                      name="turno"
                      value={turno.valor}
                      checked={valores.turno === turno.valor}
                      onChange={() => alterar("turno", turno.valor)}
                      aria-describedby={idsDescricao("turno", erros.turno)}
                      className="h-5 w-5 accent-blue-700"
                    />
                    <label htmlFor={`campo-turno-${turno.valor}`}>{turno.rotulo}</label>
                  </div>
                ))}
              </div>
              <MensagemErro id="erro-turno" mensagem={erros.turno} />
            </fieldset>

            <div className="space-y-1">
              <div className="flex items-start gap-2">
                <input
                  id="campo-termos"
                  ref={termosRef}
                  type="checkbox"
                  checked={valores.termos}
                  onChange={(evento) => alterar("termos", evento.target.checked)}
                  aria-required="true"
                  aria-invalid={erros.termos ? "true" : undefined}
                  aria-describedby={idsDescricao("termos", erros.termos)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-blue-700"
                />
                <label htmlFor="campo-termos">
                  Li e aceito os termos de matrícula e a política de privacidade do IFMS{" "}
                  <MarcaObrigatorio />
                </label>
              </div>
              <p id="dica-termos" className="text-sm text-slate-600">
                {DICAS.termos}
              </p>
              <MensagemErro id="erro-termos" mensagem={erros.termos} />
            </div>

            <button
              type="submit"
              className="btn btn-primario px-4 py-2 text-base"
              aria-disabled={enviando ? "true" : undefined}
            >
              {enviando ? "Enviando…" : "Enviar matrícula"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

function CampoTexto({
  campo,
  rotulo,
  tipo = "text",
  ref,
  valor,
  erro,
  valores,
  onAlterar,
  onSair,
  ...atributos
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={`campo-${campo}`} className="block font-medium">
        {rotulo} <MarcaObrigatorio />
      </label>
      <input
        id={`campo-${campo}`}
        ref={ref}
        type={tipo}
        name={campo}
        className="campo"
        value={valor}
        onChange={(evento) => onAlterar(campo, evento.target.value)}
        onBlur={() => onSair(campo, valores)}
        aria-required="true"
        aria-invalid={erro ? "true" : undefined}
        aria-describedby={idsDescricao(campo, erro)}
        {...atributos}
      />
      {DICAS[campo] && (
        <p id={`dica-${campo}`} className="text-sm text-slate-600">
          {DICAS[campo]}
        </p>
      )}
      <MensagemErro id={`erro-${campo}`} mensagem={erro} />
    </div>
  );
}

function MarcaObrigatorio() {
  return <span className="text-sm font-normal text-slate-700">(obrigatório)</span>;
}

function MensagemErro({ id, mensagem }) {
  if (!mensagem) return null;
  return (
    <p id={id} className="text-sm font-medium text-red-800">
      <strong>Erro:</strong> {mensagem}
    </p>
  );
}

function ResumoMatricula({ matricula, tituloRef, onNova }) {
  const idade = calcularIdade(matricula.nascimento);
  const itens = [
    ["Nome completo", matricula.nome.trim()],
    ["E-mail", matricula.email.trim()],
    ["CPF", formatarCpf(matricula.cpf)],
    ["Data de nascimento", `${formatarData(matricula.nascimento)} (${idade} anos)`],
    ["Curso", rotuloDaOpcao(CURSOS, matricula.curso)],
    ["Turno", rotuloDaOpcao(TURNOS, matricula.turno)],
    ["Termos", "Aceitos"],
  ];

  return (
    <section
      aria-labelledby="titulo-sucesso"
      className="rounded-lg border-2 border-green-700 bg-green-50 p-4 text-green-950"
    >
      <h2 id="titulo-sucesso" ref={tituloRef} tabIndex={-1} className="text-lg font-semibold">
        Matrícula enviada com sucesso
      </h2>
      <p className="mt-1">Confira o resumo dos dados enviados:</p>
      <dl className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-[max-content_1fr]">
        {itens.map(([termo, descricao]) => (
          <div key={termo} className="contents">
            <dt className="font-medium">{termo}</dt>
            <dd>{descricao}</dd>
          </div>
        ))}
      </dl>
      <button type="button" className="btn mt-4" onClick={onNova}>
        Fazer nova matrícula
      </button>
    </section>
  );
}
