import { ArrowRight } from "lucide-react";
import { site, whatsappUrl } from "@/src/lib/site";
import AppearTitle from "@/src/components/animation/appear-title";
import ProjectFormModal from "@/src/components/project-form-modal";
import SectionBadge from "@/src/components/section-badge";

// TODO: trocar por um retrato real (B&W). Placeholder reaproveitando um asset existente.
const PORTRAIT =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85";

function IconWhatsApp() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function IconGithub() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const CHANNELS = [
  {
    title: "WhatsApp",
    desc: "Resposta rápida e direta",
    href: whatsappUrl,
    icon: IconWhatsApp,
    external: true,
  },
  {
    title: "E-mail",
    desc: site.email,
    href: `mailto:${site.email}`,
    icon: IconMail,
    external: false,
  },
  {
    title: "Instagram",
    desc: "@eipedro.site",
    href: "https://www.instagram.com/eipedro.site/",
    icon: IconInstagram,
    external: true,
  },
  {
    title: "GitHub",
    desc: "Projetos e código",
    href: "https://github.com/eipedro-dev",
    icon: IconGithub,
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contato"
      className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Left: portrait + overlay */}
        <div className="relative overflow-hidden rounded-3xl bg-[#111111]">
          <img
            src={PORTRAIT}
            alt="Retrato de Pedro H"
            className="h-full min-h-[440px] w-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
              Atendimento
            </p>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white sm:text-[15px]">
              Projetos com início rápido. Do briefing à entrega, tudo com
              clareza e agilidade.
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
              <span className="text-[14px] font-semibold text-white">
                {site.city}
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[13px] font-medium text-white transition-colors duration-300 hover:text-[#F26522]"
              >
                Falar no WhatsApp
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Right: heading + channels */}
        <div className="flex flex-col justify-center">
          <SectionBadge number="7" label="Contato" className="mb-6" />
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-gray-900">
            <AppearTitle>
              <span className="block">Tem um projeto em</span>
              <span className="block">mente?</span>
            </AppearTitle>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-gray-500">
            Todo projeto começa com uma conversa. Me conta o que você está
            construindo, o que precisa e onde quer chegar.
          </p>

          <div className="mt-10 border-t border-gray-200">
            <ProjectFormModal />
            {CHANNELS.map((channel) => (
              <a
                key={channel.title}
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between gap-4 border-b border-gray-200 px-4 py-5 transition-colors duration-300 hover:bg-gray-100"
              >
                <div>
                  <p className="text-[16px] font-semibold text-gray-900 transition-colors duration-300 group-hover:text-[#F26522]">
                    {channel.title}
                  </p>
                  <p className="mt-1 text-[14px] text-gray-500">
                    {channel.desc}
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-900 transition-colors duration-300 group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white">
                  <channel.icon />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
