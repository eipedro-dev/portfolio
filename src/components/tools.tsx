import AppearTitle from "@/src/components/animation/appear-title";

const COLUMNS = [
  {
    title: "Design & Identidade",
    items: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Branding"],
  },
  {
    title: "Desenvolvimento Web",
    items: [
      "Framer",
      "Webflow",
      "WordPress",
      "Elementor",
      "WooCommerce",
      "Next.js",
      "React",
      "Tailwind CSS",
      "HTML & CSS",
    ],
  },
  {
    title: "Estratégia & Negócios",
    items: ["Estratégia de marca", "Posicionamento", "Arquitetura de informação"],
  },
  {
    title: "IA Aplicada",
    items: [
      "IA no desenvolvimento",
      "IA na criação de conteúdo",
      "Automação de processos",
      "Fluxos inteligentes",
    ],
  },
];

export default function Tools() {
  return (
    <section
      id="ferramentas"
      className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">
              06 — Ferramentas
            </p>
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-gray-900">
              <AppearTitle>
                <span className="block">Como eu construo</span>
              </AppearTitle>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-gray-500 lg:text-right">
            Cada projeto exige uma combinação diferente. O que não muda é a
            intenção por trás de cada escolha.
          </p>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-y-12 border-t border-gray-200 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {COLUMNS.map((column) => (
            <div
              key={column.title}
              className="lg:border-l lg:border-gray-200 lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.15em] text-gray-900">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.items.map((item) => (
                  <li
                    key={item}
                    className="text-[15px] text-gray-500 transition-colors duration-300 hover:text-gray-900"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
