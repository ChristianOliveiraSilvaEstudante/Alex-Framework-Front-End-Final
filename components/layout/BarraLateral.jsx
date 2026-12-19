"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { atividadeDaRota, atividadesDoGrupo, grupos } from "@/lib/atividades";

export default function BarraLateral() {
  const pathname = usePathname();
  const atual = atividadeDaRota(pathname);

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
      <Link href="/" className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-700 text-sm font-bold text-white dark:bg-blue-600"
        >
          FE
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold text-slate-900">Caderno Next.js</span>
          <span className="block text-xs text-slate-500">Frameworks Front-End</span>
        </span>
      </Link>

      <nav aria-label="Navegação lateral" className="flex-1 overflow-y-auto px-3 py-4">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className={`mb-4 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
            pathname === "/" ? "bg-blue-100 text-blue-800" : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          Visão geral
        </Link>

        {grupos.map((grupo) => (
          <div key={grupo.id} className="mb-4">
            <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{grupo.titulo}</p>
            <ul>
              {atividadesDoGrupo(grupo.id).map((a) => {
                const ativa = atual?.numero === a.numero;
                return (
                  <li key={a.numero}>
                    <Link
                      href={a.href}
                      aria-current={ativa ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-lg px-3 py-1.5 text-sm ${
                        ativa ? "bg-blue-100 font-medium text-blue-800" : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-bold ${
                          ativa ? "bg-blue-700 text-white dark:bg-blue-600" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {a.numero}
                      </span>
                      {a.titulo}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <p className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">IFMS Três Lagoas · TADS · Nota 2</p>
    </aside>
  );
}
