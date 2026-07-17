import {
  BadgeCheck,
  Globe2,
  ScanFace,
  SplitSquareHorizontal,
  type LucideIcon,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/before-after-slider";

const CDN = "https://cdn.qoves.com/static/site/images/home-v2/visualization";

const features = {
  left: [
    {
      title: "Visualização realista",
      description:
        "Nossa tecnologia oferece prévias realistas de como pequenas mudanças naturais ficam no seu rosto.",
      icon: ScanFace,
    },
    {
      title: "Alcançável sem cirurgia",
      description:
        "Todas as mudanças que mostramos são realistas e alcançáveis sem cirurgia.",
      icon: BadgeCheck,
    },
  ],
  right: [
    {
      title: "Sensível à diversidade",
      description:
        "Levamos em conta a diversidade dos traços faciais humanos, rejeitando recomendações genéricas.",
      icon: Globe2,
    },
    {
      title: "Visualize antes de decidir",
      description:
        "Veja como pequenas mudanças no seu rosto impactam sua aparência.",
      icon: SplitSquareHorizontal,
    },
  ],
};

type FeatureCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

function FeatureCard({ title, description, icon: Icon }: FeatureCardProps) {
  return (
    <div className="flex gap-3 rounded-2xl border border-gray-200 p-4 sm:gap-4 sm:p-5">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#ECEEF0] sm:h-16 sm:w-16">
        <Icon className="h-6 w-6 text-[#7A9099] sm:h-7 sm:w-7" strokeWidth={1.75} />
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold leading-snug text-gray-900 sm:text-[15px]">
          {title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-gray-500 sm:text-[13px]">
          {description}
        </p>
      </div>
    </div>
  );
}

export function VisualizationSection() {
  return (
    <section className="w-full px-4 pb-20 sm:px-6 sm:pb-32 md:px-8 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mb-5 inline-block rounded-md border border-gray-200 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.15em] text-gray-400 sm:mb-6 sm:text-[11px]">
          VISUALIZAÇÃO
        </span>

        <h2 className="text-3xl font-normal leading-snug tracking-[-0.02em] sm:text-4xl md:text-[2.75rem]">
          <span className="text-gray-900">Veja seu </span>
          <span className="text-[#94A3B8]">eu do futuro</span>
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-gray-500 sm:mt-5 sm:text-[15px]">
          Já se perguntou como seu rosto ficaria no melhor?
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-6xl sm:mt-14 lg:mt-16">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)_minmax(0,1fr)] lg:gap-8 xl:gap-10">
          <div className="hidden flex-col gap-4 lg:flex lg:gap-5">
            {features.left.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>

          <div className="mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:max-w-none">
            <BeforeAfterSlider
              beforeSrc={`${CDN}/before.webp`}
              afterSrc={`${CDN}/after.webp`}
              alt="Visualização facial"
              beforeLabel="ANTES"
              afterLabel="PROJEÇÃO"
            />
          </div>

          <div className="hidden flex-col gap-4 lg:flex lg:gap-5">
            {features.right.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          {[...features.left, ...features.right].map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
