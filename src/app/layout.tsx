import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Previo — Inteligência Preditiva para Logística Alimentícia",
  description: "Estudo de hackathon: risco de alimentos vencerem em trânsito quando o WMS atrasa a liberação de notas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${inter.variable} ${mono.variable} scroll-smooth antialiased`}>
      <body className="selection:bg-purple-600 selection:text-white">{children}</body>
    </html>
  );
}
