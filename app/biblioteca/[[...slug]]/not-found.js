import Link from "next/link";

export default function CategoriaNaoEncontrada() {
  return (
    <div className="cartao space-y-3">
      <h1 className="text-2xl font-bold">Categoria não encontrada</h1>
      <p className="text-slate-600">
        O caminho informado não corresponde a nenhuma categoria do acervo da biblioteca.
      </p>
      <Link href="/biblioteca" prefetch={true} className="btn btn-primario">
        Voltar ao catálogo completo
      </Link>
    </div>
  );
}
