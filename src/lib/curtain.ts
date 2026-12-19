/**
 * Geometria da cortina curva, compartilhada pelo menu do Header e pela
 * introdução. Os paths têm a mesma estrutura de comandos, então o GSAP
 * interpola entre eles direto pelo atributo `d`.
 */
const W = 1131;
const H = 861;
const CX = W / 2;

/** Usar com preserveAspectRatio="none" para cobrir qualquer viewport */
export const CURTAIN_VIEWBOX = `0 0 ${W} ${H}`;

export const OPEN_HIDDEN = `M${W},0 Q${CX},0 0,0 L0,0 L${W},0 Z`;
export const OPEN_BULGE = `M${W},345 Q${CX},620 0,345 L0,0 L${W},0 Z`;
export const OPEN_FULL = `M${W},${H} Q${CX},${H} 0,${H} L0,0 L${W},0 Z`;
export const CLOSE_START = `M${W},0 Q${CX},0 0,0 L0,${H} L${W},${H} Z`;
export const CLOSE_BULGE = `M${W},350 Q${CX},130 0,350 L0,${H} L${W},${H} Z`;
export const CLOSE_HIDDEN = `M${W},${H} Q${CX},${H} 0,${H} L0,${H} L${W},${H} Z`;
