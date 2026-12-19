import Link from "next/link";

export default function TrilhaNavegacao({ trilha }) {
  return (
    <nav aria-label="Trilha de navegação">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-600">
        {trilha.map((elo, indice) => {
          const ultimo = indice === trilha.length - 1;
          return (
            <li key={elo.href} className="flex items-center gap-1">
              {indice > 0 && <span aria-hidden="true">›</span>}
              <Link
                href={elo.href}
                prefetch={true}
                aria-current={ultimo ? "page" : undefined}
                className={
                  ultimo ? "font-semibold text-slate-900" : "underline hover:text-slate-900"
                }
              >
                {elo.rotulo}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
