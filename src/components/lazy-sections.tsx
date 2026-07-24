"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

/**
 * Seções pesadas (GSAP + ScrollTrigger) que ficam bem abaixo da dobra.
 *
 * Elas são carregadas sob demanda, quando o usuário se aproxima —
 * assim o JS delas não entra na hidratação inicial, que é o que
 * segurava a pintura do hero (LCP). O placeholder reserva a mesma
 * altura, então não há deslocamento de layout (CLS = 0).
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
  placeholder,
}: {
  children: ReactNode;
  placeholder: ReactNode;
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

  return <div ref={ref}>{show ? children : placeholder}</div>;
}

export function ProjectsSection() {
  return (
    <OnApproach placeholder={<div className="h-svh w-full bg-[#0f0f0f]" />}>
      <Projects />
    </OnApproach>
  );
}

export function IntroducingSection() {
  return (
    <OnApproach
      placeholder={<div className="h-[250svh] w-full bg-[#EFEFEF]" />}
    >
      <Introducing />
    </OnApproach>
  );
}
