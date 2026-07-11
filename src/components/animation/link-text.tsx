"use client";

import { type ReactNode, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * Link com seta que entra deslizando (rotacionando) e texto que se
 * desloca no hover. Offsets em `em` escalam com o tamanho da fonte.
 * `hovered` permite controle externo; sem ele, o hover do link controla.
 */
export default function LinkText({
  children,
  href,
  title,
  svgX = "1.1em",
  spanX = "1.3em",
  className,
  hovered,
  target = false,
}: {
  children: ReactNode;
  href: string;
  title: string;
  svgX?: number | string;
  spanX?: number | string;
  className?: string;
  hovered?: boolean;
  target?: boolean;
}) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  const [internalHover, setInternalHover] = useState(false);

  const isHovered = hovered ?? internalHover;

  useGSAP(
    () => {
      gsap.to(svgRef.current, {
        ease: "power2.out",
        duration: 0.25,
        x: isHovered ? svgX : 0,
        autoAlpha: isHovered ? 1 : 0,
        rotation: isHovered ? -150 : -90,
      });
      gsap.to(spanRef.current, {
        ease: "power2.out",
        duration: 0.25,
        x: isHovered ? spanX : 0,
      });
    },
    { scope: linkRef, dependencies: [isHovered, svgX, spanX] }
  );

  return (
    <Link
      ref={linkRef}
      href={href}
      scroll={false}
      aria-label={`Go ${title}`}
      target={target ? "_blank" : undefined}
      rel={target ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setInternalHover(true)}
      onMouseLeave={() => setInternalHover(false)}
      className={clsx("relative block", className)}
    >
      <div className="relative">
        <svg
          ref={svgRef}
          viewBox="0 0 26 27"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="absolute -left-[0.9em] top-1/2 h-[0.7em] w-[0.7em] -translate-y-1/2 -rotate-90 fill-current opacity-0"
        >
          <path d="M23.2338 12.28L14.7538 20.8V0.239998H11.3538V20.76L2.87375 12.28L0.59375 14.56L13.0738 27L25.5138 14.56L23.2338 12.28Z" />
        </svg>
        <span ref={spanRef} className="relative inline-block">
          <span className="inline-block">{children}</span>
        </span>
      </div>
    </Link>
  );
}
