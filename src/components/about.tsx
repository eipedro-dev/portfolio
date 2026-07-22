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
          className="mb-8"
        />
        <h2 className="mb-12 text-[clamp(1.75rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-white sm:mb-16">
          <AppearTitle>
            <span className="block">Olá, meu nome é</span>
            <span className="block">Pedro henrique.</span>
          </AppearTitle>
        </h2>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Portrait */}
          <div className="overflow-hidden rounded-3xl">
            <img
              src={PORTRAIT}
              alt="Retrato de Pedro H"
              className="aspect-[4/5] w-full object-cover grayscale"
            />
          </div>

          {/* Texto + stats */}
          <div className="flex flex-col justify-center">
            <div className="space-y-6 text-[15px] leading-relaxed text-neutral-400 sm:text-[16px]">
              <p>
                Sou um desenvoledor front-end apaixonado por tecnologia e Design.
              </p>
              <p>
                Com um olhar apurado para o design e dedicação a criar experiencias ded usuarias perfeitas, dando a vida a apliações web com uma abordagem limpa e eficiente no codigo.
              </p>
              <p>
                Como desenvolvedor me capaticei em resolver problemas de forma criativa e eficientes apoiando na conclusão bem sucedida das metas do seu projeto.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
