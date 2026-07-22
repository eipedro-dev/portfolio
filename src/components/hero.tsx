"use client";

import { ArrowRight } from "lucide-react";
import {
  ChromaFlow,
  FilmGrain,
  FlutedGlass,
  Shader,
  Swirl,
} from "shaders/react";
import TextRoll from "@/src/components/text-roll";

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
  paragraph = "Crio ambientes digitais imersivos que elevam sua presença virtual. Junte se a mim na redefinição da inretação digital.",
  ctaLabel = "Ver projetos",
  ctaHref = "#projects",
}: HeroProps) {
  return (
    <section className="relative flex min-h-dvh flex-col bg-[#EFEFEF]">
      {/* Animated shader background */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <Shader
          className="h-full w-full"
          style={{ width: "100%", height: "100%" }}
        >
          <Swirl colorA="#ffffff" colorB="#f0f0f0" detail={1.7} />
          <ChromaFlow
            baseColor="#ffffff"
            downColor="#ff5f03"
            leftColor="#ff5f03"
            rightColor="#ff5f03"
            upColor="#ff5f03"
            momentum={13}
            radius={3.5}
          />
          <FlutedGlass
            aberration={0.61}
            angle={31}
            frequency={8}
            highlight={0.12}
            highlightSoftness={0}
            lightAngle={-90}
            refraction={4}
            shape="rounded"
            softness={1}
            speed={0.15}
          />
          <FilmGrain strength={0.05} />
        </Shader>
      </div>

      {/* Spacer pushes content to the bottom */}
      <div className="flex-1" />

      {/* Hero content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 pb-14 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <p className="mb-5 text-[13px] tracking-wide text-gray-900 sm:mb-8 sm:text-[14px]">
          {label}
        </p>
        <h1 className="text-[clamp(1.75rem,7vw,12rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900 sm:text-[clamp(2.5rem,5vw,12rem)]">
          {headline}
        </h1>
        <p className="mt-5 max-w-[600px] text-[13px] leading-[1.6] text-gray-900 sm:mt-8 sm:text-[14px]">
          {paragraph}
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:gap-5">
          <a
            href={ctaHref}
            className="group flex w-fit cursor-pointer items-center gap-3 rounded-full bg-[#F26522] py-2 pl-5 pr-2 text-[13px] font-medium text-white transition-colors hover:bg-[#e05a1a] sm:pl-6 sm:text-[14px]"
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
