"use client";

import {
  Children,
  type CSSProperties,
  type ReactNode,
  useRef,
} from "react";
import clsx from "clsx";
import useIntersected from "@/src/hooks/use-intersected";

/**
 * Revela cada filho de baixo para cima (translateY + skew) com stagger,
 * quando entra na viewport. `isFooter` adiciona fade e stagger mais lento.
 *
 * Cada linha do título deve ser um filho direto (ex.: vários <span className="block">).
 */
export default function AppearTitle({
  children,
  isFooter = false,
  className,
}: {
  children: ReactNode;
  isFooter?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const intersected = useIntersected(ref);

  if (isFooter) {
    return (
      <div
        ref={ref}
        className={clsx(
          "appear-title-footer",
          intersected && "at-visible",
          className
        )}
      >
        {Children.map(children, (child, i) => (
          <div style={{ "--i": i } as CSSProperties}>{child}</div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={clsx(
        "appear-title overflow-hidden",
        intersected && "at-visible",
        className
      )}
    >
      {Children.map(children, (child, i) => (
        <div
          className="overflow-hidden"
          style={{ "--i": i + 1 } as CSSProperties}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
