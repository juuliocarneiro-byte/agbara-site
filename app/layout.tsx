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
      <body className="bg-black text-white">
        <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
            <a
              href="/"
              className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-400 md:text-base"
            >
              Agbara Dudu
            </a>

            <nav className="hidden items-center gap-6 text-sm uppercase text-zinc-200 md:flex">
              <a href="/#inicio" className="transition hover:text-yellow-400">
                Início
              </a>
              <a href="/#sobre" className="transition hover:text-yellow-400">
                Sobre
              </a>
              <a href="/#atividades" className="transition hover:text-yellow-400">
                Atividades
              </a>
              <a href="/#contato" className="transition hover:text-yellow-400">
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
