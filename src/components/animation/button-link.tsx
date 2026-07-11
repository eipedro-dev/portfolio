"use client";

import { useCallback, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import Arrow from "@/src/components/animation/arrow";

/**
 * Botão pill com preenchimento circular que cresce a partir do ponto
 * onde o cursor entra. Label desliza e a seta entra rotacionada.
 */
export default function ButtonLink({
  href,
  label,
  target = false,
}: {
  href: string;
  label: string;
  target?: boolean;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const ballRef = useRef<HTMLSpanElement>(null);
  const relsRef = useRef({ relX: 0, relY: 0 });

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const button = buttonRef.current;
      const ball = ballRef.current;
      if (!button || !ball) return;

      const rect = button.getBoundingClientRect();
      const isTop = e.clientY < rect.top + rect.height / 2;
      const relX = ((e.pageX - (rect.left + window.scrollX)) / rect.width) * 100;
      const relY = isTop ? 0 : 100;

      relsRef.current = { relX, relY };
      gsap.set(ball, { top: `${relY}%`, left: `${relX}%` });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    const ball = ballRef.current;
    if (!ball) return;
    const { relX, relY } = relsRef.current;
    gsap.to(ball, {
      duration: 0.6,
      top: `${relY}%`,
      left: `${relX}%`,
      ease: "power2.out",
    });
  }, []);

  return (
    <Link
      href={href}
      scroll={false}
      aria-label={label}
      target={target ? "_blank" : undefined}
      rel={target ? "noopener noreferrer" : undefined}
      className="inline-block w-fit"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group relative flex h-12 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-gray-900 px-7 shadow-[0_4px_8px_rgba(0,0,0,0.04),0_2px_3px_rgba(0,0,0,0.04)]"
      >
        <span className="z-[2] text-[13px] font-medium uppercase tracking-wide text-white transition-transform duration-[600ms] ease-[cubic-bezier(0.4,0,0.1,1)] group-hover:-translate-x-2 sm:text-[14px]">
          {label}
        </span>
        <Arrow className="absolute -right-5 z-[2] h-3.5 w-3.5 -rotate-90 fill-white transition-transform duration-[600ms] ease-[cubic-bezier(0.4,0,0.1,1)] group-hover:-translate-x-9" />
        <span
          ref={ballRef}
          className="absolute z-[1] block h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F26522] transition-[width,height] duration-[600ms] ease-[cubic-bezier(0.4,0,0.1,1)] group-hover:h-[30rem] group-hover:w-[30rem]"
        />
      </button>
    </Link>
  );
}
