import { LIMITE_PADRAO, paginarNoticias } from "@/lib/noticias";
import CartaoNoticia from "./CartaoNoticia";
import FeedInfinito from "./FeedInfinito";

export const metadata = {
  title: "Feed de Notícias — Atividade 6",
};

export default function PaginaNoticias() {
  const primeiraPagina = paginarNoticias(1, LIMITE_PADRAO);

  return (
    <section aria-labelledby="titulo-noticias" className="mx-auto max-w-3xl">
      <h1 id="titulo-noticias" className="text-2xl font-bold">
        Feed de Notícias
      </h1>
      <p className="mt-2 mb-6 text-slate-600">
        A primeira página é renderizada no servidor; as seguintes são buscadas em{" "}
        <code>/api/noticias</code> conforme você rola até o fim do feed.
      </p>

      <FeedInfinito
        quantidadeInicial={primeiraPagina.noticias.length}
        limite={primeiraPagina.limit}
        total={primeiraPagina.total}
        temMaisInicial={primeiraPagina.hasMore}
      >
        {primeiraPagina.noticias.map((noticia) => (
          <li key={noticia.id}>
            <CartaoNoticia noticia={noticia} />
          </li>
        ))}
      </FeedInfinito>
    </section>
  );
}
