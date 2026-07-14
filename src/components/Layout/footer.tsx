import { site, whatsappUrl } from "@/src/lib/site";
import BackToTop from "@/src/components/Layout/back-to-top";

const COLUMNS: {
  title: string;
  links: { label: string; href?: string; external?: boolean }[];
}[] = [
  {
    title: "Navegação",
    links: [
      { label: "Home", href: "/" },
      { label: "Sobre", href: "/sobre" },
      { label: "Serviços", href: "/servicos" },
      { label: "Projetos", href: "/projetos" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/pedro-henrique-j-dev/", external: true },
      { label: "GitHub", href: "https://github.com/eipedro-dev", external: true },
      { label: "Instagram", href: "https://www.instagram.com/eipedro.site/", external: true },
    ],
  },
  {
    title: "Contato",
    links: [
      { label: "E-mail", href: `mailto:${site.email}` },
      { label: "WhatsApp", href: whatsappUrl, external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="contato" className="bg-[#111111] lg:mt-20 rounded-tl-[4rem] rounded-tr-[4rem] px-3 pt-16 sm:px-6 lg:pt-24">
      <div className="mx-auto max-w-360">
        {/* Card */}
        <div className="rounded-3xl bg-white p-8 shadow-[0_2px_16px_rgba(0,0,0,0.04)] sm:p-12 lg:p-14">
          <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-8">
            {/* Brand */} 
            <div className="max-w-sm">
              <a href="/" className="flex w-fit items-center gap-3">
                <span className="text-3xl font-semibold tracking-tight text-gray-900">
                  Pedro H
                </span>
              </a>
              <p className="mt-6 text-[14px] leading-relaxed text-gray-500">
                Ajudo marcas a transformar ideias em experiências digitais
                claras e envolventes — design e código em um só lugar.
              </p>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-2 gap-x-10 gap-y-12 sm:grid-cols-3 lg:gap-x-16 xl:gap-x-24">
              {COLUMNS.map((column) => (
                <div key={column.title}>
                  <h4 className="text-[15px] font-semibold text-gray-900">
                    {column.title}
                  </h4>
                  <ul className="mt-5 space-y-3">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        {link.href ? (
                          <a
                            href={link.href}
                            target={link.external ? "_blank" : undefined}
                            rel={
                              link.external ? "noopener noreferrer" : undefined
                            }
                            className="text-[14px] text-gray-500 transition-colors duration-300 hover:text-gray-900"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <span className="text-[14px] text-gray-500">
                            {link.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom row */}
          <div className="mt-14 flex flex-col gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-gray-500">
              © 2026 Pedro H. Todos os direitos reservados.
            </p>
            <BackToTop />
          </div>
        </div>

        {/* Ghost wordmark (cortado embaixo) */}
        <div
          aria-hidden="true"
          className="mt-8 h-[0.72em] overflow-hidden text-[17vw] font-bold leading-none sm:mt-10"
        >
          <p className="bg-linear-to-b from-[#e2e2df] to-[#111111] to-72% bg-clip-text whitespace-nowrap text-center uppercase tracking-tight text-transparent">
            PEDRO H
          </p>
        </div>
      </div>
    </footer>
  );
}
