export default function CulturalPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative bg-black">
        <div className="relative w-full">
          <img
            src="/imagens/cultural/hero.jpg"
            alt="Curso de Produção Cultural"
            className="block h-auto w-full grayscale"
          />

          <div className="absolute inset-0 bg-black/45" />

          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/70 to-transparent px-6 py-10 md:px-12 md:py-16">
            <div className="mx-auto max-w-6xl">
              <a
                href="/"
                className="mb-6 inline-block rounded-full border border-zinc-400 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300 transition hover:border-white hover:text-white"
              >
                Voltar ao início
              </a>

              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-zinc-300">
                Curso
              </p>

              <h1 className="text-4xl font-bold uppercase md:text-6xl">
                Produção Cultural
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-200 md:text-xl md:leading-9">
                Curso em fase de definição. Em breve, novas informações sobre
                conteúdo, horários, responsáveis e formato das aulas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INFORMAÇÕES */}
      <section className="bg-[#111] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-zinc-800 bg-black p-8">
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-zinc-300">
              Status
            </p>

            <h2 className="mb-8 text-3xl font-bold uppercase">
              Informações em definição
            </h2>

            <div className="space-y-5 text-lg text-zinc-300">
              <p>
                <span className="font-bold text-white">Horário:</span> Em
                definição
              </p>

              <p>
                <span className="font-bold text-white">Professor:</span> Em
                definição
              </p>

              <p>
                <span className="font-bold text-white">Valor:</span> Em
                definição
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-black p-8">
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-zinc-300">
              Sobre a atividade
            </p>

            <h2 className="mb-8 text-3xl font-bold uppercase">Em breve</h2>

            <p className="text-lg leading-8 text-zinc-300">
              Este curso já possui página ativa no site, mas as informações
              completas ainda estão sendo organizadas. Em breve, esta área será
              atualizada com mais detalhes, fotos e vídeo.
            </p>
          </div>
        </div>
      </section>

      {/* IMAGEM */}
      <section className="bg-black px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-zinc-300">
            Imagem principal
          </p>

          <h2 className="mb-10 text-3xl font-bold uppercase md:text-5xl">
            Registro do curso
          </h2>

          <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-[#111] p-4 md:p-6">
            <img
              src="/imagens/cultural/hero.jpg"
              alt="Imagem do curso de produção cultural"
              className="w-full rounded-2xl object-cover grayscale"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
