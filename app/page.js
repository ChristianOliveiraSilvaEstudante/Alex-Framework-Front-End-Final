import Link from "next/link";
import { atividades } from "@/lib/atividades";

export default function Home() {
  return (
    <section>
      <h1 className="text-2xl font-bold">Caderno de Atividades Práticas — Frameworks Front-End</h1>
      <p className="mt-2 text-slate-600">
        IFMS Campus Três Lagoas — TADS — Nota 2. Cada atividade tem sua Ficha de Auditoria de IA
        (<code>FICHA-IA.md</code>) no diretório correspondente.
      </p>
      <ol className="mt-6 grid gap-3 sm:grid-cols-2">
        {atividades.map((a) => (
          <li key={a.numero}>
            <Link href={a.href} className="cartao block hover:border-blue-400">
              <span className="text-sm text-slate-500">Atividade {a.numero}</span>
              <span className="block font-semibold">{a.titulo}</span>
              <code className="text-xs text-slate-500">{a.href}</code>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
