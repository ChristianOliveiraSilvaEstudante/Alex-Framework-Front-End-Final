// Usado pelo middleware (Edge Runtime) e pelas Server Actions (Node.js):
// só APIs Web (crypto.subtle, TextEncoder, btoa/atob), nada de módulos do Node.

export const NOME_COOKIE = "auth_token";
export const DURACAO_SESSAO_SEGUNDOS = 60 * 60;
export const DESTINO_PADRAO = "/admin/dashboard";

// Fallback apenas para desenvolvimento local. Em produção defina AUTH_SECRET
// (ex.: em .env.local), senão qualquer pessoa que leia este código forja tokens.
const SEGREDO_DESENVOLVIMENTO = "segredo-de-desenvolvimento-tads-ifms-nao-usar-em-producao";

const codificador = new TextEncoder();
const decodificador = new TextDecoder();

function obterSegredo() {
  return process.env.AUTH_SECRET || SEGREDO_DESENVOLVIMENTO;
}

function paraBase64Url(bytes) {
  let binario = "";
  for (const byte of bytes) binario += String.fromCharCode(byte);
  return btoa(binario).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function deBase64Url(texto) {
  const base64 = texto.replace(/-/g, "+").replace(/_/g, "/");
  const binario = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  return Uint8Array.from(binario, (caractere) => caractere.charCodeAt(0));
}

function importarChave() {
  return crypto.subtle.importKey(
    "raw",
    codificador.encode(obterSegredo()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

export async function criarToken({ usuario, duracaoSegundos = DURACAO_SESSAO_SEGUNDOS }) {
  const agora = Math.floor(Date.now() / 1000);
  const payload = paraBase64Url(
    codificador.encode(JSON.stringify({ usuario, iat: agora, exp: agora + duracaoSegundos })),
  );
  const assinatura = await crypto.subtle.sign("HMAC", await importarChave(), codificador.encode(payload));
  return `${payload}.${paraBase64Url(new Uint8Array(assinatura))}`;
}

export async function verificarToken(token) {
  if (typeof token !== "string") return null;
  const partes = token.split(".");
  if (partes.length !== 2 || !partes[0] || !partes[1]) return null;
  const [payload, assinatura] = partes;

  try {
    const assinaturaValida = await crypto.subtle.verify(
      "HMAC",
      await importarChave(),
      deBase64Url(assinatura),
      codificador.encode(payload),
    );
    if (!assinaturaValida) return null;

    const dados = JSON.parse(decodificador.decode(deBase64Url(payload)));
    if (typeof dados?.usuario !== "string" || typeof dados.exp !== "number") return null;
    if (dados.exp <= Math.floor(Date.now() / 1000)) return null;
    return dados;
  } catch {
    return null;
  }
}

// Evita open redirect: só caminhos internos ("/x"). Navegadores tratam "\" como "/"
// e descartam tab/quebra de linha, então "/\host" ou "/\t/host" virariam "//host".
export function destinoSeguro(destino) {
  if (typeof destino !== "string" || !destino.startsWith("/") || destino.startsWith("//")) {
    return DESTINO_PADRAO;
  }
  const temCaractereProibido = [...destino].some((caractere) => {
    const codigo = caractere.charCodeAt(0);
    return caractere === "\\" || codigo < 0x20 || codigo === 0x7f;
  });
  return temCaractereProibido ? DESTINO_PADRAO : destino;
}
