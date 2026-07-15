/**
 * Dados dos projetos do portfólio.
 *
 * Reaproveita os 4 projetos do slider da Home (Narrativ, Luminar, Atlas,
 * Meridian). Mídias e textos são PLACEHOLDERS — troque por projetos reais.
 */

export interface ProjectMedia {
  src: string;
  type: "image" | "video";
}

export interface Project {
  slug: string;
  title: string;
  /** Categoria / tipo de projeto (ex.: E-commerce, Design System) */
  category: string;
  year: string;
  /** Resumo curto para o card da listagem */
  summary: string;
  /** Capa do card da listagem */
  cover: ProjectMedia;
  /** Parágrafos "Sobre o projeto" */
  about: string[];
  /** Stack / tecnologias usadas */
  stack: string[];
  /** Galeria exibida na página de detalhe (coluna da direita) */
  gallery: ProjectMedia[];
  /** Link para o site no ar (opcional) */
  liveLink?: string;
}

const VIDEO_NARRATIV =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_122702_390f5305-8719-41d5-ae80-d23ab3796c28.mp4";
const VIDEO_LUMINAR =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_123323_f909c2b8-ff6c-4edf-882b-8ebcdbe389b5.mp4";
const IMG_A =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85";
const IMG_B =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090123_74be96d4-9c1b-40cf-932a-96f4f4babed3.png&w=1280&q=85";

export const PROJECTS: Project[] = [
  {
    slug: "narrativ",
    title: "Narrativ",
    category: "Experiência interativa",
    year: "2025",
    summary:
      "Vencedor de Site do Mês 2025 — uma vitrine 3D interativa que bateu recorde de engajamento.",
    cover: { src: VIDEO_NARRATIV, type: "video" },
    about: [
      "A Narrativ precisava de uma presença digital que não apenas mostrasse o trabalho, mas fizesse o visitante sentir. Construí uma experiência 3D interativa onde cada rolagem revela uma camada da história da marca.",
      "O desafio era equilibrar impacto visual e performance. Cada animação foi pensada para rodar suave em qualquer dispositivo, sem sacrificar a sensação premium que a marca exigia.",
      "O resultado foi reconhecido com o prêmio de Site do Mês 2025 e um aumento expressivo no tempo médio de permanência na página.",
    ],
    stack: ["Next.js", "React", "GSAP", "Three.js", "Tailwind CSS"],
    gallery: [
      { src: VIDEO_NARRATIV, type: "video" },
      { src: IMG_A, type: "image" },
      { src: IMG_B, type: "image" },
    ],
    liveLink: "https://example.com",
  },
  {
    slug: "luminar",
    title: "Luminar",
    category: "E-commerce",
    year: "2025",
    summary:
      "Transformação de uma plataforma datada em uma experiência de marca focada em conversão.",
    cover: { src: VIDEO_LUMINAR, type: "video" },
    about: [
      "A Luminar tinha um produto forte preso a uma loja que não vendia. Navegação confusa, checkout longo e uma identidade que não comunicava o valor real da marca.",
      "Reconstruí a experiência do zero, com foco em reduzir fricção e gerar desejo. Cada página de produto foi repensada para conduzir o cliente até o carrinho sem esforço.",
      "A nova loja transformou a percepção da marca e melhorou de forma consistente a taxa de conversão.",
    ],
    stack: ["Next.js", "Shopify", "GSAP", "Tailwind CSS"],
    gallery: [
      { src: VIDEO_LUMINAR, type: "video" },
      { src: IMG_B, type: "image" },
      { src: IMG_A, type: "image" },
    ],
  },
  {
    slug: "atlas",
    title: "Atlas",
    category: "Design System",
    year: "2024",
    summary:
      "Um design system modular que sustenta o rebrand de uma fintech na web e no produto.",
    cover: { src: IMG_A, type: "image" },
    about: [
      "A Atlas crescia rápido e cada tela parecia de um produto diferente. O rebrand precisava de uma base sólida: um sistema visual único que servisse do site ao aplicativo.",
      "Criei um design system modular — tokens, componentes e diretrizes — que deu velocidade ao time e coerência à marca em todos os pontos de contato.",
      "Hoje novas telas nascem alinhadas por padrão, sem retrabalho e sem inconsistência.",
    ],
    stack: ["Figma", "React", "Storybook", "TypeScript", "Tailwind CSS"],
    gallery: [
      { src: IMG_A, type: "image" },
      { src: IMG_B, type: "image" },
    ],
  },
  {
    slug: "meridian",
    title: "Meridian",
    category: "E-commerce editorial",
    year: "2024",
    summary:
      "Uma experiência de e-commerce editorial onde narrativa e checkout caminham juntos.",
    cover: { src: IMG_B, type: "image" },
    about: [
      "A Meridian queria vender como quem conta uma história. O desafio era unir o ritmo de uma revista digital à objetividade de uma loja que precisa converter.",
      "Desenhei uma experiência editorial onde o conteúdo conduz naturalmente ao produto, com transições suaves e uma tipografia que dá voz à marca.",
      "O equilíbrio entre narrativa e conversão elevou o ticket médio e reforçou o posicionamento premium da marca.",
    ],
    stack: ["Next.js", "Sanity", "GSAP", "Tailwind CSS"],
    gallery: [
      { src: IMG_B, type: "image" },
      { src: IMG_A, type: "image" },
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
