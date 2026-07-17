import { Check, Lock, Shield, Users } from "lucide-react";
import { CHECKOUT_URL } from "@/lib/constants";

const features = [
  {
    title: "Análise facial completa",
    description:
      "Obtenha uma análise detalhada da estrutura e dos traços do seu rosto.",
  },
  {
    title: "Protocolo personalizado de melhoria facial",
    description:
      "Receba um plano passo a passo de como melhorar sua aparência facial.",
  },
  {
    title: "Pontuações biométricas e acompanhamento",
    description:
      "Entenda suas pontuações biométricas atuais e acompanhe seu progresso ao longo do tempo.",
  },
  {
    title: "Visualizações antes e depois do seu potencial",
    description:
      "Veja como seu rosto poderia ficar após sua transformação.",
  },
  {
    title: "Pergunte o que quiser, a qualquer momento",
    description:
      "Tire dúvidas diretamente com nossa equipe pelo seu painel.",
  },
];

const paymentMethods = ["Visa", "Mastercard", "Stripe", "PayPal", "Amazon", "Apple Pay"];

const trustBadges = [
  { icon: Users, label: "Confiado por mais de 50.000 pessoas" },
  { icon: Lock, label: "Pagamento seguro" },
  { icon: Shield, label: "Seus dados são privados e seguros" },
];

export function PricingSection() {
  return (
    <section id="join" className="w-full px-4 pb-20 sm:pb-32 md:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl text-center">
        <span className="mb-5 inline-block rounded-md border border-gray-200 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.15em] text-gray-400 sm:mb-6 sm:text-[11px]">
          PREÇO
        </span>

        <h2 className="text-3xl font-normal leading-snug tracking-[-0.02em] sm:text-4xl md:text-[2.75rem]">
          <span className="text-gray-900">O que poderia custar </span>
          <span className="text-[#94A3B8] line-through decoration-[#94A3B8]/60">
            R$ 1.500
          </span>
          <span className="text-gray-900"> é R$ 67</span>
        </h2>

        <p className="mt-4 text-sm font-normal text-gray-500 sm:text-base">
          Uma assinatura anual simples. Sem taxas ocultas.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-5xl sm:mt-12">
        <div className="flex flex-col lg:flex-row">
          <div className="flex-1 lg:border-r lg:border-gray-100 lg:pr-10">
            <ul className="flex flex-col gap-6 sm:gap-7">
              {features.map((feature) => (
                <li key={feature.title} className="flex gap-3 sm:gap-4">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-100">
                    <Check
                      className="h-3 w-3 text-gray-500"
                      strokeWidth={2.5}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 sm:text-[15px]">
                      {feature.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-col lg:mt-0 lg:w-[42%] lg:shrink-0 lg:pl-10">
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#8FA1AA] via-[#A8B9C0] to-[#6B7B84] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.08)] sm:p-7">
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.5) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.2) 0%, transparent 40%)",
                }}
              />
              <div className="relative flex min-h-[140px] flex-col justify-between sm:min-h-[160px]">
                <p className="text-sm font-medium text-white/90 sm:text-base">
                  Assinatura Horus
                </p>
                <div className="mt-8 flex items-end justify-between gap-4">
                  <p className="text-3xl font-normal tracking-tight text-white sm:text-4xl">
                    R$ 67{" "}
                    <span className="text-lg font-normal text-white/80 sm:text-xl">
                      /ano
                    </span>
                  </p>
                  <p className="max-w-[120px] text-right text-[10px] leading-snug text-white/70 sm:text-[11px]">
                    Sem taxas ocultas. Cancele quando quiser.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {paymentMethods.map((method) => (
                  <span
                    key={method}
                    className="text-[10px] font-medium tracking-wide text-gray-300 sm:text-[11px]"
                  >
                    {method}
                  </span>
                ))}
              </div>

              <a
                href={CHECKOUT_URL}
                className="inline-flex shrink-0 items-center justify-center rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 sm:px-8"
              >
                Obter acesso
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-100 pt-8 sm:mt-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            {trustBadges.map((badge, index) => {
              const Icon = badge.icon;

              return (
                <div
                  key={badge.label}
                  className={`flex flex-1 items-center justify-center gap-2 px-2 ${
                    index > 0 ? "sm:border-l sm:border-gray-100" : ""
                  }`}
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-gray-400"
                    strokeWidth={1.5}
                  />
                  <span className="text-center text-xs text-gray-500 sm:text-left sm:text-[13px]">
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
