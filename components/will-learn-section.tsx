import Image from "next/image";

const learnItems = [
  {
    id: "biometrics",
    image:
      "https://cdn.qoves.com/static/site/images/home-v2/will-learn/qoves-biometrics.webp",
    title: "Seus biométricos Horus®",
    description:
      "Suas pontuações atuais e seu potencial de melhoria.",
  },
  {
    id: "impacts",
    image:
      "https://cdn.qoves.com/static/site/images/home-v2/will-learn/feature-impacts-v3.webp",
    title: "Como cada característica impacta sua aparência",
    description: "Análises detalhadas de cada traço facial.",
  },
  {
    id: "harmony",
    image:
      "https://cdn.qoves.com/static/site/images/home-v2/will-learn/face-harmony.webp",
    title: "A harmonia do seu rosto",
    description: "Como seus traços funcionam em conjunto.",
  },
  {
    id: "potential",
    image:
      "https://cdn.qoves.com/static/site/images/home-v2/will-learn/feature-potentials-v3.webp",
    title: "Suas características com mais potencial",
    description: "O que pode melhorar sem cirurgia.",
  },
  {
    id: "science",
    image:
      "https://cdn.qoves.com/static/site/images/home-v2/will-learn/science-underlying.webp",
    title: "A ciência por trás do seu protocolo",
    description: "Explicações científicas para nossas recomendações.",
  },
];

const cardClass =
  "group flex w-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-3 text-left transition-all duration-300 hover:border-transparent hover:bg-linear-to-r hover:from-[#556570] hover:to-[#9AADB8] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:gap-5 sm:p-4";

export function WillLearnSection() {
  return (
    <section className="w-full px-3 pb-20 sm:px-4 sm:pb-32 md:px-8 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mb-5 inline-block rounded-md border border-gray-200 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.15em] text-gray-400 sm:mb-6 sm:text-[11px]">
          INFORMATIVO
        </span>

        <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-[2.75rem]">
          <span className="text-gray-900">Você vai </span>
          <span className="text-[#97A7AF]">aprender...</span>
        </h2>
      </div>

      <div className="mx-auto mt-8 max-w-2xl sm:mt-10">
        <div className="flex flex-col gap-2">
          {learnItems.map((item) => (
            <div key={item.id} className={cardClass}>
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-28 md:h-[88px] md:w-32">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-gray-900 transition-colors group-hover:text-white sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-500 transition-colors group-hover:text-white/85 sm:text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
