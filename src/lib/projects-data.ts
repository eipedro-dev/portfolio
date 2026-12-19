/**
 * Dados dos projetos do portfólio: fonte única da listagem, das páginas
 * de detalhe e do slider da Home (`featured`).
 *
 * Imagens em /public/projetos/<pasta>/. A capa (mockup-*) é a primeira
 * imagem mostrada na listagem; a galeria mostra o restante das imagens
 * na página de detalhe. Um arquivo que ainda não existe é ignorado (ver
 * project-assets.ts): basta salvá-lo no caminho declarado aqui.
 */

export interface ProjectMedia {
  src: string;
  type: "image" | "video";
  /** Dimensões reais do arquivo — evitam CLS e alimentam o srcset */
  width?: number;
  height?: number;
}

export interface ProjectFeatures {
  /** Ex.: "Implementado", "Próximas versões" */
  title: string;
  items: string[];
}

export interface Project {
  slug: string;
  title: string;
  /** Categoria / tipo de projeto (ex.: Landing Page, Product Design) */
  category: string;
  year: string;
  /** Resumo curto para o card da listagem */
  summary: string;
  /** Frase do slider da Home */
  tagline: string;
  /** Aparece no slider da Home */
  featured?: boolean;
  /** Estágio atual (ex.: Em desenvolvimento, Concluído) */
  status?: string;
  /** Capa do card da listagem (mockup) */
  cover: ProjectMedia;
  /** Parágrafos "Sobre o projeto" */
  about: string[];
  /** Stack / tecnologias usadas */
  stack: string[];
  /** Funcionalidades, separando o que existe do que está planejado */
  features?: ProjectFeatures[];
  /** Links externos: só endereços públicos e confirmados */
  links?: { label: string; href: string }[];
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
    slug: "tapdeck",
    title: "TapDeck",
    category: "Software · Desktop e mobile",
    year: "2026",
    status: "Concluído",
    featured: true,
    summary:
      "Transforma um celular Android antigo em um painel de controle personalizado para Windows, pela rede Wi-Fi local.",
    tagline: "Um celular antigo vira painel de controle para o Windows.",
    cover: img("/projetos/tapdeck/mockup-TapDeck.webp", 3200, 2400),
    about: [
      "O TapDeck dá uma segunda vida a um celular Android parado na gaveta: ele vira um painel de atalhos para o Windows, inspirado no conceito de Stream Deck. Um toque na tela abre um programa, ajusta o volume ou dispara um atalho no computador.",
      "São quatro partes em um monorepo TypeScript. A central web monta o painel, a nuvem guarda contas e configurações, o aplicativo mostra os botões e um programa no PC executa as ações. O toque vai direto do celular ao computador pelo Wi-Fi local, então funciona mesmo sem internet.",
      "A segurança guiou a arquitetura. O celular nunca envia comandos, só o identificador do botão tocado, e o PC executa apenas ações de um catálogo fechado. Os contratos entre as partes são validados com Zod.",
    ],
    stack: [
      "TypeScript",
      "React Native",
      "Expo",
      "React",
      "Node.js",
      "NestJS",
      "Socket.IO",
      "SQLite",
      "Drizzle ORM",
      "Zod",
      "pnpm",
    ],
    features: [
      {
        title: "Implementado",
        items: [
          "Abertura de aplicativos, programas e sites",
          "Atalhos de teclado personalizados",
          "Volume, silenciar e controles de mídia",
          "Bloquear e suspender o Windows",
          "Editor web com nome, ícone, cor e ação de cada botão",
          "Atualização em tempo real entre web, PC e celular",
        ],
      },
      {
        title: "Próximas versões",
        items: [
          "Imagens próprias nos botões",
          "Grades de outros tamanhos",
          "Macros com múltiplos passos",
          "Integração direta com OBS e players de mídia",
          "Ícone na bandeja e início junto com o Windows",
        ],
      },
    ],
    links: [
      {
        label: "Código no GitHub",
        href: "https://github.com/eipedro-dev/TapDeck",
      },
    ],
    gallery: [
      img("/projetos/tapdeck/hero.webp", 1919, 1079),
      img("/projetos/tapdeck/cap2.webp", 2400, 1080),
      img("/projetos/tapdeck/cap3.webp", 1919, 1079),
      img("/projetos/tapdeck/cap4.webp", 1919, 1079),
    ],
  },
  {
    slug: "cha-de-casa-nova",
    title: "Chá de Casa Nova",
    category: "Aplicação web · Full stack",
    year: "2026",
    featured: true,
    summary:
      "Lista de presentes online em que cada convidado reserva um item ou contribui via Pix, com painel para os anfitriões.",
    tagline: "Lista de presentes com reserva, Pix e painel dos anfitriões.",
    cover: img("/projetos/cha-casa-nova/mockup-ChaDeCasaNova.webp", 3200, 2400),
    about: [
      "Organizar presentes de chá de casa nova por mensagem costuma terminar em item repetido. Aqui os anfitriões cadastram a lista e compartilham um link. Cada convidado escolhe um presente e decide como participar: reservar para comprar e entregar pessoalmente, ou contribuir com o valor via Pix.",
      "A reserva é atômica no banco: se duas pessoas escolherem o mesmo item ao mesmo tempo, só uma consegue, e a lista da outra se atualiza. O nome de quem reservou aparece apenas no painel e nunca sai pela API pública.",
      "O Pix funciona sem gateway de pagamento. A API monta o código copia e cola já com o valor do presente, e a conferência do recebimento é feita pelos anfitriões.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "JWT",
    ],
    features: [
      {
        title: "Implementado",
        items: [
          "Página pública com imagens, descrições e preços",
          "Reserva de presentes informando só o nome",
          "Pix por QR Code ou copia e cola, já com o valor",
          "Links com sugestões de compra",
          "Painel para cadastrar, editar e excluir presentes",
          "Acompanhamento e liberação de reservas",
        ],
      },
      {
        title: "Planejado",
        items: ["Confirmação automática do pagamento via Pix"],
      },
    ],
    links: [
      {
        label: "Código no GitHub",
        href: "https://github.com/eipedro-dev/cha-casa-nova-V2",
      },
    ],
    gallery: [
      img("/projetos/cha-casa-nova/hero.webp", 2560, 1720),
      img("/projetos/cha-casa-nova/cap2.webp", 2400, 1500),
      img("/projetos/cha-casa-nova/cap3.webp", 2560, 1720),
    ],
  },
  {
    slug: "dashboard-tasked",
    title: "Dashboard Tasked",
    category: "Product Design",
    year: "2026",
    summary:
      "Dashboard de gestão de projetos e tarefas — concept de produto criado no Figma.",
    tagline: "Dashboard de gestão de projetos e tarefas.",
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
    tagline: "Portfólio de fotógrafo com galeria elegante e responsiva.",
    featured: true,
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
    tagline: "Site de cafeteria com história, cardápio e reserva de mesas.",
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
