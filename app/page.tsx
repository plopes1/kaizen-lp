import { ArrowRight } from "lucide-react";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { ComparisonWaySection } from "@/components/comparison-way-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { FacialAnalysisSection } from "@/components/facial-analysis-section";
import { VisualizationSection } from "@/components/visualization-section";
// import { PersonalizedSection } from "@/components/personalized-section";
import { PricingSection } from "@/components/pricing-section";
// import { WillLearnSection } from "@/components/will-learn-section";
// import { ResearchSection } from "@/components/research-section";
import { SiteHeader } from "@/components/site-header";
// import { SurgeryFreeSection } from "@/components/surgery-free-section";
import { CHECKOUT_URL } from "@/lib/constants";

const benefits = [
  "Tenha mais oportunidades de carreira",
  "Aumente sua autoconfiança",
  "Cause uma primeira impressão mais forte",
  "Melhore sua vida amorosa",
  "Eleve sua qualidade de vida",
];

const comparisons = [
  {
    alt: "Transformação feminina",
    before: "/girl-before.png",
    after: "/girl-after.png",
  },
  {
    alt: "Transformação masculina",
    before: "/man-before.png",
    after: "/man-after.png",
    imageScale: 0.88,
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="min-h-screen overflow-x-hidden bg-white pt-[5.5rem] text-gray-900 sm:pt-24">

      <section className="flex flex-col items-center px-4 pb-8 pt-10 text-center sm:px-6 sm:pb-24 sm:pt-12 md:pt-16 lg:pt-20">
        <span className="mb-6 max-w-full rounded-full border border-gray-200 px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] text-gray-400 sm:mb-8 sm:px-4 sm:text-xs">
          ESTÉTICA BASEADA EM CIÊNCIA
        </span>

        <h1 className="max-w-2xl text-[2rem] font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          <span className="text-gray-900">Melhore sua aparência</span>
          <br />
          <span className="text-gray-400">sem cirurgia</span>
        </h1>

        <p className="mt-5 max-w-md text-sm leading-relaxed text-gray-500 sm:mt-6 sm:text-base">
          Receba sua análise facial personalizada e plano de transformação com
          base em mais de 2000 estudos acadêmicos. Todo ano.
        </p>

        <a
          href={CHECKOUT_URL}
          className="mt-8 inline-flex w-full max-w-none items-center justify-between rounded-lg bg-gray-900 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 sm:mt-10 sm:w-auto sm:max-w-none sm:justify-center sm:px-8 sm:py-4"
        >
          <span>Começar agora</span>
          <span className="flex items-center gap-4">
            <span className="h-5 w-px bg-white/30" aria-hidden="true" />
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </a>

        <div className="mt-8 w-full max-w-lg lg:hidden">
          <div className="rounded-2xl bg-linear-to-br from-[#8b939c] via-[#e8eaed] to-[#8b939c] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
            <BeforeAfterSlider
              beforeSrc={comparisons[0].before}
              afterSrc={comparisons[0].after}
              alt={comparisons[0].alt}
              className="rounded-xl"
            />
          </div>
        </div>
      </section>

      <section id="why" className="w-full px-3 pb-20 sm:px-4 sm:pb-32 md:px-8 lg:px-12">
        <div className="w-full rounded-2xl bg-linear-to-br from-[#8b939c] via-[#e8eaed] to-[#8b939c] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:rounded-[36px] sm:p-[18px]">
          <div className="overflow-hidden rounded-xl bg-white sm:rounded-[18px]">
            <div className="flex flex-col lg:flex-row">
              <div className="order-2 flex flex-col justify-center lg:order-1 lg:w-[38%] lg:border-r lg:border-gray-100">
                {benefits.map((benefit, index) => (
                  <div key={benefit}>
                    <div className="flex items-center gap-4 px-5 py-5 sm:gap-6 sm:px-8 sm:py-6 md:px-10 md:py-7 lg:px-12 lg:py-8">
                      <span className="w-6 shrink-0 text-sm text-gray-300">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-snug text-gray-900 sm:text-base md:text-[17px]">
                        {benefit}
                      </p>
                    </div>
                    {index < benefits.length - 1 && (
                      <div className="mx-5 h-px bg-gray-100 sm:mx-8 md:mx-10 lg:mx-12" />
                    )}
                  </div>
                ))}
              </div>

              <div className="order-1 flex-1 lg:order-2">
                <div className="lg:hidden">
                  <BeforeAfterSlider
                    beforeSrc={comparisons[1].before}
                    afterSrc={comparisons[1].after}
                    alt={comparisons[1].alt}
                    imageScale={comparisons[1].imageScale}
                    className="rounded-none rounded-t-xl"
                  />
                </div>

                <div className="hidden grid-cols-2 gap-2 p-3 sm:gap-4 sm:p-5 md:gap-5 md:p-7 lg:grid lg:p-8">
                  {comparisons.map((comparison) => (
                    <BeforeAfterSlider
                      key={comparison.alt}
                      beforeSrc={comparison.before}
                      afterSrc={comparison.after}
                      alt={comparison.alt}
                      imageScale={comparison.imageScale}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <ResearchSection /> */}

      <ComparisonWaySection />

      <VisualizationSection />

      <FacialAnalysisSection />

      {/* <PersonalizedSection /> */}

      {/* <WillLearnSection /> */}

      {/* <SurgeryFreeSection /> */}

      <HowItWorksSection />

      <PricingSection />
      </main>
    </>
  );
}
