"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DURACAO_SESSAO_SEGUNDOS, NOME_COOKIE, criarToken, destinoSeguro } from "@/lib/auth";

const CREDENCIAIS_SIMULADAS = { usuario: "coordenador", senha: "tads123" };

export async function entrar(estadoAnterior, formData) {
  const usuario = String(formData.get("usuario") ?? "").trim();
  const senha = String(formData.get("senha") ?? "");
  const destino = destinoSeguro(formData.get("redirect"));

  if (!usuario || !senha) {
    return { erro: "Informe o usuário e a senha.", usuario };
  }
  if (usuario !== CREDENCIAIS_SIMULADAS.usuario || senha !== CREDENCIAIS_SIMULADAS.senha) {
    return { erro: "Usuário ou senha inválidos.", usuario };
  }

  const token = await criarToken({ usuario });
  (await cookies()).set(NOME_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DURACAO_SESSAO_SEGUNDOS,
  });

  redirect(destino);
}
