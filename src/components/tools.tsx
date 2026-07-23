import AppearTitle from "@/src/components/animation/appear-title";
import SectionBadge from "@/src/components/section-badge";

const COLUMNS = [
  {
    title: "Design & Identidade",
    items: ["Figma"],
  },
  {
    title: "Desenvolvimento Web",
    items: [
      "WordPress",
      "Next.js",
      "React",
      "Tailwind CSS",
      "HTML & CSS",
      "NodeJS",
      "JavaScript",
      "TypeScript"
    ],
  },
  {
    title: "IA Aplicada",
    items: [
      "IA no desenvolvimento",
      "Automação de processos",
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
            <SectionBadge number="2" label="Ferramentas" className="mb-6" />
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

        {/* Linhas por categoria — rótulo à esquerda, ferramentas em pills */}
        <div className="border-t border-gray-200">
          {COLUMNS.map((column) => (
            <div
              key={column.title}
              className="grid gap-4 border-b border-gray-200 py-8 lg:grid-cols-[280px_1fr] lg:gap-10 lg:py-10"
            >
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gray-900 lg:pt-2">
                {column.title}
              </h3>
              <ul className="flex flex-wrap gap-2 sm:gap-3">
                {column.items.map((item) => (
                  <li key={item}>
                    <span className="inline-flex rounded-full border border-gray-300 px-4 py-2 text-[14px] text-gray-600 transition-colors duration-300 hover:border-gray-900 hover:text-gray-900 sm:px-5 sm:py-2.5 sm:text-[15px]">
                      {item}
                    </span>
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
