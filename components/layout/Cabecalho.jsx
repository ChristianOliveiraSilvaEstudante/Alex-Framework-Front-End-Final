"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { atividadeDaRota } from "@/lib/atividades";
import BotaoTema from "./BotaoTema";
import MenuAtividades from "./MenuAtividades";

export default function Cabecalho() {
  const pathname = usePathname();
  const atual = atividadeDaRota(pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:bg-[#111a2e]/90">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 lg:hidden">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-xs font-bold text-white dark:bg-blue-600"
          >
            FE
          </span>
          <span className="sr-only">Caderno Next.js — visão geral</span>
        </Link>

        <nav aria-label="Trilha da página" className="min-w-0 flex-1">
          <ol className="flex min-w-0 items-center gap-2 text-sm">
            <li className="hidden sm:block">
              <Link href="/" className="text-slate-500 hover:text-slate-900">
                Painel
              </Link>
            </li>
            {atual && (
              <>
                <li aria-hidden="true" className="hidden text-slate-400 sm:block">
                  /
                </li>
                <li className="truncate font-medium text-slate-900">
                  <span className="text-slate-500">Atividade {atual.numero} · </span>
                  {atual.titulo}
                </li>
              </>
            )}
            {!atual && <li className="font-medium text-slate-900 sm:hidden">Painel</li>}
          </ol>
        </nav>

        <MenuAtividades />
        <BotaoTema />
      </div>
    </header>
  );
}
