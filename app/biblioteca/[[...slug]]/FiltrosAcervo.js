"use client";

import { useOptimistic, useRef, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ORDENACAO_PADRAO,
  ORDENACOES,
  SITUACOES,
  normalizarFiltros,
  temFiltrosAtivos,
} from "@/lib/acervo";

const FILTROS_LIMPOS = { ano: null, disponivel: null, ordenacao: ORDENACAO_PADRAO };

export default function FiltrosAcervo({ anos }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pendente, iniciarTransicao] = useTransition();
  const campoAnoRef = useRef(null);

  const filtrosDaUrl = normalizarFiltros({
    ano: searchParams.get("ano") ?? undefined,
    disponivel: searchParams.get("disponivel") ?? undefined,
    ordenacao: searchParams.get("ordenacao") ?? undefined,
  });
  const [filtros, aplicarOtimista] = useOptimistic(filtrosDaUrl, (atuais, alteracao) => ({
    ...atuais,
    ...alteracao,
  }));

  function atualizarUrl(alteracao) {
    const novos = { ...filtros, ...alteracao };
    const parametros = new URLSearchParams(searchParams.toString());

    if (novos.ano !== null) parametros.set("ano", String(novos.ano));
    else parametros.delete("ano");

    if (novos.disponivel !== null) parametros.set("disponivel", novos.disponivel);
    else parametros.delete("disponivel");

    if (novos.ordenacao !== ORDENACAO_PADRAO) parametros.set("ordenacao", novos.ordenacao);
    else parametros.delete("ordenacao");

    const consulta = parametros.toString();
    iniciarTransicao(() => {
      aplicarOtimista(alteracao);
      router.replace(consulta ? `${pathname}?${consulta}` : pathname, { scroll: false });
    });
  }

  function limparFiltros() {
    atualizarUrl(FILTROS_LIMPOS);
    campoAnoRef.current?.focus();
  }

  const anoForaDoRamo = filtros.ano !== null && !anos.includes(filtros.ano);

  return (
    <form
      aria-labelledby="titulo-filtros"
      className="cartao space-y-3"
      onSubmit={(evento) => evento.preventDefault()}
    >
      <h2 id="titulo-filtros" className="text-lg font-semibold">
        Filtros
      </h2>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="space-y-1">
          <label htmlFor="filtro-ano" className="block text-sm font-medium">
            Ano de publicação
          </label>
          <select
            id="filtro-ano"
            ref={campoAnoRef}
            className="campo"
            value={filtros.ano ?? ""}
            onChange={(evento) =>
              atualizarUrl({ ano: evento.target.value ? Number(evento.target.value) : null })
            }
          >
            <option value="">Todos os anos</option>
            {anoForaDoRamo && (
              <option value={filtros.ano}>{filtros.ano} (sem obras neste ramo)</option>
            )}
            {anos.map((ano) => (
              <option key={ano} value={ano}>
                {ano}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="filtro-disponivel" className="block text-sm font-medium">
            Disponibilidade
          </label>
          <select
            id="filtro-disponivel"
            className="campo"
            value={filtros.disponivel ?? ""}
            onChange={(evento) => atualizarUrl({ disponivel: evento.target.value || null })}
          >
            <option value="">Todas as obras</option>
            {SITUACOES.map((situacao) => (
              <option key={situacao.valor} value={situacao.valor}>
                {situacao.rotulo}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="filtro-ordenacao" className="block text-sm font-medium">
            Ordenação
          </label>
          <select
            id="filtro-ordenacao"
            className="campo"
            value={filtros.ordenacao}
            onChange={(evento) => atualizarUrl({ ordenacao: evento.target.value })}
          >
            {ORDENACOES.map((ordenacao) => (
              <option key={ordenacao.valor} value={ordenacao.valor}>
                {ordenacao.rotulo}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="btn"
          onClick={limparFiltros}
          disabled={!temFiltrosAtivos(filtros)}
        >
          Limpar filtros
        </button>
        <p role="status" className="text-sm text-slate-600">
          {pendente ? "Atualizando resultados…" : ""}
        </p>
      </div>
    </form>
  );
}
