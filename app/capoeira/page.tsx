export default function CapoeiraPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative bg-black">
        <div className="relative w-full">
          <img
            src="/imagens/capoeira/hero.jpg"
            alt="Capoeira Agbara Dudu"
            className="block h-auto w-full"
          />

          <div className="absolute inset-0 bg-black/35" />

          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/70 to-transparent px-6 py-10 md:px-12 md:py-16">
            <div className="mx-auto max-w-6xl">
              <a
                href="/"
                className="mb-6 inline-block rounded-full border border-yellow-400 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
              >
                Voltar ao início
              </a>

              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-yellow-400">
                Oficina
              </p>

              <h1 className="text-4xl font-bold uppercase md:text-6xl">
                Capoeira
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-200 md:text-xl md:leading-9">
                Cultura, movimento, disciplina, ancestralidade e formação
                coletiva através da capoeira.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INFORMAÇÕES */}
      <section className="bg-[#111] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-zinc-800 bg-black p-8">
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-yellow-400">
              Informações
            </p>

            <h2 className="mb-8 text-3xl font-bold uppercase">
              Detalhes da oficina
            </h2>

            <div className="space-y-5 text-lg text-zinc-300">
              <p>
                <span className="font-bold text-white">Dias:</span> Terça e
                quinta
              </p>

              <p>
                <span className="font-bold text-white">Horário:</span> 19:00 às
                22:00
              </p>

              <p>
                <span className="font-bold text-white">Mestre:</span> Baobá
              </p>

              <p>
                <span className="font-bold text-white">Valor:</span> A definir
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-black p-8">
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-yellow-400">
              Sobre a atividade
            </p>

            <h2 className="mb-8 text-3xl font-bold uppercase">
              Vivência e aprendizado
            </h2>

            <p className="text-lg leading-8 text-zinc-300">
              A oficina de capoeira reúne prática corporal, musicalidade,
              convivência e fortalecimento cultural. É um espaço de troca,
              formação e valorização da ancestralidade afro-brasileira.
            </p>
          </div>
        </div>
      </section>

      {/* VÍDEO */}
      <section className="bg-black px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-yellow-400">
            Vídeo
          </p>

          <h2 className="mb-10 text-3xl font-bold uppercase md:text-5xl">
            Veja um pouco das aulas
          </h2>

          <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-[#111] p-4 md:p-6">
            <video
              controls
              className="w-full rounded-2xl bg-black"
              preload="metadata"
            >
              <source
                src="/imagens/capoeira/capoeira-video.mp4"
                type="video/mp4"
              />
              Seu navegador não suporta vídeo.
            </video>
          </div>
        </div>
      </section>
    </main>
  );
}
