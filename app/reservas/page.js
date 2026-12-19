import { unstable_cache } from "next/cache";
import { idDaBase, listarReservas, listarSalas } from "@/lib/reservas-db";
import FormularioReserva from "./FormularioReserva";

export const metadata = {
  title: "Reserva de Salas — Atividade 5",
};

export const dynamic = "force-dynamic";

// O id da instância da base entra como argumento (e portanto na chave do cache)
// para que um cache persistido em disco não sobreviva a um reinício do servidor
// que recriou a base em memória.
const obterReservas = unstable_cache(
  async (_instanciaDaBase) => listarReservas(),
  ["reservas"],
  { tags: ["lista-reservas"] },
);

export default async function PaginaReservas() {
  const salas = listarSalas();
  const reservas = await obterReservas(idDaBase());

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Reserva de Salas</h1>
        <p className="mt-2 text-slate-600">
          Atividade 5 — Server Action com verificação de conflito, cache com{" "}
          <code>unstable_cache</code> + <code>revalidateTag(&apos;lista-reservas&apos;)</code> e UI
          otimista com <code>useOptimistic</code>. Cada reserva ocupa 1 hora.
        </p>
      </header>
      <FormularioReserva salas={salas} reservas={reservas} />
    </section>
  );
}
