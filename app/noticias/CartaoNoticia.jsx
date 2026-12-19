import { formatarDataPublicacao } from "@/lib/noticias";

export default function CartaoNoticia({ noticia }) {
  return (
    <article className="cartao" aria-labelledby={`noticia-${noticia.id}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">{noticia.categoria}</p>
      <h2 id={`noticia-${noticia.id}`} className="mt-1 text-lg font-semibold text-slate-900">
        {noticia.titulo}
      </h2>
      <p className="mt-2 text-slate-700">{noticia.resumo}</p>
      <p className="mt-3 text-sm text-slate-500">
        Por {noticia.autor} ·{" "}
        <time dateTime={noticia.publicadaEm}>{formatarDataPublicacao(noticia.publicadaEm)}</time>
      </p>
    </article>
  );
}
