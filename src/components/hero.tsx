"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import TextRoll from "@/src/components/text-roll";
import { onIntroDone } from "@/src/lib/intro";

// Engine WebGPU pesado: fica em um chunk próprio, fora do bundle inicial.
const HeroShader = dynamic(() => import("@/src/components/hero-shader"), {
  ssr: false,
});

interface HeroProps {
  /** Rótulo pequeno acima do título */
  label?: string;
  /** Título principal (headline) */
  headline?: string;
  /** Texto do botão primário */
  ctaLabel?: string;
  /** Destino do botão primário */
  ctaHref?: string;
  /** Parágrafo de descrição */
  paragraph?: string;
}

/**
 * Hero com fundo shader animado (WebGPU). Parametrizável — os defaults
 * reproduzem a Home; as demais páginas passam seus próprios textos.
 */
export default function Hero({
  label = "Desenvolvedor Front-end",
  headline = "PEDRO HENRIQUE",
  paragraph = "Crio ambientes digitais imersivos que elevam sua presença virtual. Junte-se a mim na redefinição da interação digital.",
  ctaLabel = "Ver projetos",
  ctaHref = "#projects",
}: HeroProps) {
  // Títulos curtos (nome, "Landing Pages"…) ganham escala display em
  // caixa alta; frases longas das páginas internas mantêm a escala menor.
  const isDisplay = headline.trim().split(/\s+/).length <= 3;

  // O engine WebGPU custa ~2s de main-thread — inviável em celular.
  // No desktop ele monta quando a página já carregou e o browser está
  // ocioso (nunca disputa com o LCP), e só depois da introdução, para não
  // travar a animação. No mobile fica o fundo estático, que reproduz a
  // mesma paleta em CSS puro, sem custo de JS.
  const [showShader, setShowShader] = useState(false);
  useEffect(() => {
    if (!("gpu" in navigator)) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let idleId = 0;
    let timeoutId = 0;
    let done = false;
    let cancelIntroWait = () => {};

    const mount = () => {
      if (done) return;
      done = true;
      setShowShader(true);
    };

    const start = () => {
      // Corrida: o que vier primeiro entre "browser ocioso" e o teto de
      // tempo. O timeout garante o fundo mesmo se a página nunca ficar
      // ociosa (ou se requestIdleCallback for estrangulado pelo browser).
      timeoutId = window.setTimeout(mount, 2500);
      if (window.requestIdleCallback) {
        idleId = window.requestIdleCallback(mount, { timeout: 3000 });
      }
    };

    const onLoad = () => {
      cancelIntroWait = onIntroDone(start);
    };

    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      window.removeEventListener("load", onLoad);
      cancelIntroWait();
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section className="hero-static-bg relative flex min-h-dvh flex-col">
      {/* Shader animado por cima do fundo estático (desktop, pós-load) */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {showShader && <HeroShader />}
      </div>

      {/* Spacer pushes content to the bottom */}
      <div className="flex-1" />

      {/* Hero content — nome à esquerda, parágrafo + CTA à direita */}
      <div className="relative z-20 mx-auto grid w-full max-w-[1440px] items-end gap-8 px-5 pb-14 sm:px-8 sm:pb-16 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:px-12 lg:pb-20">
        <div data-intro-hero className="flex flex-col-reverse sm:flex-col">
          <p className="mb-0 text-[15px] font-medium tracking-wide text-gray-900 sm:text-[30px]">
            {label}
          </p>
          <h1
            className={
              isDisplay
                ? "text-[clamp(2.5rem,11vw,4.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-gray-900 sm:text-[clamp(3.5rem,8.5vw,10rem)]"
                : "text-[clamp(1.75rem,7vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900 sm:text-[clamp(2.5rem,5vw,6rem)]"
            }
          >
            {headline}
          </h1>
        </div>

        <div
          data-intro-hero
          className="lg:max-w-sm lg:justify-self-end lg:pb-3"
        >
          <p className="max-w-[520px] text-[14px] leading-[1.7] text-gray-700 sm:text-[15px]">
            {paragraph}
          </p>
          <a
            href={ctaHref}
            className="group mt-6 flex w-fit cursor-pointer items-center gap-3 rounded-full bg-[#F26522] py-2 pl-5 pr-2 text-[13px] font-medium text-white transition-colors hover:bg-[#e05a1a] sm:mt-8 sm:pl-6 sm:text-[14px]"
          >
            <TextRoll>{ctaLabel}</TextRoll>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#F26522] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45 sm:h-8 sm:w-8">
              <ArrowRight size={14} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
