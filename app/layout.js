import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { atividades } from "@/lib/atividades";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Frameworks Front-End — Caderno de Atividades",
  description: "IFMS Campus Três Lagoas — TADS — Nota 2",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <header className="border-b border-slate-200 bg-white">
          <nav
            aria-label="Atividades"
            className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 text-sm"
          >
            <Link href="/" className="font-semibold text-slate-900">
              Caderno Next.js
            </Link>
            {atividades.map((a) => (
              <Link key={a.numero} href={a.href} className="text-slate-600 hover:text-slate-900">
                {a.numero}. {a.titulo}
              </Link>
            ))}
          </nav>
        </header>
        <main id="conteudo" className="mx-auto max-w-6xl px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
