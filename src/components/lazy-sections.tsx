"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import type { ProjectSlide } from "@/src/lib/project-assets";

/**
 * Seções pesadas (GSAP + ScrollTrigger) que ficam bem abaixo da dobra.
 *
 * Elas são carregadas sob demanda, quando o usuário se aproxima —
 * assim o JS delas não entra na hidratação inicial, que é o que
 * segurava a pintura do hero (LCP). O espaço final fica reservado desde
 * o início: nada se desloca quando elas carregam, e as animações de
 * scroll das seções abaixo continuam medindo a posição certa.
 */

const Projects = dynamic(() => import("@/src/components/project"), {
  ssr: false,
});

const Introducing = dynamic(() => import("@/src/components/Introducing"), {
  ssr: false,
});

/** Monta os filhos quando a área entra na "zona de aproximação". */
function OnApproach({
  children,
  className,
  style,
}: {
  children: ReactNode;
  /** Altura mínima e fundo do espaço reservado */
  className: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || show) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      // começa a carregar bem antes de aparecer, para já estar pronto
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  return (
    <div ref={ref} className={className} style={style}>
      {show && children}
    </div>
  );
}

/** Os slides vêm do servidor: os dados dos projetos não entram no JS. */
export function ProjectsSection({ slides }: { slides: ProjectSlide[] }) {
  return (
    <div id="projects" data-dark>
      {/* Com movimento, o pin do slider soma uma tela de scroll por slide */}
      <OnApproach
        className="min-h-svh bg-[#0f0f0f] motion-safe:min-h-(--pinned)"
        style={
          { "--pinned": `${(slides.length + 1) * 100}svh` } as CSSProperties
        }
      >
        <Projects slides={slides} />
      </OnApproach>
    </div>
  );
}

export function IntroducingSection() {
  return (
    <OnApproach className="min-h-[250svh] bg-[#EFEFEF]">
      <Introducing />
    </OnApproach>
  );
}
