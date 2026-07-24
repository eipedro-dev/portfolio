/**
 * Dados dos projetos do portfólio.
 *
 * Imagens em /public/projetos/<pasta>/. A capa (mockup-*) é a primeira
 * imagem mostrada na listagem; a galeria mostra o restante das imagens
 * na página de detalhe. Projetos de estudo/prática — sem link ao vivo.
 */

export interface ProjectMedia {
  src: string;
  type: "image" | "video";
  /** Dimensões reais do arquivo — evitam CLS e alimentam o srcset */
  width?: number;
  height?: number;
}

export interface Project {
  slug: string;
  title: string;
  /** Categoria / tipo de projeto (ex.: Landing Page, Product Design) */
  category: string;
  year: string;
  /** Resumo curto para o card da listagem */
  summary: string;
  /** Capa do card da listagem (mockup) */
  cover: ProjectMedia;
  /** Parágrafos "Sobre o projeto" */
  about: string[];
  /** Stack / tecnologias usadas */
  stack: string[];
  /** Galeria (restante das imagens) na página de detalhe */
  gallery: ProjectMedia[];
}

const img = (src: string, width: number, height: number): ProjectMedia => ({
  src,
  type: "image",
  width,
  height,
});

export const PROJECTS: Project[] = [
  {
    slug: "dashboard-tasked",
    title: "Dashboard Tasked",
    category: "Product Design",
    year: "2026",
    summary:
      "Dashboard de gestão de projetos e tarefas — concept de produto criado no Figma.",
    cover: img("/projetos/design/mockup-DashboardTasked.webp", 4000, 3000),
    about: [
      "O Dashboard Tasked nasceu de uma pergunta simples: como uma ferramenta de gestão de tarefas pode ser poderosa sem virar mais uma fonte de ruído? Desenhei uma interface que coloca o essencial na frente e revela a complexidade só quando você precisa dela.",
      "Cada tela foi pensada para reduzir carga cognitiva — hierarquia clara, estados bem definidos e um sistema visual consistente do quadro de tarefas ao relatório de progresso.",
      "É um projeto de estudo: o design já está pronto no Figma e o desenvolvimento em código é o próximo passo. Um exercício de pensar produto do zero, da arquitetura de informação à identidade visual.",
    ],
    stack: ["Figma", "Design System", "Prototipagem", "UI/UX"],
    gallery: [
      img("/projetos/design/cap1.webp", 5760, 3728),
      img("/projetos/design/cap2.webp", 1440, 932),
      img("/projetos/design/cap3.webp", 5760, 3728),
    ],
  },
  {
    slug: "marcos-paulo",
    title: "Marcos Paulo",
    category: "Portfólio · Fotógrafo",
    year: "2025",
    summary:
      "Portfólio de fotógrafo com galeria elegante e foco total na experiência do usuário.",
    cover: img("/projetos/marcosFotografo/mockup-MarcosP.webp", 4096, 2730),
    about: [
      "O Marcos Paulo precisava de um portfólio à altura do trabalho dele: um espaço onde a fotografia fala mais alto que a interface. Construí uma vitrine limpa, com a imagem no centro e a navegação saindo do caminho.",
      "Transições suaves com Framer Motion, layout mobile-first e uma galeria responsiva que valoriza cada foto — do desktop ao celular.",
      "O resultado é uma presença digital elegante e rápida, feita para transformar quem visita em quem entra em contato.",
    ],
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
    gallery: [
      img("/projetos/marcosFotografo/hero.webp", 1920, 1080),
      img("/projetos/marcosFotografo/cap2.webp", 1920, 1080),
    ],
  },
  {
    slug: "donna-coffee",
    title: "Donna Coffee",
    category: "Site institucional",
    year: "2024",
    summary:
      "Site de cafeteria com história, cardápio completo e reserva de mesas.",
    cover: img("/projetos/donnacoffee/mockup-DonnaCoffe.webp", 4096, 2730),
    about: [
      "A Donna Coffee é uma cafeteria que queria levar para o digital a mesma sensação de aconchego do balcão. Construí um site institucional que conta a história da casa, apresenta o cardápio completo e ainda deixa o cliente reservar uma mesa.",
      "Foco em layout responsivo e uma experiência intuitiva do primeiro scroll até a reserva — do café da manhã ao fim de tarde.",
      "Projeto prático de desenvolvimento web, feito para consolidar HTML, CSS/SCSS e JavaScript na prática, com estrutura pronta para crescer em novas seções e animações.",
    ],
    stack: ["HTML", "CSS", "SCSS", "JavaScript"],
    gallery: [
      img("/projetos/donnacoffee/hero.webp", 1920, 1080),
      img("/projetos/donnacoffee/cap2.webp", 1920, 1080),
      img("/projetos/donnacoffee/cap3.webp", 1906, 992),
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

/** Próximo projeto na lista (circular) — usado no CTA de detalhe */
export function getNextProject(slug: string): Project {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}
