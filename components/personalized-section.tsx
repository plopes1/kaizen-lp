"use client";

import Image from "next/image";
import { useState } from "react";

const personalizedItems = [
  {
    id: "ethnic",
    image:
      "https://cdn.qoves.com/static/landing/images/home/personalized/personalized-1.webp",
    title: "Origem étnica",
    description:
      "Considera traços faciais únicos e características comuns ao seu grupo demográfico.",
  },
  {
    id: "preferences",
    image:
      "https://cdn.qoves.com/static/landing/images/home/personalized/personalized-6.webp",
    title: "Preferências pessoais",
    description: "Leva em conta seu estilo e preferências estéticas individuais.",
  },
  {
    id: "aging",
    image:
      "https://cdn.qoves.com/static/landing/images/home/personalized/personalized-5.webp",
    title: "Padrões naturais de envelhecimento",
    description:
      "Considera como pele, ossos e distribuição de gordura mudam com o tempo.",
  },
  {
    id: "lifestyle",
    image:
      "https://cdn.qoves.com/static/landing/images/home/personalized/personalized-4.webp",
    title: "Fatores de estilo de vida",
    description: "Considera dieta, clima, estresse, sono e hábitos.",
  },
  {
    id: "cultural",
    image:
      "https://cdn.qoves.com/static/landing/images/home/personalized/personalized-3.webp",
    title: "Padrões culturais de beleza",
    description: "Adapta-se aos ideais regionais e sociais.",
  },
  {
    id: "genetic",
    image:
      "https://cdn.qoves.com/static/landing/images/home/personalized/personalized-2.webp",
    title: "Fatores genéticos",
    description:
      "Leva em conta fatores genéticos e como eles podem impactar sua estética facial.",
  },
];

const cardBaseClass =
  "group flex w-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-3 text-left transition-all duration-300 sm:gap-5 sm:p-4";

const cardHoverClass =
  "hover:border-transparent hover:bg-linear-to-r hover:from-[#556570] hover:to-[#9AADB8] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]";

const cardActiveClass =
  "border-transparent bg-linear-to-r from-[#556570] to-[#9AADB8] shadow-[0_8px_24px_rgba(0,0,0,0.12)]";

export function PersonalizedSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section className="w-full px-3 pb-20 sm:px-4 sm:pb-32 md:px-8 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mb-5 inline-block rounded-md border border-gray-200 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.15em] text-gray-400 sm:mb-6 sm:text-[11px]">
          ANÁLISE PERSONALIZADA
        </span>

        <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-[2.75rem]">
          <span className="text-gray-900">Levando em conta </span>
          <span className="text-[#97A7AF]">seu...</span>
        </h2>
      </div>

      <div className="mx-auto mt-8 max-w-2xl sm:mt-10">
        <div className="flex flex-col gap-2">
          {personalizedItems.map((item) => {
            const isActive = item.id === activeId;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setActiveId((current) =>
                    current === item.id ? null : item.id,
                  )
                }
                className={`${cardBaseClass} ${cardHoverClass} ${
                  isActive ? cardActiveClass : ""
                }`}
              >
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
                  <h3
                    className={`text-sm font-semibold transition-colors sm:text-base ${
                      isActive
                        ? "text-white"
                        : "text-gray-900 group-hover:text-white"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs leading-relaxed transition-colors sm:text-sm ${
                      isActive
                        ? "text-white/85"
                        : "text-gray-500 group-hover:text-white/85"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
