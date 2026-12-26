import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const TEMA_SALVO = `try{if(localStorage.getItem("previo-tema")==="claro")document.documentElement.dataset.tema="claro"}catch(e){}`;

export const metadata: Metadata = {
  title: "Previo — Inteligência Preditiva para Logística Alimentícia",
  description: "Estudo de hackathon: risco de alimentos vencerem em trânsito quando o WMS atrasa a liberação de notas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" suppressHydrationWarning data-scroll-behavior="smooth" className={`${inter.variable} ${mono.variable} scroll-smooth antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TEMA_SALVO }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
