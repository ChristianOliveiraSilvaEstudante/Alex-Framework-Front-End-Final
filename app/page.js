import Link from "next/link";
import { atividades, atividadesDoGrupo, grupos } from "@/lib/atividades";

const indicadores = [
  { rotulo: "Atividades", valor: atividades.length, detalhe: "todas no App Router" },
  { rotulo: "Fichas de IA", valor: atividades.length, detalhe: "uma por atividade" },
  { rotulo: "Testes automatizados", valor: 6, detalhe: "Jest + Testing Library" },
  { rotulo: "Stack", valor: "Next 15", detalhe: "React 19 · Tailwind 4" },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm font-medium text-slate-600">IFMS Campus Três Lagoas · TADS · Nota 2</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Painel do Caderno de Atividades</h1>
        <p className="mt-2 max-w-3xl text-slate-600">
          Frameworks Front-End: 10 páginas integradas ao Next.js. Cada atividade tem sua Ficha de Auditoria de IA
          (<code>FICHA-IA.md</code>) no diretório correspondente.
        </p>
      </section>

      <section aria-labelledby="titulo-indicadores">
        <h2 id="titulo-indicadores" className="sr-only">
          Indicadores
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {indicadores.map((item) => (
            <div key={item.rotulo} className="cartao">
              <dt className="text-sm font-medium text-slate-500">{item.rotulo}</dt>
              <dd className="mt-1 text-3xl font-bold text-slate-900">{item.valor}</dd>
              <dd className="text-xs text-slate-500">{item.detalhe}</dd>
            </div>
          ))}
        </dl>
      </section>

      {grupos.map((grupo) => (
        <section key={grupo.id} aria-labelledby={`grupo-${grupo.id}`}>
          <h2 id={`grupo-${grupo.id}`} className="mb-3 text-lg font-semibold text-slate-900">
            {grupo.titulo}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {atividadesDoGrupo(grupo.id).map((a) => (
              <li key={a.numero}>
                <Link
                  href={a.href}
                  className="cartao group flex h-full flex-col gap-2 transition-colors hover:border-blue-400"
                >
                  <span className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-100 text-sm font-bold text-blue-800">
                      {a.numero}
                    </span>
                    <span className="font-semibold text-slate-900">{a.titulo}</span>
                  </span>
                  <span className="text-sm text-slate-600">{a.descricao}</span>
                  <code className="mt-auto text-xs text-slate-500">{a.href}</code>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
