import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NOME_COOKIE, destinoSeguro, verificarToken } from "@/lib/auth";
import FormularioLogin from "./FormularioLogin";

export const metadata = {
  title: "Login — Central Administrativa — Caderno Next.js",
  description: "Acesso restrito à coordenação do curso.",
};

export default async function PaginaLogin({ searchParams }) {
  const { redirect: destinoInformado } = await searchParams;
  const destino = destinoSeguro(Array.isArray(destinoInformado) ? destinoInformado[0] : destinoInformado);

  const token = (await cookies()).get(NOME_COOKIE)?.value;
  if (token && (await verificarToken(token))) redirect(destino);

  return (
    <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center">
      <div className="w-full max-w-sm space-y-6">
        <header className="space-y-2 text-center">
          <span
            aria-hidden="true"
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-lg font-bold text-white dark:bg-blue-600"
          >
            FE
          </span>
          <p className="text-sm font-medium text-slate-600">Atividade 7</p>
          <h1 className="text-2xl font-bold text-slate-900">Entrar na Central Administrativa</h1>
          <p className="text-sm text-slate-700">
            A área administrativa é protegida por middleware. Use as credenciais simuladas da coordenação: usuário{" "}
            <strong>coordenador</strong> e senha <strong>tads123</strong>.
          </p>
        </header>
        <FormularioLogin destino={destino} />
      </div>
    </div>
  );
}
