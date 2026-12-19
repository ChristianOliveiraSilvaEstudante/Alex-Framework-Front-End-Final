import Link from "next/link";
import { notFound } from "next/navigation";
import { consultarAcervo, resolverCaminho } from "@/lib/acervo";
import TrilhaNavegacao from "./TrilhaNavegacao";
import FiltrosAcervo from "./FiltrosAcervo";
import TabelaAcervo from "./TabelaAcervo";

export async function generateMetadata({ params }) {
  const { slug = [] } = await params;
  const categoria = resolverCaminho(slug);
  if (!categoria) return { title: "Categoria não encontrada — Biblioteca" };
  return {
    title: slug.length ? `${categoria.rotulo} — Biblioteca` : "Catálogo da Biblioteca",
    description: `Acervo da categoria ${categoria.rotulo}, com filtros por ano, disponibilidade e ordenação.`,
  };
}

export default async function BibliotecaPage({ params, searchParams }) {
  const { slug = [] } = await params;
  const filtrosBrutos = await searchParams;

  const consulta = consultarAcervo(slug, filtrosBrutos);
  if (!consulta) notFound();

  const { categoria, subcategorias, itens, totalDoRamo, anos } = consulta;

  return (
    <div className="space-y-6">
      <TrilhaNavegacao trilha={categoria.trilha} />

      <header className="space-y-1">
        <h1 className="text-2xl font-bold">
          {slug.length ? categoria.rotulo : "Catálogo da Biblioteca"}
        </h1>
        <p className="text-slate-600">
          {totalDoRamo} {totalDoRamo === 1 ? "obra" : "obras"} neste ramo do acervo
          {subcategorias.length > 0 && ", incluindo as subcategorias"}.
        </p>
      </header>

      {subcategorias.length > 0 && (
        <section aria-labelledby="titulo-subcategorias" className="cartao">
          <h2 id="titulo-subcategorias" className="mb-3 text-lg font-semibold">
            Subcategorias
          </h2>
          <ul className="flex flex-wrap gap-2">
            {subcategorias.map((sub) => (
              <li key={sub.caminho}>
                <Link href={sub.href} prefetch={true} className="btn">
                  {sub.rotulo}
                  <span className="text-slate-500">({sub.total})</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <FiltrosAcervo anos={anos} />

      <section aria-labelledby="titulo-resultados" className="space-y-3">
        <h2 id="titulo-resultados" className="text-lg font-semibold">
          Obras
        </h2>
        <p role="status" className="text-sm text-slate-600">
          {itens.length === 0
            ? "Nenhuma obra corresponde aos filtros selecionados."
            : `${itens.length} de ${totalDoRamo} ${totalDoRamo === 1 ? "obra exibida" : "obras exibidas"}.`}
        </p>
        {itens.length > 0 && <TabelaAcervo itens={itens} />}
      </section>
    </div>
  );
}
