/**
 * Coordenação da introdução.
 *
 * O estado vive em um atributo no <html>, não em um Context: o script
 * inline precisa decidir ANTES da primeira pintura (e antes do React), o
 * CSS esconde/mostra a partir dele, e Intro, Header e Hero só o leem.
 *
 * - sem atributo: não há intro; Header e conteúdo visíveis (padrão).
 * - "play":       intro em cena, aguardando o JS assumir a saída.
 * - "exit":       o GSAP assumiu e está revelando a página.
 */
export const INTRO_ATTR = "data-intro";

const SESSION_KEY = "intro-seen";
const DONE_EVENT = "intro:done";

/** Se o bundle não assumir a saída até aqui, a página é liberada. */
const FAILSAFE_MS = 3500;

/**
 * Roda no <head>. Não ativa a intro se: já foi vista na sessão, o usuário
 * pediu menos movimento, a aba abriu em segundo plano ou o sessionStorage
 * está bloqueado (não haveria como garantir "só uma vez").
 */
export const introScript = `(function(){try{
var d=document.documentElement,s=sessionStorage;
if(s.getItem("${SESSION_KEY}")||document.visibilityState==="hidden")return;
s.setItem("${SESSION_KEY}","1");
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
d.setAttribute("${INTRO_ATTR}","play");
setTimeout(function(){
if(d.getAttribute("${INTRO_ATTR}")!=="play")return;
d.removeAttribute("${INTRO_ATTR}");
dispatchEvent(new Event("${DONE_EVENT}"));
},${FAILSAFE_MS});
}catch(e){}})()`;

/** Encerra a intro e avisa quem estava esperando. Idempotente. */
export function finishIntro() {
  const root = document.documentElement;
  if (!root.hasAttribute(INTRO_ATTR)) return;
  root.removeAttribute(INTRO_ATTR);
  window.dispatchEvent(new Event(DONE_EVENT));
}

/**
 * Executa `callback` quando a intro terminar, ou na hora se não houver
 * intro em cena. Retorna a função de limpeza.
 */
export function onIntroDone(callback: () => void): () => void {
  if (!document.documentElement.hasAttribute(INTRO_ATTR)) {
    callback();
    return () => {};
  }
  window.addEventListener(DONE_EVENT, callback, { once: true });
  return () => window.removeEventListener(DONE_EVENT, callback);
}
