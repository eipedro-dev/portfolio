"use client";

import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { site } from "../lib/site";

const LINKS = [
  { label: "Home", href: "#" },
  { label: "Sobre", href: "#" },
  { label: "Projetos", href: "#" },
  { label: "Contato", href: "#" },
];

// SVG curtain geometry (viewBox 1131 x 861, preserveAspectRatio="none")
const W = 1131;
const H = 861;
const CX = W / 2;

const OPEN_HIDDEN = `M${W},0 Q${CX},0 0,0 L0,0 L${W},0 Z`;
const OPEN_BULGE = `M${W},345 Q${CX},620 0,345 L0,0 L${W},0 Z`;
const OPEN_FULL = `M${W},${H} Q${CX},${H} 0,${H} L0,0 L${W},0 Z`;
const CLOSE_START = `M${W},0 Q${CX},0 0,0 L0,${H} L${W},${H} Z`;
const CLOSE_BULGE = `M${W},350 Q${CX},130 0,350 L0,${H} L${W},${H} Z`;
const CLOSE_HIDDEN = `M${W},${H} Q${CX},${H} 0,${H} L0,${H} L${W},${H} Z`;

export default function Header() {
  const scope = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuBgRef = useRef<SVGPathElement>(null);
  const toggleMenuRef = useRef<HTMLSpanElement>(null);
  const toggleCloseRef = useRef<HTMLSpanElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const linksColRef = useRef<HTMLDivElement>(null);
  const infoColRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({ isOpen: false, isAnimating: false });
  const splitsRef = useRef<SplitText[]>([]);

  const { contextSafe } = useGSAP(
    () => {
      gsap.registerPlugin(SplitText);

      gsap.set(menuBgRef.current, { attr: { d: OPEN_HIDDEN } });

      const links = linksColRef.current!.querySelectorAll("a");
      splitsRef.current = [...links].map((link) => {
        const split = new SplitText(link, {
          type: "chars",
          charsClass: "poppr-char",
        });
        gsap.set(split.chars, { opacity: 0, x: "150%" });
        return split;
      });

      gsap.set(infoColRef.current!.querySelectorAll("p, h3, h6"), {
        opacity: 0,
        y: 100,
      });
    },
    { scope }
  );

  const openMenu = () => {
    const menu = menuRef.current!;
    menu.style.visibility = "visible";
    menu.style.pointerEvents = "all";
    menu.setAttribute("aria-hidden", "false");
    toggleButtonRef.current!.setAttribute("aria-expanded", "true");

    gsap.to(toggleMenuRef.current, { duration: 0.25, opacity: 0, ease: "none" });
    gsap.to(toggleCloseRef.current, {
      duration: 0.25,
      opacity: 1,
      ease: "none",
      delay: 0.25,
    });

    const tl = gsap.timeline({
      onComplete: () => {
        stateRef.current.isAnimating = false;
      },
    });

    tl.to(menuBgRef.current, {
      duration: 0.5,
      attr: { d: OPEN_BULGE },
      ease: "power4.in",
    }).to(menuBgRef.current, {
      duration: 0.5,
      attr: { d: OPEN_FULL },
      ease: "power4.out",
    });

    tl.to(
      infoColRef.current!.querySelectorAll("p, h3, h6"),
      {
        duration: 0.75,
        opacity: 1,
        y: 0,
        ease: "power3.out",
        stagger: 0.075,
      },
      "-=0.35"
    );

    const chars = splitsRef.current.flatMap((s) => s.chars);

    tl.to(
      chars,
      {
        duration: 1.5,
        x: "0%",
        ease: "elastic.out(1, 0.25)",
        stagger: 0.01,
      },
      0.45
    );

    tl.to(
      chars,
      {
        duration: 0.75,
        opacity: 1,
        ease: "power2.out",
        stagger: 0.01,
      },
      0.45
    );
  };

  const closeMenu = () => {
    const menu = menuRef.current!;
    const links = linksColRef.current!.querySelectorAll("a");
    menu.setAttribute("aria-hidden", "true");
    toggleButtonRef.current!.setAttribute("aria-expanded", "false");

    gsap.set(menuBgRef.current, { attr: { d: CLOSE_START } });

    gsap.to(toggleCloseRef.current, { duration: 0.3, opacity: 0, ease: "none" });
    gsap.to(toggleMenuRef.current, {
      duration: 0.3,
      opacity: 1,
      ease: "none",
      delay: 0.25,
    });

    const tl = gsap.timeline({
      onComplete: () => {
        menu.style.pointerEvents = "none";
        menu.style.visibility = "hidden";
        gsap.set(menuBgRef.current, { attr: { d: OPEN_HIDDEN } });
        splitsRef.current.forEach((split) => {
          gsap.set(split.chars, { opacity: 0, x: "150%" });
        });
        gsap.set(links, { opacity: 1 });
        gsap.set(infoColRef.current!.querySelectorAll("p, h3, h6"), {
          opacity: 0,
          y: 100,
        });
        stateRef.current.isAnimating = false;
      },
    });

    tl.to(links, { duration: 0.3, opacity: 0 }).to(
      infoColRef.current!.querySelectorAll("p, h3, h6"),
      { duration: 0.3, opacity: 0 },
      "<"
    );

    tl.to(
      menuBgRef.current,
      { duration: 0.5, attr: { d: CLOSE_BULGE }, ease: "power3.in" },
      "<"
    ).to(menuBgRef.current, {
      duration: 0.5,
      attr: { d: CLOSE_HIDDEN },
      ease: "power3.out",
    });
  };

  const handleToggle = contextSafe(() => {
    if (stateRef.current.isAnimating) return;
    stateRef.current.isAnimating = true;
    stateRef.current.isOpen = !stateRef.current.isOpen;
    if (stateRef.current.isOpen) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  const handleLinkClick = contextSafe(() => {
    if (stateRef.current.isAnimating || !stateRef.current.isOpen) return;
    stateRef.current.isAnimating = true;
    stateRef.current.isOpen = false;
    closeMenu();
  });

  return (
    <div ref={scope} className="pointer-events-none fixed inset-0 z-50">
      {/* Top bar: wordmark + pills (stays above the menu overlay) */}
      <header className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-8 lg:px-12 lg:py-7">
        <a
          href="/"
          aria-label="Pero H — home"
          className="pointer-events-auto text-[26px] font-bold uppercase leading-none tracking-tight text-gray-900 sm:text-[34px]"
        >
          PEDRO H
        </a>

        <div className="pointer-events-auto flex items-center gap-3 sm:gap-4">
          <a
            href="#"
            className="hidden items-center rounded-full bg-white px-6 py-3.5 text-[12px] font-medium uppercase tracking-wide text-gray-900 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] sm:inline-flex"
          >
            Entre em contato
          </a>
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={handleToggle}
            aria-expanded="false"
            aria-controls="site-menu"
            className="relative inline-flex min-w-[96px] cursor-pointer items-center justify-center rounded-full bg-gray-900 px-6 py-3.5 text-[12px] font-medium uppercase tracking-wide text-white"
          >
            <span ref={toggleMenuRef}>Menu</span>
            <span
              ref={toggleCloseRef}
              className="absolute inset-0 flex items-center justify-center opacity-0"
            >
              Fechar
            </span>
          </button>
        </div>
      </header>

      {/* Menu overlay */}
      <div
        ref={menuRef}
        id="site-menu"
        aria-hidden="true"
        className="invisible pointer-events-none absolute left-0 top-0 z-10 flex h-svh w-full flex-col-reverse gap-8 p-10 pt-32 text-[#222225] lg:flex-row lg:pt-10"
      >
        {/* Morphing curtain background */}
        <svg
          className="absolute left-0 top-0 z-[-1] h-full w-full"
          viewBox="0 0 1131 861"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path ref={menuBgRef} fill="#f0eeee" d={OPEN_HIDDEN} />
        </svg>

        {/* Info column */}
        <div ref={infoColRef} className="flex flex-1 flex-col justify-end">
          <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.25rem] text-[#F26522]">
            Entre em contato
          </p>
          <h3 className="text-[clamp(1.5rem,3vw,3rem)] font-[450] leading-[1.35] tracking-[-0.02em]">
            {site.email}
          </h3>
          <h3 className="text-[clamp(1.5rem,3vw,3rem)] font-[450] leading-[1.35] tracking-[-0.02em]">
            {site.whatsappNumber}
          </h3>
          <br />
          <h6 className="text-[clamp(1rem,1.25vw,1.5rem)] font-[450] leading-[1.35] tracking-[-0.02em]">
            {site.availability.label}
          </h6>
        </div>

        {/* Links column */}
        <div
          ref={linksColRef}
          className="flex flex-[1.5] flex-col justify-end lg:flex-1"
        >
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleLinkClick}
              className="w-max text-[clamp(2.5rem,5vw,5rem)] font-bold uppercase leading-[1.35] tracking-tight text-[#222225] no-underline"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
