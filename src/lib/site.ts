// Configurações centrais do site — edite aqui e tudo atualiza.
export const site = {
  brand: "PEDRO H",
  tagline: "Web Developer",
  role: "Desenvolvedor Front-end",
  // TODO: troque pelo seu número real (código do país + DDD + número)
  whatsappNumber: "(34) 9 9964-6334",
  email:"pedrohdev01@gmail.com",
  whatsappMessage:
    "Olá, Pedro! Vi seu site e quero conversar sobre um projeto.",
  availability: {
    label: "Disponível para projetos",
    period: "JULHO 2026",
  },
  city: "Uberlândia, Brazil",
  };

export const whatsappUrl = `https://wa.me/5534999646334?text=${encodeURIComponent(site.whatsappMessage)}`;
