import { Geist, Geist_Mono } from "next/font/google";
import BarraLateral from "@/components/layout/BarraLateral";
import Cabecalho from "@/components/layout/Cabecalho";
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

const scriptTema = `(function(){try{var t=localStorage.getItem("tema");var e=t?t==="escuro":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",e)}catch(_){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <div className="flex min-h-screen">
          <BarraLateral />
          <div className="flex min-w-0 flex-1 flex-col">
            <Cabecalho />
            <main id="conteudo" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
