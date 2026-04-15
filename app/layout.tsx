import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agbara Dudu",
  description: "Cultura, ancestralidade, arte e comunidade em movimento.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="fixed left-0 top-0 z-50 w-full border-b border-black/20 bg-yellow-400 shadow-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
            <a
              href="/#inicio"
              className="text-sm font-bold uppercase tracking-[0.25em] text-black md:text-base"
            >
              Agbara Dudu
            </a>

            <nav className="hidden items-center gap-6 text-sm font-semibold uppercase text-black md:flex">
              <a href="/#inicio" className="transition hover:opacity-70">
                Início
              </a>
              <a href="/#sobre" className="transition hover:opacity-70">
                Sobre
              </a>
              <a href="/#atividades" className="transition hover:opacity-70">
                Atividades
              </a>
              <a href="/#contato" className="transition hover:opacity-70">
                Contato
              </a>
            </nav>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}