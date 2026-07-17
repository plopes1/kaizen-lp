import {
  ChevronRight,
  ClipboardList,
  Sparkles,
  Upload,
  Users,
  type LucideIcon,
} from "lucide-react";

const steps: { label: string; icon: LucideIcon }[] = [
  { label: "Responda às perguntas", icon: ClipboardList },
  { label: "Envie suas fotos", icon: Upload },
  { label: "Nossa equipe prepara seu plano", icon: Users },
  { label: "Inicie sua transformação", icon: Sparkles },
];

export function HowItWorksSection() {
  return (
    <section className="w-full px-4 pb-20 sm:px-6 sm:pb-32 md:px-8 lg:px-12">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-xl border border-white/10 shadow-[0_20px_50px_rgba(47,62,70,0.18)] sm:rounded-2xl">
        <div
          className="absolute inset-0 bg-linear-to-br from-[#5A6D75] via-[#849AA4] to-[#B4C5CC]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.22),transparent_42%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,rgba(255,255,255,0.12),transparent_38%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_55%_0%,rgba(0,0,0,0.08),transparent_55%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col gap-9 px-6 py-9 sm:px-8 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-10 lg:py-11">
          <h2 className="text-center text-[2rem] font-normal leading-tight tracking-[-0.02em] text-white sm:text-[2.25rem] lg:max-w-[300px] lg:text-left lg:text-4xl">
            Comece sua
            <br />
            transformação hoje
          </h2>

          <div className="mx-auto w-full max-w-4xl lg:mx-0 lg:flex-1">
            <div className="hidden items-start justify-center lg:flex">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div key={step.label} className="flex items-start">
                    <div className="flex w-[148px] flex-col items-center px-1 xl:w-[168px]">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-[0_4px_14px_rgba(0,0,0,0.08)] ring-1 ring-white/40">
                        <Icon
                          className="h-5 w-5 text-[#7A9099]"
                          strokeWidth={1.75}
                        />
                      </div>
                      <p className="mt-3.5 text-center text-sm leading-snug text-white/95 xl:text-[15px]">
                        {step.label}
                      </p>
                    </div>

                    {index < steps.length - 1 && (
                      <div className="flex w-11 shrink-0 items-center self-start pt-5 xl:w-12">
                        <div className="h-px flex-1 bg-white/85" />
                        <ChevronRight
                          className="-ml-1 h-5 w-5 shrink-0 text-white"
                          strokeWidth={2.25}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col items-center gap-6 sm:grid sm:grid-cols-2 sm:gap-x-4 sm:gap-y-6 lg:hidden">
              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.label}
                    className="flex w-full max-w-[220px] flex-col items-center sm:max-w-none"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-[0_4px_14px_rgba(0,0,0,0.08)] ring-1 ring-white/40">
                      <Icon
                        className="h-5 w-5 text-[#7A9099]"
                        strokeWidth={1.75}
                      />
                    </div>
                    <p className="mt-3 text-center text-sm leading-snug text-white/95">
                      {step.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
