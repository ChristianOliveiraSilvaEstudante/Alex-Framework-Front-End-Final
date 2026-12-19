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
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm font-medium text-slate-600">Atividade 7</p>
        <h1 className="text-2xl font-bold text-slate-900">Entrar na Central Administrativa</h1>
        <p className="max-w-3xl text-slate-700">
          A área administrativa é protegida por middleware. Use as credenciais simuladas da coordenação:
          usuário <strong>coordenador</strong> e senha <strong>tads123</strong>.
        </p>
      </header>
      <FormularioLogin destino={destino} />
    </div>
  );
}
