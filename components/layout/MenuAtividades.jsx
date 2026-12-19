"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { atividadeDaRota, atividadesDoGrupo, grupos } from "@/lib/atividades";

export default function MenuAtividades() {
  const [aberto, setAberto] = useState(false);
  const pathname = usePathname();
  const atual = atividadeDaRota(pathname);
  const raiz = useRef(null);
  const botao = useRef(null);
  const painel = useRef(null);
  const idPainel = useId();

  const [rotaAnterior, setRotaAnterior] = useState(pathname);
  if (rotaAnterior !== pathname) {
    setRotaAnterior(pathname);
    setAberto(false);
  }

  useEffect(() => {
    if (!aberto) return;

    function aoClicarFora(evento) {
      if (!raiz.current?.contains(evento.target)) setAberto(false);
    }
    function aoTeclar(evento) {
      if (evento.key === "Escape") {
        setAberto(false);
        botao.current?.focus();
      }
    }

    document.addEventListener("pointerdown", aoClicarFora);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("pointerdown", aoClicarFora);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [aberto]);

  function moverFocoComSetas(evento) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(evento.key)) return;
    const links = [...painel.current.querySelectorAll("a")];
    const indice = links.indexOf(document.activeElement);
    const ultimo = links.length - 1;
    const proximo = {
      ArrowDown: indice < ultimo ? indice + 1 : 0,
      ArrowUp: indice > 0 ? indice - 1 : ultimo,
      Home: 0,
      End: ultimo,
    }[evento.key];
    evento.preventDefault();
    links[proximo]?.focus();
  }

  function aoTeclarBotao(evento) {
    if (evento.key !== "ArrowDown") return;
    evento.preventDefault();
    setAberto(true);
    requestAnimationFrame(() => painel.current?.querySelector("a")?.focus());
  }

  return (
    <div ref={raiz} className="relative">
      <button
        ref={botao}
        type="button"
        aria-expanded={aberto}
        aria-controls={idPainel}
        onClick={() => setAberto((valor) => !valor)}
        onKeyDown={aoTeclarBotao}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 hover:bg-slate-100"
      >
        Atividades
        <span aria-hidden="true" className={`text-xs transition-transform ${aberto ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>

      <nav
        id={idPainel}
        ref={painel}
        aria-label="Menu de atividades"
        hidden={!aberto}
        onKeyDown={moverFocoComSetas}
        className="fixed inset-x-2 top-16 z-50 max-h-[calc(100vh-5rem)] overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 shadow-xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-[40rem]"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {grupos.map((grupo) => (
            <div key={grupo.id}>
              <p
                id={`${idPainel}-${grupo.id}`}
                className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                {grupo.titulo}
              </p>
              <ul aria-labelledby={`${idPainel}-${grupo.id}`}>
                {atividadesDoGrupo(grupo.id).map((a) => {
                  const ativa = atual?.numero === a.numero;
                  return (
                    <li key={a.numero}>
                      <Link
                        href={a.href}
                        aria-current={ativa ? "page" : undefined}
                        className={`flex gap-3 rounded-lg px-2 py-2 hover:bg-slate-100 ${ativa ? "bg-slate-100" : ""}`}
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-100 text-xs font-bold text-blue-800">
                          {a.numero}
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-slate-900">{a.titulo}</span>
                          <span className="block text-xs text-slate-600">{a.descricao}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}
