"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";

const PATH_1 =
  "M227.549 1818.76C227.549 1818.76 406.016 2207.75 569.049 2130.26C843.431 1999.85 -264.104 1002.3 227.549 876.262C552.918 792.849 773.647 2456.11 1342.05 2130.26C1885.43 1818.76 14.9644 455.772 760.548 137.262C1342.05 -111.152 1663.5 2266.35 2209.55 1972.76C2755.6 1679.18 1536.63 384.467 1826.55 137.262C2013.5 -22.1463 2209.55 381.262 2209.55 381.262";
const PATH_2 =
  "M1661.28 2255.51C1661.28 2255.51 2311.09 1960.37 2111.78 1817.01C1944.47 1696.67 718.456 2870.17 499.781 2255.51C308.969 1719.17 2457.51 1613.83 2111.78 963.512C1766.05 313.198 427.949 2195.17 132.281 1455.51C-155.219 736.292 2014.78 891.514 1708.78 252.012C1437.81 -314.29 369.471 909.169 132.281 566.512C18.1772 401.672 244.781 193.012 244.781 193.012";

export default function PageTransition() {
  const svgRef = useRef<SVGSVGElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const isTransitioning = useRef(false);
  const pendingHref = useRef<string | null>(null);

  const getPaths = () =>
    Array.from(svgRef.current?.querySelectorAll("path") ?? []);

  // Prepara os traços: escondidos no comprimento exato de cada path
  useEffect(() => {
    getPaths().forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
    });
  }, []);

  // Desenha os traços cobrindo a tela (saída da página atual)
  const leave = () =>
    new Promise<void>((resolve) => {
      const tween = gsap.timeline({ onComplete: () => resolve() });
      getPaths().forEach((path) => {
        tween.to(
          path,
          {
            strokeDashoffset: 0,
            attr: { "stroke-width": 700 },
            duration: 1,
            ease: "power1.inOut",
          },
          0
        );
      });
    });

  // Continua o desenho para fora, revelando a página nova
  const enter = () =>
    new Promise<void>((resolve) => {
      const tween = gsap.timeline({ onComplete: () => resolve() });
      getPaths().forEach((path) => {
        const length = path.getTotalLength();
        tween.to(
          path,
          {
            strokeDashoffset: -length,
            attr: { "stroke-width": 200 },
            duration: 1,
            ease: "power1.inOut",
            onComplete: () => {
              gsap.set(path, { strokeDashoffset: length });
            },
          },
          0
        );
      });
    });

  // Intercepta cliques em links internos (fase de captura, antes do next/link)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;

      const anchor = (e.target as Element | null)?.closest?.("a");
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      )
        return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      // Mesma rota: só evita reload desnecessário (âncoras seguem o fluxo normal)
      if (url.pathname === window.location.pathname) {
        if (!url.hash) e.preventDefault();
        return;
      }

      // Acessibilidade: sem animação, navegação padrão
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;

      e.preventDefault();
      if (isTransitioning.current) return;

      isTransitioning.current = true;
      const target = url.pathname + url.search + url.hash;
      leave().then(() => {
        pendingHref.current = target;
        router.push(target);
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // Rota nova renderizou: tira os traços de cena
  useEffect(() => {
    if (!pendingHref.current) return;
    pendingHref.current = null;
    enter().then(() => {
      isTransitioning.current = false;
    });
  }, [pathname]);

  return (
    <div
      className="pointer-events-none fixed left-1/2 top-1/2 z-[100] h-full w-full -translate-x-1/2 -translate-y-1/2 scale-150"
      aria-hidden="true"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 2453 2535"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d={PATH_1}
          stroke="var(--transition-stroke-1)"
          strokeWidth="200"
          strokeLinecap="round"
          style={{ strokeDasharray: 99999, strokeDashoffset: 99999 }}
        />
        <path
          d={PATH_2}
          stroke="var(--transition-stroke-2)"
          strokeWidth="200"
          strokeLinecap="round"
          style={{ strokeDasharray: 99999, strokeDashoffset: 99999 }}
        />
      </svg>
    </div>
  );
}
