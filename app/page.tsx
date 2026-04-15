import Link from "next/link";

export default function Home() {
  return (
    <main
      className="min-h-screen text-white"
      style={{
        backgroundColor: "#000000",
        backgroundImage: "url('/imagens/Texturas/padrao.jpg')",
        backgroundRepeat: "repeat",
        backgroundSize: "520px auto",
        backgroundPosition: "top left",
      }}
    >
      {/* HERO */}
      <section id="inicio" className="bg-black pt-16">
        <div className="relative w-full">
          <img
            src="/imagens/hero.jpg"
            alt="Hero Agbara Dudu"
            className="block h-auto w-full"
          />

          <a
            href="#sobre"
            aria-label="Conheça o Agbara"
            className="absolute left-[5.4%] top-[80.8%] h-[8.3%] w-[19.7%]"
          />

          <a
            href="#contato"
            aria-label="Entrar em contato"
            className="absolute left-[27.2%] top-[80.8%] h-[8.3%] w-[19.6%]"
          />
        </div>
      </section>

      {/* FAIXA */}
      <div className="h-3 w-full bg-[linear-gradient(90deg,#b91c1c_0%,#eab308_50%,#166534_100%)]" />

      {/* SOBRE */}
      <section
        id="sobre"
        className="bg-[linear-gradient(180deg,rgba(18,8,7,0.72)_0%,rgba(11,11,11,0.72)_100%)] px-6 py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.28em] text-yellow-400">
              Quem somos
            </p>

            <h2 className="text-3xl font-bold uppercase leading-tight md:text-5xl">
              Tradição, identidade e movimento
            </h2>
          </div>

          <div>
            <div className="rounded-3xl border border-yellow-500/15 bg-[#16100d]/85 p-8 shadow-[0_0_40px_rgba(255,200,0,0.04)]">
              <p className="text-lg leading-8 text-zinc-200">
                O Agbara Dudu é um espaço de valorização da cultura negra,
                promovendo encontros, vivências e ações que fortalecem a
                ancestralidade, a arte e a comunidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ATIVIDADES */}
      <section
        id="atividades"
        className="bg-[linear-gradient(180deg,rgba(11,11,11,0.68)_0%,rgba(20,9,9,0.68)_100%)] px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.28em] text-yellow-400">
            Oficinas e Cursos
          </p>

          <h2 className="mb-4 text-3xl font-bold uppercase md:text-5xl">
            Conheça nossas atividades
          </h2>

          <p className="mb-12 max-w-2xl text-zinc-300">
            Acompanhe as atividades do espaço e clique para ver mais detalhes de
            cada oficina ou curso.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {/* CAPOEIRA */}
            <Link href="/capoeira" className="block">
              <div className="group overflow-hidden rounded-2xl border border-yellow-500/25 bg-[#18110d]/92 transition duration-300 hover:-translate-y-1 hover:border-yellow-400/60 hover:shadow-[0_12px_40px_rgba(255,196,0,0.12)]">
                <div className="overflow-hidden">
                  <img
                    src="/imagens/capoeira/hero.jpg"
                    alt="Capoeira"
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="bg-[linear-gradient(180deg,#1d140f_0%,#130d09_100%)] p-5">
                  <h3 className="text-xl font-bold uppercase text-yellow-300">
                    Capoeira
                  </h3>

                  <p className="mt-1 text-sm text-zinc-300">
                    Terça e Quinta • 19:00
                  </p>
                </div>
              </div>
            </Link>

            {/* PERCUSSÃO */}
            <Link href="/percussao" className="block">
              <div className="group overflow-hidden rounded-2xl border border-yellow-500/30 bg-[#18110d]/92 transition duration-300 hover:-translate-y-1 hover:border-yellow-400/60 hover:shadow-[0_12px_40px_rgba(255,196,0,0.10)]">
                <div className="overflow-hidden">
                  <img
                    src="/imagens/percussao/hero.jpg"
                    alt="Oficina de Percussão"
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="bg-[linear-gradient(180deg,#1d140f_0%,#130d09_100%)] p-5">
                  <h3 className="text-xl font-bold uppercase text-yellow-300">
                    Oficina de Percussão
                  </h3>

                  <p className="mt-1 text-sm text-zinc-300">
                    Quarta-feira • 19:00
                  </p>
                </div>
              </div>
            </Link>

            {/* PRODUÇÃO CULTURAL */}
            <Link href="/cultural" className="block">
              <div className="group overflow-hidden rounded-2xl border border-zinc-700 bg-[#161616]/92 transition duration-300 hover:-translate-y-1 hover:border-green-600/60 hover:shadow-[0_10px_30px_rgba(22,163,74,0.10)]">
                <div className="relative overflow-hidden">
                  <img
                    src="/imagens/cultural/hero.jpg"
                    alt="Curso de Produção Cultural"
                    className="h-64 w-full object-cover grayscale transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/35" />
                  <div className="absolute right-3 top-3 rounded-full bg-zinc-900/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-zinc-300">
                    Em definição
                  </div>
                </div>

                <div className="bg-[#111] p-5">
                  <h3 className="text-xl font-bold uppercase text-zinc-200">
                    Curso de Produção Cultural
                  </h3>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section
        id="contato"
        className="border-t border-white/5 bg-[#0c0c0c]/78 px-6 py-24"
      >
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-yellow-500/10 bg-[linear-gradient(135deg,rgba(17,17,17,0.92)_0%,rgba(26,11,9,0.92)_35%,rgba(15,18,10,0.92)_70%,rgba(17,17,17,0.92)_100%)] p-10 shadow-[0_0_50px_rgba(0,0,0,0.35)] md:p-14">
          <div className="text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.28em] text-yellow-400">
              Contato
            </p>

            <h2 className="text-3xl font-bold uppercase md:text-5xl">
              Faça parte dessa história
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-200">
              Entre em contato para conhecer o espaço, participar das atividades
              ou acompanhar os próximos eventos.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://www.instagram.com/grupoafroagbara/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-yellow-400 px-8 py-3 font-semibold text-black transition hover:scale-105"
              >
                Ver Instagram
              </a>

              <a
                href="http://wa.me/5521971222745"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-green-600 px-8 py-3 font-semibold text-white transition hover:scale-105 hover:bg-green-500"
              >
                Falar no WhatsApp
              </a>

              <a
                href="/#inicio"
                className="rounded-full border border-red-700/70 bg-red-900/20 px-8 py-3 font-semibold text-white transition hover:border-red-500 hover:bg-red-800/40"
              >
                Voltar ao topo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="border-t border-yellow-500/10 bg-black/80 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-yellow-400">
              Agbara Dudu
            </p>
            <p className="mt-3 max-w-md text-sm leading-7 text-zinc-400">
              Cultura, ancestralidade, arte e comunidade em movimento.
            </p>
          </div>

          <div className="text-sm text-zinc-400 md:text-right">
            <p>Instagram: @grupoafroagbara</p>
            <p>Rio de Janeiro - RJ</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
