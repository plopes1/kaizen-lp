import { ArrowRight } from "lucide-react";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { CHECKOUT_URL } from "@/lib/constants";

const comparisons = [
  {
    alt: "Transformação feminina",
    before:
      "https://cdn.qoves.com/static/site/images/home-v2/surgery-free/comparison/female_before-v6.webp",
    after:
      "https://cdn.qoves.com/static/site/images/home-v2/surgery-free/comparison/female_after-v4.webp",
  },
  {
    alt: "Transformação masculina",
    before:
      "https://cdn.qoves.com/static/site/images/home-v2/surgery-free/comparison/male_before-v4.webp",
    after:
      "https://cdn.qoves.com/static/site/images/home-v2/surgery-free/comparison/male_after-v3.webp",
  },
];

export function SurgeryFreeSection() {
  return (
    <section className="w-full px-4 pb-20 sm:px-6 sm:pb-32 md:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl text-center">
        <span className="mb-5 inline-block rounded-md border border-gray-200 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.15em] text-gray-400 sm:mb-6 sm:text-[11px]">
          TRANSFORMAÇÕES SEM CIRURGIA
        </span>

        <h2 className="text-3xl font-normal leading-snug tracking-[-0.02em] sm:text-4xl md:text-[2.75rem]">
          <span className="text-gray-900">Sem necessidade de </span>
          <span className="text-[#94A3B8]">cirurgia</span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-500 sm:mt-5 sm:text-[15px]">
          Combinamos tecnologia avançada com conhecimento especializado para
          oferecer um plano personalizado baseado em ciência. Recomendações
          claras adaptadas aos seus traços, objetivos e preferências.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-10 sm:mt-12 md:grid-cols-2 md:gap-16 lg:max-w-4xl lg:gap-20">
        {comparisons.map((comparison) => (
          <div key={comparison.alt} className="mx-auto w-full max-w-[300px] sm:max-w-[360px]">
            <BeforeAfterSlider
              beforeSrc={comparison.before}
              afterSrc={comparison.after}
              alt={comparison.alt}
              beforeLabel="ANTES"
              afterLabel="PROJEÇÃO"
            />

            <a
              href={CHECKOUT_URL}
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-gray-400 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-gray-600"
            >
              Ver transformação detalhada
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
