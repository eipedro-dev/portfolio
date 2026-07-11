import { type ReactNode } from "react";
import clsx from "clsx";

/**
 * Link com underline ondulado (SVG 300% de largura) que desliza
 * de um lado para o outro no hover — port do footer do giats
 * (efeito Codrops "link graphic slide").
 */
export default function WaveLink({
  href,
  children,
  className,
  target = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  target?: boolean;
}) {
  return (
    <a
      href={href}
      target={target ? "_blank" : undefined}
      rel={target ? "noopener noreferrer" : undefined}
      className={clsx("wave-link", className)}
    >
      <span>{children}</span>
      <svg
        className="wave-link-graphic"
        width="300%"
        height="100%"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,56.5c0,0,298.666,0,399.333,0C448.336,56.5,513.994,46,597,46c77.327,0,135,10.5,200.999,10.5c95.996,0,402.001,0,402.001,0" />
      </svg>
    </a>
  );
}
