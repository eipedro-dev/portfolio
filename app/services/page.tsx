import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/src/components/hero";
import Contact from "@/src/components/contact";
import Footer from "@/src/components/Layout/footer";
import SectionBadge from "@/src/components/section-badge";
import { SERVICES } from "@/src/lib/services-data";

export const metadata: Metadata = {
  title: "Serviços — Pedro H",
  description:
    "Landing pages, sites institucionais, e-commerces, branding e projetos personalizados. Design limpo e estratégia precisa para gerar resultado.",
};

export default function ServicesPage() {
  return (
    <main className="grow bg-white">
      <Hero
        label="Serviços"
        headline="Design e estratégia para negócios que querem se destacar."
        ctaLabel="Ver serviços"
        ctaHref="#lista"
      />

      {/* Lista de serviços */}
      <section id="lista" className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionBadge number="1" label="Serviços" className="mb-6" />
          <h2 className="mb-12 max-w-2xl text-[clamp(1.75rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-gray-900 sm:mb-16">
            Cada negócio tem um problema único. Resolvo com clareza visual e
            pensamento estratégico.
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-[#111111] p-7 sm:min-h-[380px] sm:p-9"
              >
                {/* Background image */}
                <img
                  src={service.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 grayscale transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

                {/* Content */}
                <div className="relative">
                  <h3 className="text-[clamp(1.4rem,2.4vw,2rem)] font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-white/70">
                    {service.cardDesc}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wide text-white">
                    Saiba mais
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-900 transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  );
}
