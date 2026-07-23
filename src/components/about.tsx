import { ArrowRight } from "lucide-react";
import AppearTitle from "@/src/components/animation/appear-title";
import SectionBadge from "@/src/components/section-badge";

// TODO: trocar por um retrato real (B&W). Placeholder reaproveitando um asset existente.
const PORTRAIT =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85";



export default function About() {
  return (
    <section
      id="sobre"
      className="bg-[#111111] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionBadge
          number="1"
          label="Minha história"
          variant="dark"
          className="mb-10 sm:mb-14"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_400px] lg:items-start lg:gap-16 xl:grid-cols-[1fr_460px]">
          {/* Esquerda: título + parágrafo + assinatura */}
          <div className="order-2 flex flex-col lg:order-1">
            <h2 className="text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-[1.05] tracking-tight text-white">
              <AppearTitle>
                <span className="block">Olá, meu nome é</span>
                <span className="block">Pedro Henrique.</span>
              </AppearTitle>
            </h2>

            <p className="mt-8 max-w-xl text-[clamp(1.05rem,1.6vw,1.35rem)] font-medium leading-[1.5] text-white">
              Sou um desenvolvedor front-end apaixonado por tecnologia e design.
            </p>
            <div className="mt-6 max-w-xl space-y-5 text-[15px] leading-relaxed text-neutral-400 sm:text-[16px]">
              <p>
                Com um olhar apurado para o design e dedicação a criar
                experiências de usuário perfeitas, dou vida a aplicações web com
                uma abordagem limpa e eficiente no código.
              </p>
              <p>
                Como desenvolvedor, me capacitei a resolver problemas de forma
                criativa e eficiente, apoiando a conclusão bem-sucedida das metas
                do seu projeto.
              </p>
            </div>

            <div className="mt-10 max-w-xl border-t border-white/10 pt-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[15px] font-semibold text-white">
                    Pedro Henrique
                  </p>
                  <p className="mt-1 text-[13px] text-neutral-500">
                    Desenvolvedor Front-end
                  </p>
                </div>
                <a
                  href="#contato"
                  className="group inline-flex w-fit items-center gap-2 text-[14px] font-medium text-white transition-colors duration-300 hover:text-[#F26522]"
                >
                  Vamos conversar
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Direita: retrato (menor) */}
          <div className="order-1 mx-auto w-full max-w-[340px] overflow-hidden rounded-3xl lg:order-2 lg:mx-0 lg:max-w-none">
            <img
              src={PORTRAIT}
              alt="Retrato de Pedro Henrique"
              className="aspect-[4/5] w-full object-cover grayscale"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
