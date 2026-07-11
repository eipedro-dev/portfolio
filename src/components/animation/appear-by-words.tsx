"use client";

import { type ReactNode, useRef } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import useIntersected from "@/src/hooks/use-intersected";

/**
 * Revela o texto caractere por caractere (fade + subida) quando
 * o elemento entra na viewport. Re-anima ao sair e voltar.
 */
export default function AppearByWords({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const intersected = useIntersected(ref);

  useGSAP(
    () => {
      gsap.registerPlugin(SplitText);
      const split = new SplitText(ref.current, {
        type: "chars",
        charsClass: "abw-char",
      });
      split.chars.forEach((char, i) => {
        (char as HTMLElement).style.setProperty("--i", String(i));
      });
      return () => split.revert();
    },
    { scope: ref }
  );

  return (
    <span
      ref={ref}
      className={clsx("abw inline-block", intersected && "abw-visible", className)}
    >
      {children}
    </span>
  );
}
