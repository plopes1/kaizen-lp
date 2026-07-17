"use client";

import { FileText } from "lucide-react";
import { useState } from "react";
import { researchTabs } from "@/lib/research-data";

export function ResearchSection() {
  const [activeTab, setActiveTab] = useState(researchTabs[0].id);
  const currentTab = researchTabs.find((tab) => tab.id === activeTab)!;

  return (
    <section className="w-full px-4 pb-20 sm:pb-24 md:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mb-4 inline-block rounded-md border border-gray-200 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.15em] text-gray-400 sm:mb-5 sm:text-[11px]">
          PESQUISA
        </span>

        <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl sm:leading-tight md:text-[2.75rem]">
          <span className="text-gray-900">Sua Aparência Impacta</span>
          <br />
          <span className="text-[#97A7AF]">Sua Vida de Muitas Formas</span>
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-gray-500 sm:mt-5 sm:text-[15px]">
          Pesquisas demonstram consistentemente os diversos e abrangentes
          benefícios da atratividade física. Abaixo está uma coleção detalhada
          de estudos que destacam esses benefícios.
        </p>
      </div>

      <div className="mx-auto mt-6 max-w-4xl sm:mt-8">
        <div className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] md:overflow-visible [&::-webkit-scrollbar]:hidden">
          <div className="mx-auto flex w-max items-end justify-center gap-1 pb-0 md:w-full">
            {researchTabs.map((tab) => {
              const isActive = tab.id === activeTab;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 rounded-t-xl px-4 py-2 text-xs transition-colors sm:px-5 sm:text-[13px] ${
                    isActive
                      ? "bg-[#97A7AF] font-medium text-white"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-[18px] bg-linear-to-br from-[#8b939c] via-[#e8eaed] to-[#8b939c] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:rounded-[22px] sm:p-[10px]">
          <div className="overflow-hidden rounded-xl bg-white sm:rounded-[14px]">
            {currentTab.items.map((item, index) => (
              <div
                key={`${currentTab.id}-${item.highlight}-${item.rest}`}
                className={index > 0 ? "border-t border-gray-100" : ""}
              >
                <div className="flex flex-col md:grid md:grid-cols-[minmax(150px,34%)_1fr]">
                  <div className="flex items-start px-4 pb-1 pt-4 sm:px-6 sm:pb-0 sm:pt-5 md:px-7 md:py-6">
                    <p className="text-base leading-snug sm:text-lg md:text-xl">
                      <span className="font-semibold text-gray-900">
                        {item.highlight}
                      </span>
                      {item.rest && (
                        <span className="font-normal text-[#97A7AF]">
                          {item.rest}
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="px-4 pb-4 pt-1 sm:px-6 sm:pb-5 sm:pt-2 md:px-7 md:pb-6 md:pt-6">
                    <p className="text-sm font-medium leading-snug text-gray-900 md:text-[15px]">
                      {item.description}
                    </p>
                    <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-gray-400">
                      <FileText
                        className="mt-0.5 h-3 w-3 shrink-0"
                        strokeWidth={1.5}
                      />
                      <span>{item.citation}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
