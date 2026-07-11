// Configurações centrais do site — edite aqui e tudo atualiza.
export const site = {
  brand: "PEDRO H",
  tagline: "DESIGN • DESENVOLVIMENTO",
  // TODO: troque pelo seu número real (código do país + DDD + número)
  whatsappNumber: "5511999999999",
  whatsappMessage:
    "Olá, Pedro! Vi seu site e quero conversar sobre um projeto.",
  availability: {
    label: "Disponível para projetos",
    period: "JULHO 2026",
  },
  heroVideo:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_171521_25968ba2-b594-4b32-aab7-f6b69398a6fa.mp4",
};

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`;
