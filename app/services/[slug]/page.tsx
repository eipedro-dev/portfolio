import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Hero from "@/src/components/hero";
import Contact from "@/src/components/contact";
import Footer from "@/src/components/Layout/footer";
import SectionBadge from "@/src/components/section-badge";
import {
  getService,
  SERVICES,
  type ServiceBlock,
} from "@/src/lib/services-data";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Serviço — Pedro H" };
  return {
    title: `${service.title} — Pedro H`,
    description: service.heroSubtitle,
  };
}

/** Lista numerada (benefícios, processo, o que está incluso) */
function NumberedList({ items }: { items: ServiceBlock[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
      {items.map((item, i) => (
        <div key={item.title} className="flex gap-5">
          <span className="shrink-0 text-[13px] font-semibold text-[#F26522]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-[16px] font-semibold text-gray-900">
              {item.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-gray-500">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main className="grow">
      <Hero
        label="Serviços"
        headline={service.title}
        ctaLabel="Começar meu projeto"
        ctaHref="#contato"
      />

      {/* Intro */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Link
            href="/services"
            className="group mb-10 inline-flex items-center gap-2 text-[13px] font-medium text-gray-500 transition-colors hover:text-gray-900"
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Todos os serviços
          </Link>
          <p className="max-w-3xl text-[clamp(1.25rem,2.4vw,1.9rem)] font-medium leading-[1.35] tracking-tight text-gray-900">
            {service.heroSubtitle}
          </p>
          <div className="mt-8 max-w-2xl space-y-5">
            {service.intro.map((p, i) => (
              <p key={i} className="text-[15px] leading-relaxed text-gray-500 sm:text-[16px]">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="bg-[#F5F5F5] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionBadge number="1" label="Benefícios" className="mb-6" />
          <h2 className="mb-6 max-w-2xl text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.15] tracking-tight text-gray-900">
            Por que importa
          </h2>
          {service.benefitsIntro && (
            <p className="mb-12 max-w-2xl text-[15px] leading-relaxed text-gray-500 sm:text-[16px]">
              {service.benefitsIntro}
            </p>
          )}
          <NumberedList items={service.benefits} />
        </div>
      </section>

      {/* Por que a maioria falha */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionBadge number="2" label="Atenção" className="mb-6" />
          <h2 className="mb-6 max-w-2xl text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.15] tracking-tight text-gray-900">
            Por que a maioria falha
          </h2>
          {service.failuresIntro && (
            <p className="mb-12 max-w-2xl text-[15px] leading-relaxed text-gray-500 sm:text-[16px]">
              {service.failuresIntro}
            </p>
          )}
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {service.failures.map((item) => (
              <div key={item.title} className="border-t border-gray-200 pt-5">
                <h3 className="text-[15px] font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-gray-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          {service.failuresOutro && (
            <p className="mt-12 max-w-2xl text-[clamp(1.05rem,1.8vw,1.35rem)] font-medium leading-[1.4] text-gray-900">
              {service.failuresOutro}
            </p>
          )}
        </div>
      </section>

      {/* Processo */}
      <section className="bg-[#EFEFEF] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionBadge number="3" label="Processo" className="mb-6" />
          <h2 className="mb-12 max-w-2xl text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.15] tracking-tight text-gray-900">
            Do briefing à entrega
          </h2>
          <NumberedList items={service.process} />
        </div>
      </section>

      {/* O que você recebe */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionBadge number="4" label="Entrega" className="mb-6" />
          <h2 className="mb-12 max-w-2xl text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.15] tracking-tight text-gray-900">
            O que você recebe
          </h2>
          <NumberedList items={service.included} />
        </div>
      </section>

      {/* Investimento */}
      <section data-dark className="bg-[#111111] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionBadge
              number="5"
              label="Investimento"
              variant="dark"
              className="mb-6"
            />
            <p className="text-[15px] text-neutral-400">A partir de</p>
            <p className="mt-2 text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-none tracking-tight text-white">
              {service.investmentFrom}
            </p>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-neutral-400">
              O valor final varia conforme o escopo do projeto. Me conta o que
              você precisa e preparo um orçamento personalizado.
            </p>
          </div>
          <a
            href="#contato"
            className="inline-flex items-center rounded-full bg-[#F26522] px-7 py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-[#e05a1a]"
          >
            Solicitar orçamento
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionBadge number="6" label="Dúvidas" className="mb-6" />
          <h2 className="mb-12 max-w-2xl text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.15] tracking-tight text-gray-900">
            Perguntas frequentes
          </h2>
          <div className="mx-auto max-w-3xl">
            {service.faq.map((item) => (
              <div key={item.q} className="border-t border-gray-200 py-6">
                <h3 className="text-[16px] font-semibold text-gray-900">
                  {item.q}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-500">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  );
}
