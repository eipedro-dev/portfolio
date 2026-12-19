"use client";

import { type ReactNode, useRef } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * Palavras se montam em 3D (profundidade + rotação aleatórias) conforme
 * o scroll avança (scrub). Passe `trigger` (seletor de uma section alta)
 * para controlar o trecho de scroll; sem ele, usa o próprio elemento.
 */
export default function TextOpacity({
  children,
  trigger,
  className,
}: {
  children: ReactNode;
  trigger?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger, SplitText);

      // Exposição p/ depuração no DevTools (apenas em desenvolvimento)
      if (process.env.NODE_ENV === "development") {
        (window as unknown as Record<string, unknown>).gsap = gsap;
        (window as unknown as Record<string, unknown>).ScrollTrigger =
          ScrollTrigger;
      }

      const element = containerRef.current;
      if (!element) return;

      // Resolve o seletor contra o document — dentro de um gsap.context
      // com `scope`, strings passadas ao ScrollTrigger seriam buscadas
      // DENTRO do scope (e o trigger costuma ser um ancestral).
      const triggerEl = (trigger && document.querySelector(trigger)) || null;

      // Acessibilidade: com movimento reduzido o texto fica como está, legível.
      // O matchMedia acompanha a preferência se ela mudar com a página aberta.
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const split = new SplitText(element, { type: "words" });

        split.words.forEach((word) => gsap.set(word, { opacity: 0 }));

        gsap.fromTo(
          split.words,
          {
            willChange: "opacity, transform",
            z: () => gsap.utils.random(500, 950),
            opacity: 0,
            xPercent: () => gsap.utils.random(-100, 100),
            yPercent: () => gsap.utils.random(-10, 10),
            rotationX: () => gsap.utils.random(-90, 90),
          },
          {
            ease: "expo",
            opacity: 1,
            rotationX: 0,
            rotationY: 0,
            xPercent: 0,
            yPercent: 0,
            z: 0,
            scrollTrigger: {
              trigger: triggerEl ?? element,
              start: triggerEl ? "top top" : "top 85%",
              end: triggerEl ? "bottom bottom" : "bottom 55%",
              scrub: true,
              invalidateOnRefresh: true,
            },
            stagger: {
              each: 0.006,
              from: "random",
            },
          }
        );

        return () => split.revert();
      });
    },
    { scope: containerRef, dependencies: [trigger] }
  );

  return (
    <div
      ref={containerRef}
      className={clsx("w-full lg:w-[63%] [perspective:1000px]", className)}
    >
      {children}
    </div>
  );
}
