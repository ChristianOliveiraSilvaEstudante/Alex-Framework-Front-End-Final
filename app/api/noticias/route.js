import { NextResponse } from "next/server";
import { paginarNoticias, validarParametrosPaginacao } from "@/lib/noticias";

export const dynamic = "force-dynamic";

const LATENCIA_SIMULADA_MS = 800;

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function GET(request) {
  const { searchParams } = request.nextUrl;
  const validacao = validarParametrosPaginacao(searchParams.get("page"), searchParams.get("limit"));

  if (!validacao.ok) {
    return NextResponse.json(
      { erro: "Parâmetros de paginação inválidos.", detalhes: validacao.erros },
      { status: 400 },
    );
  }

  await esperar(LATENCIA_SIMULADA_MS);

  return NextResponse.json(paginarNoticias(validacao.page, validacao.limit));
}
