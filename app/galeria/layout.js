import { Playfair_Display, Source_Sans_3 } from "next/font/google";

const fonteTitulo = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-titulo",
});

const fonteTexto = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-texto",
});

export const metadata = {
  title: "Galeria Multimídia — Atividade 9",
  description: "Galeria otimizada com next/image, next/font e next/dynamic.",
};

export default function GaleriaLayout({ children }) {
  return (
    <div
      className={`${fonteTitulo.variable} ${fonteTexto.variable} font-(family-name:--font-texto) text-[1.0625rem]`}
    >
      {children}
    </div>
  );
}
