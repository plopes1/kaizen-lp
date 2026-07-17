import { ArrowDown, ArrowRight, Check, X } from "lucide-react";

const oldWaySteps = [
  "Foca em apenas um traço",
  "Visita uma clínica",
  "Sem avaliação",
  "Cirurgia desnecessária",
  "Resultados ruins",
];

const newWaySteps = [
  "Foco na harmonia facial global",
  "Análise Horus",
  "Veja seu eu do futuro",
  "Protocolo personalizado",
  "Resultados reais, sem cirurgia",
];

type WayTimelineProps = {
  variant: "old" | "new";
  label: string;
  steps: string[];
};

function WayTimelineMobile({ variant, label, steps }: WayTimelineProps) {
  const isOld = variant === "old";

  return (
    <div
      className={`rounded-3xl p-5 sm:p-6 md:hidden ${
        isOld
          ? "bg-[#ECEEF0]"
          : "bg-linear-to-r from-[#A8B9C0] to-[#8FA1AA]"
      }`}
    >
      <div className="flex flex-col items-center">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full ${
            isOld ? "bg-[#C5CDD4]" : "bg-white"
          }`}
        >
          {isOld ? (
            <X className="h-5 w-5 text-white" strokeWidth={2} />
          ) : (
            <Check className="h-5 w-5 text-[#94A3B8]" strokeWidth={2} />
          )}
        </div>
        <p
          className={`mt-3 text-sm font-medium ${
            isOld ? "text-gray-600" : "text-white"
          }`}
        >
          {label}
        </p>
      </div>

      <div
        className={`mt-4 rounded-2xl px-4 py-5 sm:px-5 sm:py-6 ${
          isOld
            ? "bg-white"
            : "border border-white/30 bg-white/15 backdrop-blur-md"
        }`}
      >
        {steps.map((step, index) => (
          <div key={step}>
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                    isOld
                      ? "bg-[#C5CDD4] text-white"
                      : "bg-white text-[#94A3B8]"
                  }`}
                >
                  {index + 1}
                </div>
                {index < steps.length - 1 && (
                  <ArrowDown
                    className={`my-1 h-3.5 w-3.5 ${
                      isOld ? "text-gray-300" : "text-white/70"
                    }`}
                    strokeWidth={1.5}
                  />
                )}
              </div>
              <p
                className={`pt-1.5 text-sm leading-snug ${
                  isOld ? "text-gray-600" : "text-white"
                }`}
              >
                {step}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WayTimelineDesktop({ variant, label, steps }: WayTimelineProps) {
  const isOld = variant === "old";

  return (
    <div
      className={`hidden flex-col gap-4 rounded-2xl p-4 md:flex md:flex-row md:items-center md:gap-6 md:p-5 ${
        isOld
          ? "bg-[#ECEEF0]"
          : "bg-linear-to-r from-[#A8B9C0] to-[#8FA1AA]"
      }`}
    >
      <div className="flex shrink-0 items-center gap-3 md:w-44 lg:w-48">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            isOld ? "bg-[#C5CDD4]" : "bg-white"
          }`}
        >
          {isOld ? (
            <X className="h-5 w-5 text-white" strokeWidth={2} />
          ) : (
            <Check className="h-5 w-5 text-[#94A3B8]" strokeWidth={2} />
          )}
        </div>
        <p
          className={`text-sm font-medium leading-snug ${
            isOld ? "text-gray-600" : "text-white"
          }`}
        >
          {label}
        </p>
      </div>

      <div
        className={`min-w-0 flex-1 rounded-xl px-3 py-4 sm:px-4 sm:py-6 md:px-6 md:py-7 ${
          isOld
            ? "bg-white"
            : "border border-white/30 bg-white/15 backdrop-blur-md"
        }`}
      >
        <div className="flex items-start">
          {steps.map((step, index) => (
            <div key={step} className="flex min-w-0 flex-1 items-start">
              <div className="flex w-full flex-col items-center px-1">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium sm:h-9 sm:w-9 sm:text-sm ${
                    isOld
                      ? "bg-[#C5CDD4] text-white"
                      : "bg-white text-[#94A3B8]"
                  }`}
                >
                  {index + 1}
                </div>
                <p
                  className={`mt-2 max-w-[140px] text-center text-xs leading-snug md:text-sm ${
                    isOld ? "text-gray-600" : "text-white"
                  }`}
                >
                  {step}
                </p>
              </div>

              {index < steps.length - 1 && (
                <ArrowRight
                  className={`mt-2 h-3.5 w-3.5 shrink-0 sm:mt-2.5 sm:h-4 sm:w-4 ${
                    isOld ? "text-gray-300" : "text-white/70"
                  }`}
                  strokeWidth={1.5}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WayTimeline(props: WayTimelineProps) {
  return (
    <>
      <WayTimelineMobile {...props} />
      <WayTimelineDesktop {...props} />
    </>
  );
}

export function ComparisonWaySection() {
  return (
    <section id="how" className="w-full px-4 pb-20 sm:pb-32 md:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl text-center">
        <span className="mb-6 inline-block rounded-md border border-gray-200 px-3 py-1 text-[10px] font-medium tracking-[0.15em] text-gray-400 sm:mb-8 sm:text-[11px]">
          NOVA ABORDAGEM
        </span>

        <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          <span className="text-gray-900">O novo caminho para o seu</span>
          <span className="text-[#94A3B8]"> Glow-up</span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-500 sm:mt-6 sm:text-base">
          A indústria da beleza está quebrada, com empresas e médicos dando
          conselhos &ldquo;padronizados&rdquo;, e muitas pessoas passando por
          procedimentos desnecessários de que não precisam.
        </p>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-4 sm:mt-12 sm:gap-3">
        <WayTimeline variant="old" label="O jeito antigo" steps={oldWaySteps} />
        <WayTimeline variant="new" label="O novo jeito" steps={newWaySteps} />
      </div>
    </section>
  );
}
