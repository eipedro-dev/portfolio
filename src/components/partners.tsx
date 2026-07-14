import AppearTitle from "@/src/components/animation/appear-title";
import ButtonLink from "@/src/components/animation/button-link";

function UsersIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

const CARDS = [
  {
    icon: UsersIcon,
    title: "Para parceiros",
    desc: "Se você precisa de design, desenvolvimento web ou branding para entregar ao seu cliente, posso ser o braço que faltava no seu projeto.",
    highlight: true,
  },
  {
    icon: GlobeIcon,
    title: "Para clientes",
    desc: "Se você precisa de algo além do meu escopo, tenho as pessoas certas para indicar. Tráfego, social media, estratégia e muito mais.",
    highlight: false,
  },
];

export default function Partners() {
  return (
    <section
      id="parceiros"
      className="bg-[#EFEFEF] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left: label + heading + subtitle */}
        <div className="flex flex-col justify-center">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">
            08 — Parceiros
          </p>
          <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-gray-900">
            <AppearTitle>
              <span className="block">Ninguém constrói</span>
              <span className="block">nada sozinho.</span>
            </AppearTitle>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-gray-500">
            Ao longo dos anos construí uma rede de parceiros, especialistas e
            agências com quem trabalho, indico e sou indicado. Profissionais de
            tráfego, social media, desenvolvimento, estratégia e muito mais.
          </p>
        </div>

        {/* Right: cards + CTA */}
        <div>
          <div className="grid gap-5 sm:grid-cols-2">
            {CARDS.map((card) => (
              <div
                key={card.title}
                className={`rounded-2xl border bg-white/40 p-7 ${
                  card.highlight ? "border-gray-900" : "border-gray-200"
                }`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-900">
                  <card.icon />
                </span>
                <h3 className="mt-6 text-[16px] font-semibold text-gray-900">
                  {card.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-gray-500">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <ButtonLink href="#contato" label="Quero ser parceiro" />
          </div>
        </div>
      </div>
    </section>
  );
}
