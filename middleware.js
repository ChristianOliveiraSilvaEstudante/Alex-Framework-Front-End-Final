import { NextResponse } from "next/server";
import { NOME_COOKIE, verificarToken } from "@/lib/auth";

// Next 15: este arquivo roda no Edge Runtime (sem "fs", sem o módulo "crypto" do Node).
export async function middleware(request) {
  const token = request.cookies.get(NOME_COOKIE)?.value;
  const sessao = token ? await verificarToken(token) : null;

  if (sessao) return NextResponse.next();

  const destino = encodeURIComponent(request.nextUrl.pathname).replace(/%2F/gi, "/");
  const resposta = NextResponse.redirect(new URL(`/login?redirect=${destino}`, request.url));
  if (token) resposta.cookies.delete(NOME_COOKIE);
  return resposta;
}

export const config = {
  matcher: ["/admin/:path*"],
};
