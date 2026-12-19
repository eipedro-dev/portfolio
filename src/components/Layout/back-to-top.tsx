"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

/**
 * Botão circular que leva ao topo: na home faz scroll suave até o topo;
 * em outras páginas navega para a home (passando pela transição de página).
 */
export default function BackToTop() {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      aria-label="Voltar ao topo"
      onClick={(e) => {
        if (pathname === "/") {
          e.preventDefault();
          const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        }
      }}
      className="group relative flex h-11 w-11 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gray-900 text-white transition-colors duration-300 hover:bg-[#F26522]"
    >
      <ArrowUp
        size={16}
        aria-hidden="true"
        className="transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-8"
      />
      <ArrowUp
        size={16}
        aria-hidden="true"
        className="absolute translate-y-8 transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:translate-y-0"
      />
    </Link>
  );
}
