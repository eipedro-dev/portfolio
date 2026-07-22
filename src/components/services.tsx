"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import AppearTitle from "@/src/components/animation/appear-title";
import SectionBadge from "@/src/components/section-badge";

const SERVICES = [
  {
    slug: "landing-pages",
    title: "Landing Pages",
    desc: "Páginas criadas para transformar visitantes em clientes. Estrutura, copy e design trabalhados juntos para levar o visitante exatamente onde você quer.",
  },
  {
    slug: "sites-institucionais",
    title: "Sites Institucionais",
    desc: "Presença digital sólida e profissional. Um site que comunica autoridade, organiza sua informação e passa confiança para quem chega.",
  },
  {
    slug: "e-commerces",
    title: "E-commerces",
    desc: "Lojas virtuais pensadas para vender. Navegação fluida, checkout sem fricção e uma experiência que acompanha o cliente até a compra.",
  },
  {
    slug: "branding",
    title: "Branding",
    desc: "Identidade visual com estratégia por trás. Marca, posicionamento e sistema visual que fazem seu negócio ser lembrado.",
  },
  {
    slug: "projetos-personalizados",
    title: "Projetos Personalizados",
    desc: "Cada desafio pede uma solução sob medida. Se o seu projeto foge do comum, a gente desenha o caminho juntos.",
  },
];

export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="servicos"
      className="bg-[#EFEFEF] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left: label + heading + subtitle */}
        <div>
          <SectionBadge number="4" label="Serviços" className="mb-6" />
          <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-gray-900">
            <AppearTitle>
              <span className="block">Estratégia, design</span>
              <span className="block">e resultado</span>
            </AppearTitle>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-gray-500">
            Cada negócio tem um problema único. Resolvo com clareza visual e
            pensamento estratégico.
          </p>
        </div>

        {/* Right: accordion */}
        <div className="border-t border-gray-300">
          {SERVICES.map((service, i) => {
            const isOpen = open === i;
            return (
              <div key={service.title} className="border-b border-gray-300">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center gap-5 py-6 text-left"
                >
                  <span className="text-[12px] font-semibold text-gray-400">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  <span className="flex-1 text-[clamp(1.1rem,1.6vw,1.4rem)] font-semibold text-gray-900">
                    {service.title}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                      isOpen
                        ? "border-gray-900 bg-gray-900 text-white"
                        : "border-gray-300 text-gray-900"
                    }`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.1,1)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-7 pl-10 pr-4">
                      <p className="max-w-md text-[14px] leading-relaxed text-gray-500">
                        {service.desc}
                      </p>
                      <a
                        href={`/services/${service.slug}`}
                        className="group mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-gray-900 transition-colors duration-300 hover:text-[#F26522]"
                      >
                        Saiba mais
                        <ArrowRight
                          size={14}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
