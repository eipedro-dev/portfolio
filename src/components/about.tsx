import { ArrowRight } from "lucide-react";
import AppearTitle from "@/src/components/animation/appear-title";
import SectionBadge from "@/src/components/section-badge";

// TODO: trocar por um retrato real (B&W). Placeholder reaproveitando um asset existente.
const PORTRAIT =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85";

const STATS = [
  { value: "300+", label: "projetos entregues" },
  { value: "5", label: "países atendidos" },
  { value: "7+", label: "anos de mercado" },
];

export default function About() {
  return (
    <section
      id="sobre"
      className="bg-[#111111] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionBadge
          number="4"
          label="Minha história"
          variant="dark"
          className="mb-8"
        />
        <h2 className="mb-12 text-[clamp(1.75rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-white sm:mb-16">
          <AppearTitle>
            <span className="block">O caminho até aqui não foi linear.</span>
            <span className="block">Foi melhor que isso.</span>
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
                Comecei no Photoshop ainda criança, sem formação e sem plano.
                Tentei ser dono de agência, jurei que nunca faria sites. Fiz. Me
                destaquei.
              </p>
              <p>
                A FIG Studio nasceu quando entendi que não adiantava um site
                excelente com uma marca crua. Hoje tenho um ecossistema de
                negócios em construção e o sonho de sempre — de ter algo físico
                — que está virando realidade.
              </p>
              <p>
                Tudo que construí até aqui entra em cada projeto. Sem atalho, sem
                superficialidade.
              </p>
            </div>

            <div className="my-10 h-px w-full bg-white/10" />

            <div className="grid grid-cols-2 gap-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-none text-white">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[13px] text-neutral-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 h-px w-full bg-white/10" />

            <a
              href="#contato"
              className="group mt-8 inline-flex w-fit items-center gap-2 text-[14px] font-medium text-white transition-colors duration-300 hover:text-[#F26522]"
            >
              A história completa está aqui
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
