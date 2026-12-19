import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NOME_COOKIE, verificarToken } from "@/lib/auth";
import { sair } from "../actions";

export const metadata = {
  title: "Painel — Central Administrativa — Caderno Next.js",
  description: "Painel protegido da coordenação do curso.",
};

const INDICADORES = [
  { rotulo: "Turmas ativas", valor: 12 },
  { rotulo: "Estudantes matriculados", valor: 348 },
  { rotulo: "Solicitações pendentes", valor: 7 },
];

const formatadorDataHora = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "medium",
  timeZone: "America/Campo_Grande",
});

export default async function PaginaDashboard() {
  const token = (await cookies()).get(NOME_COOKIE)?.value;
  const sessao = token ? await verificarToken(token) : null;
  if (!sessao) redirect("/login?redirect=/admin/dashboard");

  const inicio = new Date(sessao.iat * 1000);
  const expiracao = new Date(sessao.exp * 1000);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-600">Atividade 7</p>
          <h1 className="text-2xl font-bold text-slate-900">Central Administrativa</h1>
          <p className="text-slate-700">
            Bem-vindo(a), <strong>{sessao.usuario}</strong>.
          </p>
        </div>
        <form action={sair}>
          <button type="submit" className="btn">
            Sair (encerrar sessão)
          </button>
        </form>
      </header>

      <section aria-labelledby="titulo-sessao" className="cartao space-y-3">
        <h2 id="titulo-sessao" className="text-lg font-semibold text-slate-900">
          Sessão atual
        </h2>
        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[max-content_1fr]">
          <dt className="font-medium text-slate-600">Usuário</dt>
          <dd className="text-slate-900">{sessao.usuario}</dd>
          <dt className="font-medium text-slate-600">Início</dt>
          <dd className="text-slate-900">
            <time dateTime={inicio.toISOString()}>{formatadorDataHora.format(inicio)}</time>
          </dd>
          <dt className="font-medium text-slate-600">Expira em</dt>
          <dd className="text-slate-900">
            <time dateTime={expiracao.toISOString()}>{formatadorDataHora.format(expiracao)}</time>
          </dd>
        </dl>
        <p className="text-xs text-slate-600">
          Sessão lida no servidor a partir do cookie <code>auth_token</code> (httpOnly), validado por HMAC-SHA256.
        </p>
      </section>

      <section aria-labelledby="titulo-indicadores" className="space-y-3">
        <h2 id="titulo-indicadores" className="text-lg font-semibold text-slate-900">
          Indicadores do curso
        </h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {INDICADORES.map((indicador) => (
            <li key={indicador.rotulo} className="cartao">
              <p className="text-sm text-slate-600">{indicador.rotulo}</p>
              <p className="text-3xl font-bold text-slate-900">{indicador.valor}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
