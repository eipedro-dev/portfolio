"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { site, whatsappUrl } from "@/src/lib/site";
import {
  CLOSE_BULGE,
  CLOSE_HIDDEN,
  CLOSE_START,
  CURTAIN_VIEWBOX,
  OPEN_BULGE,
  OPEN_FULL,
  OPEN_HIDDEN,
} from "@/src/lib/curtain";
import LinkText from "@/src/components/animation/link-text";
import WaveLink from "@/src/components/animation/wave-link";

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <SocialIcon>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </SocialIcon>
  );
}

function GithubIcon() {
  return (
    <SocialIcon>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </SocialIcon>
  );
}

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pedro-henrique-j-dev/",
    icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/eipedro-dev",
    icon: GithubIcon,
  },
];

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Serviços", href: "/services" },
  { label: "Projetos", href: "/projetos" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const pathname = usePathname();
  const scope = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuBgRef = useRef<SVGPathElement>(null);
  const toggleMenuRef = useRef<HTMLSpanElement>(null);
  const toggleCloseRef = useRef<HTMLSpanElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const linksColRef = useRef<HTMLDivElement>(null);
  const infoColRef = useRef<HTMLDivElement>(null);
  const contactBallRef = useRef<HTMLSpanElement>(null);
  const contactRelsRef = useRef({ relX: 0, relY: 0 });

  const stateRef = useRef({ isOpen: false, isAnimating: false });
  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const splitsRef = useRef<SplitText[]>([]);

  const { contextSafe } = useGSAP(
    () => {
      gsap.registerPlugin(SplitText);

      gsap.set(menuBgRef.current, { attr: { d: OPEN_HIDDEN } });

      const labels = linksColRef.current!.querySelectorAll(".menu-link-label");
      splitsRef.current = [...labels].map((label) => {
        const split = new SplitText(label, {
          type: "chars",
          charsClass: "poppr-char",
        });
        gsap.set(split.chars, { opacity: 0, x: "150%" });
        return split;
      });

      gsap.set(infoColRef.current!.querySelectorAll("p, h3, h6, .menu-social"), {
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

    const tl = gsap.timeline();
    openTlRef.current = tl;

    tl.to(menuBgRef.current, {
      duration: 0.5,
      attr: { d: OPEN_BULGE },
      ease: "power4.in",
    }).to(menuBgRef.current, {
      duration: 0.5,
      attr: { d: OPEN_FULL },
      ease: "power4.out",
      // Cortina no lugar: já dá para fechar, sem esperar o elástico das letras
      onComplete: () => {
        stateRef.current.isAnimating = false;
      },
    });

    tl.to(
      infoColRef.current!.querySelectorAll("p, h3, h6, .menu-social"),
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
    openTlRef.current?.kill();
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
        gsap.set(infoColRef.current!.querySelectorAll("p, h3, h6, .menu-social"), {
          opacity: 0,
          y: 100,
        });
        stateRef.current.isAnimating = false;
      },
    });

    tl.to(links, { duration: 0.3, opacity: 0 }).to(
      infoColRef.current!.querySelectorAll("p, h3, h6, .menu-social"),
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

  // contextSafe é aplicado no evento (e não no render) para registrar os
  // tweens no contexto sem ler refs durante a renderização.
  const handleToggle = () => {
    if (stateRef.current.isAnimating) return;
    stateRef.current.isAnimating = true;
    stateRef.current.isOpen = !stateRef.current.isOpen;
    contextSafe(stateRef.current.isOpen ? openMenu : closeMenu)();
  };

  const handleLinkClick = () => {
    if (stateRef.current.isAnimating || !stateRef.current.isOpen) return;
    handleToggle();
  };

  // Esc fecha o menu e devolve o foco ao botão que o abriu
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Escape" || !stateRef.current.isOpen) return;
    if (stateRef.current.isAnimating) return;
    handleToggle();
    toggleButtonRef.current?.focus();
  };

  // Ao trocar de rota (enquanto a transição de página cobre a tela),
  // fecha o menu instantaneamente para a página nova chegar limpa.
  useEffect(() => {
    if (!stateRef.current.isOpen && !stateRef.current.isAnimating) return;

    const menu = menuRef.current;
    if (!menu) return;

    openTlRef.current?.kill();
    gsap.killTweensOf([
      menuBgRef.current,
      toggleMenuRef.current,
      toggleCloseRef.current,
      ...splitsRef.current.flatMap((s) => s.chars),
    ]);

    menu.style.pointerEvents = "none";
    menu.style.visibility = "hidden";
    menu.setAttribute("aria-hidden", "true");
    toggleButtonRef.current?.setAttribute("aria-expanded", "false");

    gsap.set(menuBgRef.current, { attr: { d: OPEN_HIDDEN } });
    splitsRef.current.forEach((split) => {
      gsap.set(split.chars, { opacity: 0, x: "150%" });
    });
    gsap.set(linksColRef.current!.querySelectorAll("a"), { opacity: 1 });
    gsap.set(infoColRef.current!.querySelectorAll("p, h3, h6, .menu-social"), {
      opacity: 0,
      y: 100,
    });
    gsap.set(toggleMenuRef.current, { opacity: 1 });
    gsap.set(toggleCloseRef.current, { opacity: 0 });

    stateRef.current.isOpen = false;
    stateRef.current.isAnimating = false;
  }, [pathname]);

  // O logo fica branco enquanto uma seção escura (data-dark) passa atrás dele.
  // A área observada é só a faixa da tela na altura do logo.
  useEffect(() => {
    const bar = barRef.current;
    const under = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          entry.isIntersecting
            ? under.add(entry.target)
            : under.delete(entry.target)
        );
        bar?.toggleAttribute("data-on-dark", under.size > 0);
      },
      { rootMargin: "-5% 0px -94% 0px" }
    );

    bar?.removeAttribute("data-on-dark");
    document
      .querySelectorAll("[data-dark]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // Preenchimento do "Entre em contato" nasce do ponto de entrada do cursor
  const handleContactEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const pill = e.currentTarget;
    const ball = contactBallRef.current;
    if (!ball) return;

    const rect = pill.getBoundingClientRect();
    const isTop = e.clientY < rect.top + rect.height / 2;
    const relX = ((e.pageX - (rect.left + window.scrollX)) / rect.width) * 100;
    const relY = isTop ? 0 : 100;

    contactRelsRef.current = { relX, relY };
    contextSafe(() =>
      gsap.set(ball, { top: `${relY}%`, left: `${relX}%` })
    )();
  };

  const handleContactLeave = () => {
    const ball = contactBallRef.current;
    if (!ball) return;
    const { relX, relY } = contactRelsRef.current;
    contextSafe(() =>
      gsap.to(ball, {
        duration: 0.6,
        top: `${relY}%`,
        left: `${relX}%`,
        ease: "power2.out",
      })
    )();
  };

  return (
    <div
      ref={scope}
      onKeyDown={handleKeyDown}
      className="pointer-events-none fixed inset-0 z-50"
    >
      {/* Top bar: wordmark + pills (stays above the menu overlay) */}
      <header
        ref={barRef}
        className="group/bar absolute left-0 right-0 top-0 z-20 py-5 lg:py-7"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            data-intro-logo
            aria-label="Pedro H — home"
            className="pointer-events-auto text-[26px] font-bold uppercase leading-none tracking-tight text-gray-900 transition-colors duration-300 group-[[data-on-dark]:not(:has([aria-expanded=true]))]/bar:text-white sm:text-[34px]"
          >
            PEDRO H
          </Link>

          <div
            data-intro-actions
            className="pointer-events-auto flex items-center gap-3 sm:gap-4"
          >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={handleContactEnter}
            onMouseLeave={handleContactLeave}
            className="group relative hidden items-center overflow-hidden rounded-full bg-white px-6 py-3.5 text-[12px] font-medium uppercase tracking-wide text-gray-900 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] sm:inline-flex"
          >
            <span className="z-[2] transition-colors duration-[600ms] ease-[cubic-bezier(0.4,0,0.1,1)] group-hover:text-white">
              Entre em contato
            </span>
            <span
              ref={contactBallRef}
              className="absolute z-[1] block h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F26522] transition-[width,height] duration-[600ms] ease-[cubic-bezier(0.4,0,0.1,1)] group-hover:h-[22rem] group-hover:w-[22rem]"
            />
          </a>
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={handleToggle}
            aria-expanded="false"
            aria-controls="site-menu"
            className="group relative inline-flex min-w-[96px] cursor-pointer items-center justify-center rounded-full bg-gray-900 px-6 py-3.5 text-[12px] font-medium uppercase tracking-wide text-white"
          >
            {/* Camada "Menu" com flip 3D no hover */}
            <span ref={toggleMenuRef} className="block [perspective:400px]">
              <span className="relative flex flex-col items-center justify-center transition-transform duration-[450ms] ease-[cubic-bezier(0.4,0,0.1,1)] [transform-style:preserve-3d] group-hover:[transform:rotateX(90deg)]">
                <span className="transition-all duration-[450ms] ease-[cubic-bezier(0.4,0,0.1,1)] group-hover:-translate-y-full group-hover:opacity-0">
                  Menu
                </span>
                <span
                  aria-hidden="true"
                  className="absolute origin-bottom opacity-0 transition-all duration-[450ms] ease-[cubic-bezier(0.4,0,0.1,1)] [transform:rotateX(-90deg)_translateY(50%)] group-hover:opacity-100"
                >
                  Menu
                </span>
              </span>
            </span>
            <span
              ref={toggleCloseRef}
              className="absolute inset-0 flex items-center justify-center opacity-0"
            >
              Fechar
            </span>
          </button>
          </div>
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
          viewBox={CURTAIN_VIEWBOX}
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
            <WaveLink href={`mailto:${site.email}`}>{site.email}</WaveLink>
          </h3>
          <h3 className="mt-2 text-[clamp(1.5rem,3vw,3rem)] font-[450] leading-[1.35] tracking-[-0.02em]">
            <WaveLink href={whatsappUrl} target>
              {site.whatsappNumber}
            </WaveLink>
          </h3>
          <br />
          <div className="menu-social mb-4 flex gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-1 text-[17px] font-medium text-[#222225] transition-colors duration-300 hover:text-[#F26522]"
              >
                <social.icon />
                {social.label}
              </a>
            ))}
          </div>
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
            <div key={link.label} onClick={handleLinkClick} className="w-max">
              <LinkText
                href={link.href}
                title={link.label}
                className="text-[clamp(2.5rem,5vw,5rem)] font-bold uppercase leading-[1.35] tracking-tight text-[#222225] no-underline"
              >
                <span className="menu-link-label inline-block">
                  {link.label}
                </span>
              </LinkText>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
