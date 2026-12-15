import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { AvisoMockup } from "@/components/aviso-mockup";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const serif = Newsreader({
  variable: "--font-serif-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.nome} | Design e arquitetura`, template: `%s | ${site.nome}` },
  description: site.descricao,
  openGraph: { siteName: site.nome, locale: "pt_BR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${serif.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
        >
          Ir para o conteúdo
        </a>
        <AvisoMockup />
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
