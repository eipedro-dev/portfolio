/**
 * Conteúdo das páginas de serviço.
 *
 * Os 3 primeiros (Landing Pages, Sites Institucionais, E-commerces) usam
 * o texto das referências fornecidas. Branding e Projetos Personalizados
 * seguem a mesma estrutura com conteúdo próprio.
 *
 * Imagens de fundo são placeholders — troque `image` pelas suas.
 */

export interface ServiceBlock {
  title: string;
  desc: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string;
  /** Descrição curta no card da listagem */
  cardDesc: string;
  /** Imagem de fundo do card / hero */
  image: string;
  /** Subtítulo do hero na página de detalhe */
  heroSubtitle: string;
  /** Parágrafos de introdução */
  intro: string[];
  benefitsIntro?: string;
  benefits: ServiceBlock[];
  failuresIntro?: string;
  failures: ServiceBlock[];
  failuresOutro?: string;
  process: ServiceBlock[];
  included: ServiceBlock[];
  faq: ServiceFaq[];
  investmentFrom: string;
}

const IMG_A =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85";
const IMG_B =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090123_74be96d4-9c1b-40cf-932a-96f4f4babed3.png&w=1280&q=85";

export const SERVICES: Service[] = [
  // ─────────────────────────────────────────── LANDING PAGES
  {
    slug: "landing-pages",
    title: "Landing Pages",
    cardDesc:
      "Páginas criadas para transformar visitantes em clientes. Estrutura, copy e design trabalhados juntos.",
    image: IMG_A,
    heroSubtitle:
      "Construo landing pages com design limpo e estratégia precisa para impor autoridade e gerar conversão.",
    intro: [
      "Cada elemento tem um motivo, cada decisão tem um objetivo. Não construo páginas bonitas por construir — construo páginas que convertem porque foram pensadas para isso.",
      "Investem em tráfego antes de ter uma página que converte. Investem em conteúdo antes de ter uma marca que impõe. Resolvo isso com design limpo e estratégia precisa.",
    ],
    benefitsIntro:
      "Seu cliente em potencial vai te pesquisar antes de te contratar. O que ele encontrar vai definir se ele avança ou some. Uma landing page bem feita não é só uma página no ar. É o argumento mais forte que o seu negócio tem no digital.",
    benefits: [
      {
        title: "Trabalha enquanto você dorme",
        desc: "Enquanto você está em reunião, atendendo um cliente ou simplesmente descansando, sua landing page está recebendo visitas, gerando leads e posicionando sua autoridade.",
      },
      {
        title: "Fala com quem importa",
        desc: "Diferente de um site genérico, a landing page tem foco. Uma mensagem, um público, um objetivo. Sem distração, sem ruído.",
      },
      {
        title: "Converte antes da reunião",
        desc: "O visitante chega com dúvida e sai convencido, ou pelo menos curioso o suficiente para entrar em contato. É isso que uma página bem estruturada faz.",
      },
      {
        title: "Posiciona antes de vender",
        desc: "Design limpo, identidade forte e mensagem clara comunicam autoridade antes de qualquer conversa sobre preço ou serviço.",
      },
      {
        title: "Entrega dados para você melhorar",
        desc: "Com uma landing page dedicada você sabe exatamente o que está funcionando e o que precisa ajustar. Sem achismo.",
      },
    ],
    failuresIntro:
      "Não é falta de tráfego. Não é falta de orçamento. É estrutura. A maioria é construída de trás para frente — começa pelo visual, esquece a mensagem, ignora o público.",
    failures: [
      { title: "Design poluído", desc: "Distrai em vez de conduzir. O visitante não sabe para onde olhar." },
      { title: "Título fraco", desc: "Não fala com ninguém. Genérico demais para gerar qualquer conexão." },
      { title: "Sem hierarquia", desc: "O visitante não sabe o que fazer a seguir. Informação sem ordem é ruído." },
      { title: "Copy errado", desc: "Focado no produto, não no problema de quem está lendo." },
      { title: "Carregamento lento", desc: "Perde o visitante antes da página abrir. Cada segundo conta." },
      { title: "Sem versão mobile", desc: "A maioria dos acessos é pelo celular. Sem mobile, sem resultado." },
      { title: "Sem prova social", desc: "Confiança vem antes do clique. Sem credibilidade, sem conversão." },
      { title: "CTA invisível", desc: "Se o botão não chama atenção, ninguém clica. Sem ação clara, sem resultado." },
    ],
    failuresOutro:
      "O visitante decide em segundos se fica ou vai embora. Uma página bem construída toma essa decisão por ele.",
    process: [
      { title: "Conversa inicial", desc: "Uma chamada ou troca de mensagens para entender o projeto, o objetivo e o prazo. Sem formulário longo, sem burocracia." },
      { title: "Briefing e estratégia", desc: "Com o projeto aprovado, mergulhamos no negócio. Público, posicionamento, concorrência e objetivo ficam claros antes de qualquer execução." },
      { title: "Estrutura e copy", desc: "A hierarquia da página é definida em wireframe. Cada seção tem uma razão de existir e uma mensagem alinhada ao público." },
      { title: "Design", desc: "O visual é desenvolvido com base na estrutura aprovada. Limpo, elegante e alinhado à identidade da marca." },
      { title: "Desenvolvimento e entrega", desc: "A página é desenvolvida, testada e entregue no ar. Rápida, responsiva e pronta para receber tráfego." },
    ],
    included: [
      { title: "Briefing e estratégia", desc: "Antes de qualquer pixel, entendo o negócio, o público e o objetivo. Uma sessão dedicada para mapear posicionamento, concorrência e o que precisa acontecer quando o visitante chegar na página." },
      { title: "Copywriting alinhado à marca", desc: "Textos estruturados para converter e posicionar. Cada palavra tem função, cada seção tem intenção. Alinhado à identidade e ao tom de voz do seu negócio." },
      { title: "Design exclusivo e responsivo", desc: "Layout desenvolvido do zero, com elementos visuais personalizados e interativos. Limpo, elegante e adaptado para desktop e mobile com foco na experiência do usuário." },
      { title: "Desenvolvimento e publicação", desc: "Página desenvolvida, configurada e publicada na plataforma escolhida. Pronta para receber tráfego no dia da entrega." },
      { title: "Dashboard de edição", desc: "Painel interno para você editar textos, imagens e informações sem precisar de conhecimento técnico. Autonomia total sobre o conteúdo." },
      { title: "Integrações", desc: "Conexão com as ferramentas que o seu negócio já usa — formulários, CRM, e-mail marketing, agendamento e o que mais fizer sentido." },
      { title: "Imagens e ferramentas licenciadas", desc: "Todas as imagens, ícones e ferramentas utilizadas possuem licença de uso. Sem atalho, sem risco." },
      { title: "Otimização de velocidade", desc: "Configuração técnica para garantir carregamento rápido e performance consistente em qualquer dispositivo." },
      { title: "Migração e DNS", desc: "Transferência de domínio e configurações essenciais para garantir que tudo funcione desde o primeiro acesso." },
    ],
    faq: [
      { q: "Qual o prazo de entrega?", a: "Depende da complexidade do projeto. Em média, uma landing page é entregue entre 7 e 15 dias úteis após o briefing aprovado." },
      { q: "Preciso ter copy pronto?", a: "Não. O processo inclui a estruturação da mensagem e da hierarquia de informação. Se tiver um copy pronto, melhor ainda — adaptamos juntos." },
      { q: "Você faz a página no ar ou só o design?", a: "Entrego a página completa no ar, desenvolvida e pronta para receber tráfego. Não entrego só o design." },
      { q: "Posso pedir alterações depois da entrega?", a: "Sim. O processo inclui rodadas de revisão durante o projeto. Alterações após a entrega são avaliadas caso a caso." },
      { q: "Você integra com ferramentas de e-mail e CRM?", a: "Sim. Durante o briefing mapeamos as integrações necessárias e implementamos junto com o desenvolvimento." },
      { q: "Qual o investimento?", a: "Landing pages a partir de R$2.500. O valor final varia de acordo com a complexidade do projeto, integrações necessárias e prazo de entrega. Me conta o seu projeto e preparo um orçamento personalizado." },
    ],
    investmentFrom: "R$2.500",
  },

  // ─────────────────────────────────────────── SITES INSTITUCIONAIS
  {
    slug: "sites-institucionais",
    title: "Sites Institucionais",
    cardDesc:
      "Presença digital sólida e profissional. Um site que comunica autoridade e passa confiança.",
    image: IMG_B,
    heroSubtitle:
      "Sites institucionais com design limpo e estratégia precisa para transmitir credibilidade.",
    intro: [
      "Cada elemento tem um motivo, cada decisão tem um objetivo. Não construo páginas bonitas por construir — construo páginas que convertem porque foram pensadas para isso.",
      "Investem em tráfego antes de ter uma página que converte. Investem em conteúdo antes de ter uma marca que impõe. Resolvo isso com design limpo e estratégia precisa.",
    ],
    benefits: [
      { title: "Está no ar antes de você", desc: "Enquanto você dorme, seu site está sendo visitado, avaliado e decidindo se você merece uma ligação ou não." },
      { title: "Transmite autoridade sem você precisar falar", desc: "Um design limpo e uma mensagem clara comunicam profissionalismo antes de qualquer palavra sobre preço ou serviço." },
      { title: "Qualifica o cliente antes da reunião", desc: "Um site bem estruturado filtra quem não é o seu público e prepara quem é. O cliente chega na conversa já convencido do valor." },
      { title: "Diferencia você da concorrência", desc: "A maioria dos concorrentes tem sites antiquados ou genéricos. Um site moderno e estratégico já é vantagem antes de qualquer comparação." },
      { title: "É a base de toda sua estratégia digital", desc: "Tráfego pago, redes sociais, indicações. Tudo converge para o seu site. Se ele não converte, todo o resto perde força." },
    ],
    failures: [
      { title: "Template genérico", desc: "Parece igual a mil outros sites. Sem personalidade, sem diferenciação." },
      { title: "Sem hierarquia", desc: "O visitante não sabe o que fazer a seguir. Informação sem ordem é ruído." },
      { title: "Textos focados na empresa", desc: "Focado no que a empresa faz, não no problema do cliente." },
      { title: "Sem otimização para SEO", desc: "Invisível para quem pesquisa no Google. Sem tráfego orgânico, sem resultado." },
      { title: "Lento e sem mobile", desc: "Perde o visitante antes da página abrir. Sem versão mobile, sem resultado." },
      { title: "Visual desatualizado", desc: "Transmite descuido em vez de credibilidade. A primeira impressão conta." },
      { title: "Tudo em uma página só", desc: "Sem páginas internas segmentadas. Tudo misturado, nada aprofundado." },
      { title: "Sem estratégia de conversão", desc: "Visita entra e sai sem deixar rastro. Nenhuma ação clara para o visitante." },
    ],
    failuresOutro:
      "Um site bem construído resolve tudo isso antes do visitante perceber que estava avaliando.",
    process: [
      { title: "Conversa inicial", desc: "Uma chamada ou troca de mensagens para entender o projeto, o objetivo e o prazo. Sem formulário longo, sem burocracia." },
      { title: "Briefing e estratégia", desc: "Com o projeto aprovado, mergulhamos no negócio. Público, posicionamento, concorrência, estrutura do site e copywriting ficam claros antes de qualquer execução." },
      { title: "Design", desc: "O visual é desenvolvido com base na estrutura aprovada. Limpo, elegante e alinhado à identidade da marca." },
      { title: "Desenvolvimento e configuração", desc: "O site é desenvolvido, configurado com SEO on-page, integrações e dashboard de edição." },
      { title: "Revisão e entrega", desc: "Rodadas de revisão, testes em todos os dispositivos e entrega no ar. Pronto para receber visitas." },
    ],
    included: [
      { title: "Briefing e estratégia", desc: "Antes de qualquer pixel, entendo o negócio, o público e o objetivo. Uma sessão dedicada para mapear posicionamento, concorrência e a arquitetura ideal do site." },
      { title: "Design exclusivo e responsivo", desc: "Layout desenvolvido do zero, limpo, elegante e adaptado para desktop e mobile. Cada página com hierarquia de informação pensada para conduzir o visitante." },
      { title: "Páginas internas segmentadas", desc: "Cada serviço, produto ou procedimento com sua própria página. Mais profundidade para o visitante e mais chances de ranquear no Google." },
      { title: "Copywriting alinhado à marca", desc: "Textos estruturados para comunicar, posicionar e converter. Cada palavra com função, cada seção com intenção." },
      { title: "Blog integrado", desc: "Estrutura de blog pronta para você publicar conteúdo, construir autoridade e aparecer no Google de forma orgânica ao longo do tempo." },
      { title: "SEO on-page", desc: "Configuração técnica de SEO desde a entrega. Títulos, descrições, estrutura de URL, velocidade e tudo que o Google precisa para indexar corretamente." },
      { title: "Dashboard de edição", desc: "Painel interno para você editar textos, imagens e informações sem precisar de conhecimento técnico. Autonomia total sobre o conteúdo." },
      { title: "Integrações", desc: "Conexão com as ferramentas que o seu negócio já usa — formulários, CRM, e-mail marketing, agendamento e o que mais fizer sentido." },
      { title: "Imagens e ferramentas licenciadas", desc: "Todas as imagens, ícones e ferramentas utilizadas possuem licença de uso. Sem atalho, sem risco." },
      { title: "Otimização de velocidade", desc: "Configuração técnica para garantir carregamento rápido e performance consistente em qualquer dispositivo." },
      { title: "Migração e DNS", desc: "Transferência de domínio e configurações essenciais para garantir que tudo funcione desde o primeiro acesso." },
    ],
    faq: [
      { q: "Qual o prazo de entrega?", a: "Depende da complexidade e do número de páginas. Em média, um site institucional é entregue entre 15 e 30 dias úteis após o briefing aprovado." },
      { q: "Preciso ter os textos prontos?", a: "Não. O processo inclui o copywriting de todas as páginas. Se tiver textos prontos, melhor ainda — adaptamos juntos." },
      { q: "Você faz só o design ou entrega o site no ar?", a: "Entrego o site completo no ar, com SEO configurado, integrações e dashboard de edição. Não entrego só o design." },
      { q: "Posso adicionar páginas depois?", a: "Sim. O site é construído para crescer. Novas páginas podem ser adicionadas a qualquer momento." },
      { q: "O site vai aparecer no Google?", a: "O site é entregue com SEO on-page configurado, o que é a base para ranquear. O resultado orgânico cresce com o tempo, especialmente com publicação regular no blog." },
      { q: "Posso editar o conteúdo sem saber programar?", a: "Sim. O site inclui um dashboard de edição para você atualizar textos, imagens e informações sem precisar de conhecimento técnico." },
      { q: "Qual o investimento?", a: "Sites institucionais a partir de R$7.000. O valor final varia de acordo com o número de páginas, integrações e complexidade do projeto. Me conta o seu projeto e preparo um orçamento personalizado." },
    ],
    investmentFrom: "R$7.000",
  },

  // ─────────────────────────────────────────── E-COMMERCES
  {
    slug: "e-commerces",
    title: "E-commerces",
    cardDesc:
      "Lojas virtuais pensadas para vender. Navegação fluida, checkout sem fricção e desejo do início ao fim.",
    image: IMG_A,
    heroSubtitle:
      "E-commerces com design limpo e estratégia precisa para gerar desejo e converter.",
    intro: [
      "A maioria das lojas virtuais perde venda antes do cliente chegar no carrinho. Design poluído, navegação confusa, experiência ruim. Construo o oposto.",
      "Cada elemento tem um motivo, cada decisão tem um objetivo. Não construo páginas bonitas por construir — construo páginas que convertem porque foram pensadas para isso.",
    ],
    benefits: [
      { title: "Vende enquanto você dorme", desc: "Sua loja está aberta o tempo todo. Com a estrutura certa, cada visita é uma oportunidade real de venda, a qualquer hora, de qualquer lugar." },
      { title: "Gera desejo antes do clique", desc: "Design bem feito não mostra o produto, ele o apresenta. A diferença entre uma foto bem tratada num layout limpo e uma imagem jogada numa página genérica é a diferença entre querer comprar e fechar a aba." },
      { title: "Transmite confiança antes do pagamento", desc: "O maior obstáculo do e-commerce é a desconfiança. Um design profissional, páginas bem estruturadas e informações claras removem esse obstáculo antes que ele apareça." },
      { title: "Reduz abandono de carrinho", desc: "Fluxo confuso, checkout longo, site lento. Cada fricção no caminho custa venda. Uma loja bem construída elimina essas barreiras e conduz o cliente até o fim." },
      { title: "Escala com o seu negócio", desc: "Uma loja bem construída cresce com você. Novos produtos, novas categorias, novas campanhas. Sem precisar reconstruir do zero cada vez que o negócio evolui." },
    ],
    failuresIntro:
      "Não é falta de produto. Não é falta de tráfego. É experiência. A maioria das lojas virtuais é construída para existir, não para vender.",
    failures: [
      { title: "Design poluído", desc: "Distrai em vez de apresentar o produto. O visitante não sabe para onde olhar." },
      { title: "Fotos sem tratamento", desc: "Desvalorizam o que está sendo vendido. Imagem ruim mata produto bom." },
      { title: "Navegação confusa", desc: "Perde o cliente no meio do caminho. Sem filtros, sem organização, sem lógica." },
      { title: "Checkout burocrático", desc: "Longo demais, confuso demais. Cada passo extra aumenta o abandono de carrinho." },
      { title: "Sem versão mobile", desc: "A maioria das compras começa pelo celular. Sem mobile, sem venda." },
      { title: "Carregamento lento", desc: "Faz o cliente fechar antes da página abrir. Cada segundo conta." },
      { title: "Sem prova social", desc: "Sem avaliações, sem depoimentos, sem elementos que gerem confiança." },
      { title: "Descrições fracas", desc: "Não respondem as dúvidas do cliente antes da compra. Geram insegurança." },
    ],
    failuresOutro:
      "Uma loja bem construída elimina cada um desses obstáculos antes que o cliente perceba que estavam lá.",
    process: [
      { title: "Conversa inicial", desc: "Uma chamada ou troca de mensagens para entender o projeto, o produto e o prazo. Sem formulário longo, sem burocracia." },
      { title: "Briefing e estratégia", desc: "Com o projeto aprovado, mergulhamos no negócio. Produto, público, concorrência, plataforma, estrutura de categorias e copywriting ficam definidos antes de qualquer execução." },
      { title: "Design", desc: "O visual é desenvolvido com base na estrutura aprovada. Limpo, elegante e alinhado à identidade da marca." },
      { title: "Desenvolvimento e configuração", desc: "A loja é desenvolvida na plataforma escolhida, com pagamentos, frete, SEO, cadastro de produtos e dashboard de gestão configurados." },
      { title: "Revisão e entrega", desc: "Rodadas de revisão, testes em todos os dispositivos e entrega no ar. Pronta para receber tráfego e vender." },
    ],
    included: [
      { title: "Briefing e estratégia", desc: "Antes de qualquer pixel, entendo o negócio, o produto e o público. Uma sessão dedicada para mapear posicionamento, concorrência e a arquitetura ideal da loja." },
      { title: "Design exclusivo e responsivo", desc: "Layout desenvolvido do zero, limpo, elegante e adaptado para desktop e mobile. Cada página pensada para gerar desejo e conduzir à compra." },
      { title: "Páginas de produto otimizadas", desc: "Cada produto com página bem estruturada — fotos, descrição, variações, avaliações e chamada para ação. Tudo pensado para converter." },
      { title: "Checkout otimizado", desc: "Fluxo de compra simplificado para reduzir abandono de carrinho. Menos etapas, mais clareza, mais conversão." },
      { title: "Integrações de pagamento", desc: "Configuração dos principais gateways de pagamento — cartão, Pix, boleto e parcelamento. Tudo funcionando desde o primeiro dia." },
      { title: "Integrações de envio", desc: "Cálculo de frete automático, integração com transportadoras e opções de entrega configuradas para o seu modelo de negócio." },
      { title: "Dashboard de gestão", desc: "Painel para gerenciar produtos, pedidos, estoque e clientes sem precisar de conhecimento técnico. Autonomia total sobre a operação." },
      { title: "SEO on-page", desc: "Configuração técnica de SEO desde a entrega. Títulos, descrições, estrutura de URL e tudo que o Google precisa para indexar seus produtos." },
      { title: "Imagens e ferramentas licenciadas", desc: "Todas as imagens, ícones e ferramentas utilizadas possuem licença de uso. Sem atalho, sem risco." },
      { title: "Otimização de velocidade", desc: "Configuração técnica para garantir carregamento rápido e performance consistente em qualquer dispositivo." },
      { title: "Migração e configuração", desc: "Transferência de domínio, migração de produtos e configurações essenciais para garantir que tudo funcione desde o primeiro acesso." },
    ],
    faq: [
      { q: "Qual o prazo de entrega?", a: "Depende da complexidade, do número de produtos e da plataforma. Em média, um e-commerce é entregue entre 15 e 30 dias úteis após o briefing aprovado." },
      { q: "Preciso ter fotos dos produtos?", a: "O ideal é ter fotos de qualidade. Se não tiver, posso orientar sobre o melhor caminho — desde ensaios até bancos de imagem licenciados, dependendo do seu produto." },
      { q: "Qual plataforma vocês usam?", a: "Trabalho com WooCommerce, Nuvemshop, Loja Integrada e Tray. A escolha é feita durante o briefing, de acordo com o tamanho do negócio, volume de produtos e necessidades específicas." },
      { q: "Posso gerenciar a loja sozinho?", a: "Sim. A loja é entregue com dashboard de gestão para você gerenciar produtos, pedidos e estoque sem conhecimento técnico." },
      { q: "Tem taxa sobre vendas?", a: "Depende da plataforma. WooCommerce não cobra taxa sobre vendas. Nuvemshop, Loja Integrada e Tray têm suas próprias políticas de taxas. Explico tudo durante o briefing." },
      { q: "Posso adicionar produtos depois?", a: "Sim. A loja é construída para crescer. Novos produtos, categorias e páginas podem ser adicionados a qualquer momento pelo dashboard." },
      { q: "Qual o investimento?", a: "E-commerces a partir de R$5.000. O valor final varia de acordo com a plataforma, número de produtos, integrações e complexidade do projeto. Me conta o seu projeto e preparo um orçamento personalizado." },
    ],
    investmentFrom: "R$5.000",
  },

  // ─────────────────────────────────────────── BRANDING
  {
    slug: "branding",
    title: "Branding",
    cardDesc:
      "Identidade visual com estratégia por trás. Marca, posicionamento e sistema visual que fazem lembrar.",
    image: IMG_B,
    heroSubtitle:
      "Identidade visual com estratégia precisa para o seu negócio ser lembrado.",
    intro: [
      "Marca não é logo. É a impressão que fica quando ninguém está olhando. Construo identidades que comunicam antes da primeira palavra.",
      "Cada decisão visual tem um motivo. Cor, tipografia, forma — nada é escolhido por gosto, tudo é escolhido por estratégia.",
    ],
    benefitsIntro:
      "Antes de comprar, o cliente sente. Uma marca bem construída faz esse sentimento trabalhar a seu favor desde o primeiro contato.",
    benefits: [
      { title: "Cria reconhecimento imediato", desc: "Uma identidade consistente faz seu negócio ser reconhecido em qualquer lugar. Cor, forma e tom viram memória." },
      { title: "Justifica o seu preço", desc: "Marca forte tira você da guerra de preço. Quando a percepção de valor sobe, a objeção de custo cai." },
      { title: "Gera confiança antes da conversa", desc: "Uma identidade profissional comunica cuidado e competência antes de qualquer argumento de venda." },
      { title: "Unifica toda a sua comunicação", desc: "Site, redes, apresentações, embalagem. Tudo falando a mesma língua, reforçando a mesma imagem." },
      { title: "Cresce junto com o negócio", desc: "Um sistema visual bem definido escala sem perder coerência. Novos produtos e canais nascem já alinhados." },
    ],
    failuresIntro:
      "Não é falta de talento. É falta de estratégia. A maioria das marcas é montada por partes, sem um sistema que as conecte.",
    failures: [
      { title: "Só um logo", desc: "Um símbolo isolado não é marca. Sem sistema, cada peça parece de um negócio diferente." },
      { title: "Sem posicionamento", desc: "Visual bonito que não diz nada. Sem uma ideia por trás, a marca não gruda." },
      { title: "Referência copiada", desc: "Parece com o concorrente porque nasceu olhando pra ele. Diferenciação zero." },
      { title: "Inconsistência", desc: "Cada material com uma cara. O cliente nunca constrói memória da marca." },
      { title: "Tendência passageira", desc: "Segue a moda do momento e envelhece em um ano. Marca boa dura." },
      { title: "Sem aplicação real", desc: "Bonito na apresentação, quebra na prática. Marca precisa funcionar no mundo real." },
    ],
    failuresOutro:
      "Uma marca bem construída é um sistema, não uma imagem. Ela funciona em qualquer lugar antes de você explicar.",
    process: [
      { title: "Conversa inicial", desc: "Uma chamada ou troca de mensagens para entender o negócio, o momento e o objetivo. Sem formulário longo, sem burocracia." },
      { title: "Imersão e estratégia", desc: "Mergulho no negócio, público e concorrência para definir posicionamento, personalidade e território da marca antes de desenhar qualquer coisa." },
      { title: "Conceito visual", desc: "A ideia central da marca é traduzida em direção visual — referências, território de cor, tipografia e tom." },
      { title: "Design da identidade", desc: "Logo, paleta, tipografia, grafismos e aplicações são desenvolvidos como um sistema coeso." },
      { title: "Manual e entrega", desc: "Tudo organizado em um guia de uso da marca, com arquivos e diretrizes para aplicar em qualquer material." },
    ],
    included: [
      { title: "Estratégia de marca", desc: "Posicionamento, personalidade e território definidos antes do primeiro traço. A base que dá sentido a todas as escolhas visuais." },
      { title: "Logo e variações", desc: "Símbolo principal e versões para cada uso — horizontal, vertical, reduzida e monocromática." },
      { title: "Sistema de cores", desc: "Paleta com cores principais e de apoio, definidas para funcionar em qualquer meio, do digital ao impresso." },
      { title: "Tipografia", desc: "Seleção e hierarquia tipográfica que dão voz à marca em títulos, textos e detalhes." },
      { title: "Grafismos e elementos", desc: "Formas, texturas e elementos de apoio que ampliam a identidade além do logo." },
      { title: "Aplicações", desc: "A marca aplicada em materiais reais — redes sociais, apresentações, papelaria e o que fizer sentido." },
      { title: "Manual da marca", desc: "Guia completo de uso com regras de aplicação, espaçamento e usos corretos e incorretos." },
      { title: "Arquivos organizados", desc: "Todos os arquivos entregues em formatos abertos e finais, prontos para uso e para o futuro." },
    ],
    faq: [
      { q: "Qual o prazo de entrega?", a: "Depende da profundidade do projeto. Em média, uma identidade de marca é entregue entre 15 e 30 dias úteis após o briefing aprovado." },
      { q: "Branding é só o logo?", a: "Não. O logo é uma parte. Entrego um sistema completo — estratégia, cores, tipografia, grafismos e manual de aplicação." },
      { q: "Já tenho um logo, posso aproveitar?", a: "Depende. Avalio o que existe e indico se faz sentido evoluir a partir dele ou reconstruir. Explico tudo no briefing." },
      { q: "Vocês aplicam a marca no meu site também?", a: "Sim. A identidade pode ser aplicada em site, redes e qualquer material — inclusive nos meus outros serviços." },
      { q: "Qual o investimento?", a: "Projetos de branding a partir de R$3.500. O valor final varia de acordo com o escopo e o número de aplicações. Me conta o seu projeto e preparo um orçamento personalizado." },
    ],
    investmentFrom: "R$3.500",
  },

  // ─────────────────────────────────────────── PROJETOS PERSONALIZADOS
  {
    slug: "projetos-personalizados",
    title: "Projetos Personalizados",
    cardDesc:
      "Cada desafio pede uma solução sob medida. Se o seu projeto foge do comum, desenhamos o caminho juntos.",
    image: IMG_A,
    heroSubtitle:
      "Soluções digitais sob medida para desafios que fogem do padrão.",
    intro: [
      "Alguns projetos não cabem em uma caixa. Precisam de uma solução construída do zero, pensada para um problema específico.",
      "Cada decisão tem um motivo, cada escolha tem um objetivo. Não adapto uma solução pronta — desenho a certa para o seu caso.",
    ],
    benefitsIntro:
      "Quando o problema é único, a solução também precisa ser. Um projeto sob medida entrega exatamente o que o negócio precisa, sem sobra e sem falta.",
    benefits: [
      { title: "Feito para o seu problema", desc: "Nada de adaptar um modelo genérico. A solução nasce a partir do seu desafio específico." },
      { title: "Sem limite de formato", desc: "Site, ferramenta, sistema, experiência. O que o projeto pedir, a gente constrói." },
      { title: "Escala com a sua visão", desc: "Uma base bem pensada permite crescer sem retrabalho. O projeto acompanha a ambição do negócio." },
      { title: "Design e estratégia juntos", desc: "Não é só bonito, nem só funcional. Forma e função andam juntas do início ao fim." },
      { title: "Um só interlocutor", desc: "Do briefing à entrega, você fala com quem constrói. Sem ruído, sem telefone sem fio." },
    ],
    failuresIntro:
      "Projetos fora do padrão falham quando são tratados como projetos comuns. Escopo vago, expectativa desalinhada, execução sem norte.",
    failures: [
      { title: "Escopo indefinido", desc: "Sem clareza do que precisa ser feito, o projeto vira um buraco sem fim." },
      { title: "Solução genérica forçada", desc: "Encaixar um modelo pronto num problema único gera atrito e frustração." },
      { title: "Sem estratégia", desc: "Construir sem entender o objetivo entrega algo que funciona, mas não resolve." },
      { title: "Comunicação fragmentada", desc: "Muitos intermediários, cada um entendendo uma coisa. A visão se perde no caminho." },
      { title: "Sem visão de futuro", desc: "Feito só para agora, quebra assim que o negócio evolui." },
    ],
    failuresOutro:
      "Um projeto sob medida bem conduzido começa pela pergunta certa — e só então parte para a solução.",
    process: [
      { title: "Conversa inicial", desc: "Uma chamada para entender o desafio, o contexto e o que você quer alcançar. Sem formulário longo, sem burocracia." },
      { title: "Diagnóstico e escopo", desc: "Mergulho no problema para definir com clareza o que precisa ser construído, o caminho e as etapas." },
      { title: "Proposta e planejamento", desc: "Escopo, prazo e entregas ficam definidos antes de começar. Você sabe exatamente o que esperar." },
      { title: "Execução", desc: "Design e desenvolvimento avançam em etapas, com validações ao longo do caminho." },
      { title: "Revisão e entrega", desc: "Testes, ajustes e entrega. Com acompanhamento para garantir que tudo funcione como planejado." },
    ],
    included: [
      { title: "Diagnóstico do desafio", desc: "Entendimento profundo do problema antes de propor qualquer solução. A pergunta certa vem antes da resposta." },
      { title: "Escopo sob medida", desc: "Um plano desenhado para o seu caso, com entregas e etapas claras do início ao fim." },
      { title: "Design exclusivo", desc: "Interface e experiência criadas do zero, alinhadas ao objetivo e à identidade do projeto." },
      { title: "Desenvolvimento personalizado", desc: "Construção técnica adequada ao que o projeto exige, sem amarras de modelo pronto." },
      { title: "Acompanhamento próximo", desc: "Comunicação direta durante todo o processo. Você fala com quem constrói." },
      { title: "Entrega e suporte", desc: "Testes, ajustes finais e acompanhamento para garantir que tudo funcione como planejado." },
    ],
    faq: [
      { q: "Que tipo de projeto entra aqui?", a: "Tudo que foge do padrão — uma ferramenta, uma experiência interativa, um sistema, um site com necessidade específica. Se não cabe nos outros serviços, começa por aqui." },
      { q: "Como funciona o orçamento?", a: "Cada projeto é único, então o orçamento é feito sob medida após entender o escopo. A conversa inicial define o caminho." },
      { q: "Qual o prazo?", a: "Depende inteiramente do escopo. Depois do diagnóstico, defino um prazo realista antes de começar." },
      { q: "Você consegue tirar minha ideia do papel?", a: "É exatamente o que faço aqui. Trago sua ideia para um escopo claro e construo do zero, do design ao funcionamento." },
      { q: "Qual o investimento?", a: "Projetos personalizados são orçados sob consulta, de acordo com a complexidade e o escopo. Me conta a sua ideia e preparo uma proposta." },
    ],
    investmentFrom: "Sob consulta",
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
