"use client";

import { useRef } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * Marquee infinito de texto. Itens alternados podem usar contorno
 * (stroke) em vez de preenchimento.
 */
export default function InfiniteText({
  text,
  length = 6,
  className,
  hasStroke = true,
}: {
  text: string;
  length?: number;
  className?: string;
  hasStroke?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || container.children.length === 0) return;

      const containerWidth = container.getBoundingClientRect().width;
      const itemWidth = container.children[0].getBoundingClientRect().width;
      const initialOffset = ((2 * itemWidth) / containerWidth) * 100 * -1;

      gsap.set(container, { xPercent: initialOffset });
      gsap.to(container, {
        ease: "none",
        duration: 5,
        xPercent: 0,
        repeat: -1,
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative flex h-full items-center whitespace-nowrap text-center"
    >
      {Array.from({ length }, (_, index) => (
        <div
          key={`${index}-${text}`}
          className={clsx(
            "relative flex-[0_0_33%] leading-none",
            index % 2 === 0 &&
              hasStroke &&
              "text-transparent [-webkit-text-stroke:1.5px_rgba(17,24,39,0.25)]"
          )}
        >
          <span
            className={clsx(
              "relative z-[1] inline-block text-[4vw] font-bold uppercase tracking-tight sm:text-[2.5vw]",
              className
            )}
          >
            {text}
          </span>
        </div>
      ))}
    </div>
  );
}
