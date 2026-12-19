export default function CarregandoNoticias() {
  return (
    <section className="mx-auto max-w-3xl" aria-busy="true">
      <p role="status" aria-live="polite" className="sr-only">
        Carregando notícias…
      </p>
      <div aria-hidden="true" className="space-y-4">
        <div className="h-8 w-56 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
        {[1, 2, 3].map((n) => (
          <div key={n} className="cartao space-y-3">
            <div className="h-3 w-24 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100 motion-reduce:animate-none" />
          </div>
        ))}
      </div>
    </section>
  );
}
