"use client";

import { useId, useState } from "react";

export const CRITERIOS = [
  { chave: "dominio", nome: "Domínio do Conteúdo", peso: 4 },
  { chave: "clareza", nome: "Clareza da Apresentação", peso: 3 },
  { chave: "qualidade", nome: "Qualidade do Artefato", peso: 3 },
];

export const NOTA_MINIMA = 0;
export const NOTA_MAXIMA = 10;
export const MEDIA_APROVACAO = 6;

const notasIniciais = Object.fromEntries(CRITERIOS.map((c) => [c.chave, "0"]));

export function validarNota(valor) {
  if (valor.trim() === "") {
    return `Informe uma nota de ${NOTA_MINIMA} a ${NOTA_MAXIMA}.`;
  }
  const numero = Number(valor);
  if (Number.isNaN(numero) || numero < NOTA_MINIMA || numero > NOTA_MAXIMA) {
    return `A nota deve estar entre ${NOTA_MINIMA} e ${NOTA_MAXIMA}.`;
  }
  return null;
}

export function calcularMediaPonderada(notas) {
  const somaPesos = CRITERIOS.reduce((soma, c) => soma + c.peso, 0);
  const somaPonderada = CRITERIOS.reduce(
    (soma, c) => soma + Number(notas[c.chave]) * c.peso,
    0,
  );
  return Math.round((somaPonderada / somaPesos) * 100) / 100;
}

const formatador = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export default function AvaliacaoRubrica() {
  const prefixo = useId();
  const [notas, setNotas] = useState(notasIniciais);

  const erros = Object.fromEntries(
    CRITERIOS.map((c) => [c.chave, validarNota(notas[c.chave])]),
  );
  const possuiErro = Object.values(erros).some(Boolean);
  const media = possuiErro ? null : calcularMediaPonderada(notas);
  const aprovado = media !== null && media >= MEDIA_APROVACAO;

  function atualizarNota(chave, valor) {
    setNotas((anteriores) => ({ ...anteriores, [chave]: valor }));
  }

  return (
    <section aria-labelledby={`${prefixo}-titulo`} className="cartao max-w-xl space-y-6">
      <h2 id={`${prefixo}-titulo`} className="text-lg font-semibold">
        Rubrica de avaliação
      </h2>

      <form noValidate onSubmit={(e) => e.preventDefault()} className="space-y-4">
        {CRITERIOS.map((criterio) => {
          const idCampo = `${prefixo}-${criterio.chave}`;
          const idErro = `${idCampo}-erro`;
          const erro = erros[criterio.chave];
          return (
            <div key={criterio.chave} className="space-y-1">
              <label htmlFor={idCampo} className="block text-sm font-medium">
                {criterio.nome} (peso {criterio.peso})
              </label>
              <input
                id={idCampo}
                type="number"
                inputMode="decimal"
                min={NOTA_MINIMA}
                max={NOTA_MAXIMA}
                step="0.1"
                value={notas[criterio.chave]}
                onChange={(e) => atualizarNota(criterio.chave, e.target.value)}
                aria-invalid={erro ? "true" : "false"}
                aria-describedby={erro ? idErro : undefined}
                className="campo"
              />
              {erro && (
                <p id={idErro} role="alert" className="text-sm text-red-700">
                  {criterio.nome}: {erro}
                </p>
              )}
            </div>
          );
        })}
      </form>

      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        aria-labelledby={`${prefixo}-resultado`}
        className="rounded-md border border-slate-200 bg-slate-50 p-4"
      >
        <h3 id={`${prefixo}-resultado`} className="text-base font-semibold">
          Resultado
        </h3>
        {media === null ? (
          <p className="mt-2 text-sm text-slate-700">
            Média ponderada: — (corrija as notas inválidas para calcular a média)
          </p>
        ) : (
          <>
            <p className="mt-2 text-2xl font-bold">
              Média ponderada: {formatador.format(media)}
            </p>
            <p
              className={`mt-1 font-semibold ${aprovado ? "text-green-700" : "text-red-700"}`}
            >
              Situação: {aprovado ? "Aprovado" : "Reprovado"}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
