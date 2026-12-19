"use client";

import { useCallback } from "react";
import CartaoNoticia from "./CartaoNoticia";
import useInfiniteScroll from "./useInfiniteScroll";

export default function FeedInfinito({ children, quantidadeInicial, limite, total, temMaisInicial }) {
  const carregarPagina = useCallback(
    async (pagina, signal) => {
      let resposta;
      try {
        resposta = await fetch(`/api/noticias?page=${pagina}&limit=${limite}`, {
          signal,
          cache: "no-store",
        });
      } catch (falha) {
        if (falha.name === "AbortError") throw falha;
        throw new Error("Verifique sua conexão de rede.");
      }
      if (!resposta.ok) {
        throw new Error(`Não foi possível carregar a página ${pagina} (HTTP ${resposta.status}).`);
      }
      const dados = await resposta.json();
      return { itens: dados.noticias, temMais: dados.hasMore };
    },
    [limite],
  );

  const { itens, temMais, carregando, erro, sentinelaRef, tentarNovamente } = useInfiniteScroll({
    carregarPagina,
    proximaPaginaInicial: 2,
    temMaisInicial,
  });

  const exibidas = quantidadeInicial + itens.length;

  return (
    <>
      <ol className="space-y-4" aria-label="Lista de notícias" aria-busy={carregando}>
        {children}
        {itens.map((noticia) => (
          <li key={noticia.id}>
            <CartaoNoticia noticia={noticia} />
          </li>
        ))}
      </ol>

      {temMais && <div ref={sentinelaRef} aria-hidden="true" className="h-px" />}

      <div role="status" aria-live="polite" className="mt-6 flex min-h-6 items-center justify-center gap-2 text-sm text-slate-600">
        {carregando && (
          <>
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-700 motion-reduce:animate-none"
            />
            <span>Carregando mais notícias…</span>
          </>
        )}
        {!carregando && !temMais && (
          <span>Você chegou ao fim do feed: todas as {total} notícias foram exibidas.</span>
        )}
        {!carregando && temMais && !erro && (
          <span className="sr-only">
            {exibidas} de {total} notícias exibidas. Role para carregar mais.
          </span>
        )}
      </div>

      {erro && (
        <div role="alert" className="cartao mt-4 border-red-300 bg-red-50 text-center">
          <p className="text-red-800">Falha ao buscar novas notícias. {erro}</p>
          <button type="button" className="btn btn-primario mt-3" onClick={tentarNovamente}>
            Tentar novamente
          </button>
        </div>
      )}
    </>
  );
}
