const HERO_IMAGE = "/hero.png";

export function FacialAnalysisSection() {
  return (
    <section className="relative mb-16 w-full overflow-hidden sm:mb-20 md:mb-24 lg:mb-28">
      <div className="absolute inset-0 bg-linear-to-b from-[#8B8378] to-[#4A5154] md:hidden" />
      <div
        className="absolute inset-0 hidden md:block bg-[radial-gradient(ellipse_90%_80%_at_50%_52%,#D8DCDD_0%,#A8B0B6_28%,#7A8289_58%,#52595F_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(255,255,255,0.14),transparent_48%)]"
        aria-hidden="true"
      />

      <div className="relative z-20 flex flex-col items-center px-4 pt-8 text-center sm:px-6 sm:pt-10 md:pt-12">
        <span className="mb-4 inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-medium tracking-[0.15em] text-white/90 sm:text-[11px]">
          ANÁLISE FACIAL
        </span>

        <h2 className="max-w-md text-2xl font-normal leading-snug tracking-[-0.02em] sm:max-w-lg sm:text-3xl md:text-4xl">
          <span className="text-white">Sua análise facial </span>
          <span className="text-white/55">completa</span>
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/75 sm:mt-4 sm:max-w-md sm:text-[15px]">
          Cada rosto é único. Analisamos mais de 160 aspectos do seu rosto para
          entender sua estética facial pessoal.
        </p>
      </div>

      <div className="relative z-10 mx-auto h-[280px] w-full max-w-4xl overflow-hidden sm:h-[320px] md:h-[360px] lg:h-[400px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_IMAGE}
          alt="Retrato para análise facial"
          className="absolute bottom-0 left-1/2 w-[min(84vw,350px)] -translate-x-1/2 translate-y-32 object-contain object-bottom sm:w-[min(79vw,395px)] sm:translate-y-48 md:w-[min(54vw,460px)] md:translate-y-52 lg:w-[min(46vw,500px)] lg:translate-y-56"
        />
      </div>
    </section>
  );
}
