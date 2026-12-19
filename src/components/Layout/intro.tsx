"use client";

import { type CSSProperties, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/src/lib/site";
import { finishIntro, INTRO_ATTR } from "@/src/lib/intro";
import {
  CLOSE_BULGE,
  CLOSE_HIDDEN,
  CLOSE_START,
  CURTAIN_VIEWBOX,
} from "@/src/lib/curtain";

/** Momento (s, desde a primeira pintura) em que a saída pode começar */
const EXIT_AT = 1.2;
/** Teto da saída: se o GSAP travar, a página é liberada mesmo assim */
const EXIT_FAILSAFE_MS = 4000;

const SKIP_EVENTS = ["pointerdown", "keydown", "wheel", "touchmove"] as const;

/**
 * Introdução da primeira entrada na sessão.
 *
 * A entrada do nome é CSS puro (globals.css): começa na primeira pintura,
 * sem esperar a hidratação. Aqui fica só a saída: a cortina do menu desce,
 * o nome pousa no logo do Header e o Hero, que já estava pintado por
 * baixo, sobe para o lugar.
 */
export default function Intro() {
  const scope = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      const overlay = scope.current;
      const word = wordRef.current;
      if (!overlay || !word || !root.hasAttribute(INTRO_ATTR)) return;

      const logo = document.querySelector<HTMLElement>("[data-intro-logo]");
      const actions = document.querySelector<HTMLElement>(
        "[data-intro-actions]"
      );
      const heroBlocks = gsap.utils.toArray<HTMLElement>(
        document.querySelectorAll("[data-intro-hero]")
      );
      const [orange, dark] = overlay.querySelectorAll("path");

      // Só transform no Hero: com opacity 0 ele deixaria de contar p/ o LCP
      gsap.set(heroBlocks, { y: 56 });

      let failsafe = 0;

      const finish = () => {
        // O nome pousou no lugar exato do logo: a troca não é perceptível
        window.clearTimeout(failsafe);
        tl.kill();
        finishIntro();
        gsap.set([actions, ...heroBlocks].filter(Boolean), {
          clearProps: "transform,opacity,visibility",
        });
      };

      // Medido só no início da saída, com a fonte e o layout já estáveis
      const flip = () => {
        const from = word.getBoundingClientRect();
        const to = logo?.getBoundingClientRect() ?? from;
        return {
          x: to.left - from.left,
          y: to.top - from.top,
          scale: to.width / from.width,
        };
      };

      const tl = gsap.timeline({
        paused: true,
        onStart: () => {
          root.setAttribute(INTRO_ATTR, "exit");
          failsafe = window.setTimeout(finish, EXIT_FAILSAFE_MS);
        },
        onComplete: finish,
      });

      const drop = (path: SVGPathElement, at: number) =>
        tl
          .to(
            path,
            { duration: 0.45, attr: { d: CLOSE_BULGE }, ease: "power3.in" },
            at
          )
          .to(
            path,
            { duration: 0.45, attr: { d: CLOSE_HIDDEN }, ease: "power3.out" },
            at + 0.45
          );

      tl.to(".intro-meta", { duration: 0.25, opacity: 0, ease: "none" }, 0);
      drop(dark, 0);
      drop(orange, 0.12);

      tl.to(
        word,
        {
          duration: 0.95,
          x: () => flip().x,
          y: () => flip().y,
          scale: () => flip().scale,
          ease: "power4.inOut",
        },
        0.05
      );
      // Escurece ao cruzar a borda da cortina, para ler sobre o Hero claro
      tl.to(word, { duration: 0.15, color: "#111827", ease: "none" }, 0.42);

      tl.to(
        heroBlocks,
        { duration: 0.7, y: 0, ease: "power3.out", stagger: 0.08 },
        0.55
      );
      if (actions) {
        tl.fromTo(
          actions,
          { autoAlpha: 0, y: -20 },
          { duration: 0.5, autoAlpha: 1, y: 0, ease: "power3.out" },
          0.6
        );
      }
      // Libera a página assim que a cortina sai da frente
      tl.set(overlay, { pointerEvents: "none" }, 0.75);

      // Desconta o tempo que a hidratação já consumiu da entrada em CSS
      const played = word.getAnimations({ subtree: true })[0]?.currentTime;
      const elapsed = typeof played === "number" ? played / 1000 : EXIT_AT;
      const wait = gsap.delayedCall(Math.max(0, EXIT_AT - elapsed), () =>
        tl.play()
      );

      const skip = () => {
        wait.kill();
        tl.timeScale(1.75).play();
      };
      SKIP_EVENTS.forEach((type) =>
        window.addEventListener(type, skip, { once: true, passive: true })
      );

      return () => {
        window.clearTimeout(failsafe);
        SKIP_EVENTS.forEach((type) => window.removeEventListener(type, skip));
      };
    },
    { scope }
  );

  return (
    <div
      ref={scope}
      aria-hidden="true"
      className="intro fixed inset-0 z-[90] overflow-hidden text-white"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={CURTAIN_VIEWBOX}
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path fill="#F26522" d={CLOSE_START} />
        <path fill="#111111" d={CLOSE_START} />
      </svg>

      <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-center px-5 sm:px-8 lg:px-12">
        {/* Mesma fonte, peso e tracking do logo do Header: só a escala muda */}
        <span
          ref={wordRef}
          className="flex w-fit origin-top-left whitespace-pre text-[clamp(4rem,21vw,20rem)] font-bold uppercase leading-none tracking-tight will-change-transform"
        >
          {[...site.brand].map((char, i) => (
            <span key={i} className="overflow-hidden">
              <span
                className="intro-char block"
                style={{ "--i": i } as CSSProperties}
              >
                {char}
              </span>
            </span>
          ))}
        </span>

        <div className="intro-meta absolute inset-x-5 bottom-8 sm:inset-x-8 lg:inset-x-12 lg:bottom-12">
          <span className="intro-line block h-px origin-left bg-[#F26522]" />
          <div className="intro-caption mt-4 flex justify-between gap-6 text-[12px] font-medium tracking-wide text-white/70 sm:text-[14px]">
            <span>{site.role}</span>
            <span>{site.city}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
