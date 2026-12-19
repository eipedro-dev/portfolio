"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import AppearByWords from "@/src/components/animation/appear-by-words";
import SectionBadge from "@/src/components/section-badge";
import type { ProjectSlide } from "@/src/lib/project-assets";

/**
 * URL otimizada pelo mesmo endpoint do next/image — evita baixar os
 * originais de 4000px+ nos slides criados imperativamente pelo GSAP.
 */
function optimized(src: string, width: number, quality = 75) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`;
}

/** Largura candidata mais próxima da viewport (breakpoints do Next) */
function pickWidth() {
  const target = (window.innerWidth || 1080) * (window.devicePixelRatio || 1);
  return [640, 750, 828, 1080, 1200, 1920, 2048, 3840].find((w) => w >= target) ?? 3840;
}

function createMediaElement({ title, cover }: ProjectSlide) {
  if (!cover) {
    const typographic = document.createElement("div");
    typographic.className = "cover-type";
    typographic.setAttribute("aria-hidden", "true");
    const name = document.createElement("span");
    name.textContent = title;
    typographic.append(name);
    return typographic;
  }
  if (cover.type === "video") {
    const video = document.createElement("video");
    video.src = cover.src;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-hidden", "true");
    video.className = "absolute inset-0 h-full w-full object-cover";
    return video;
  }
  const img = document.createElement("img");
  img.src = optimized(cover.src, pickWidth());
  img.alt = title;
  img.decoding = "async";
  img.className = "absolute inset-0 h-full w-full object-cover";
  return img;
}

export default function Projects({ slides }: { slides: ProjectSlide[] }) {
  const scope = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const indicesRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const goToRef = useRef<(index: number) => void>(() => {});
  // Só para o link e os indicadores: a mídia e o título são do GSAP
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger, SplitText);

      const mediaContainer = mediaRef.current;
      const titleContainer = titleRef.current;
      const indicesContainer = indicesRef.current;
      const progressBar = progressRef.current;
      if (!mediaContainer || !titleContainer || !indicesContainer || !progressBar)
        return;

      let activeSlide = 0;
      let currentSplit: SplitText | null = null;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      function setTitle(index: number, animate: boolean) {
        if (currentSplit) {
          currentSplit.revert();
          currentSplit = null;
        }

        const label = document.createElement("p");
        label.className =
          "mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-white/70";
        label.textContent = `${String(index + 1).padStart(2, "0")} — ${slides[index].title}`;

        const title = document.createElement("h3");
        title.className =
          "text-[clamp(1.6rem,4vw,3rem)] font-medium leading-[1.2] tracking-[-0.02em] text-white";
        title.textContent = slides[index].tagline;

        titleContainer!.replaceChildren(label, title);

        if (!animate) return;

        currentSplit = new SplitText(title, {
          type: "lines",
          linesClass: "line",
          mask: "lines",
        });

        gsap.set(currentSplit.lines, { yPercent: 100, opacity: 0 });
        gsap.to(currentSplit.lines, {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
        });
        gsap.from(label, {
          autoAlpha: 0,
          y: 10,
          duration: 0.5,
          ease: "power2.out",
        });
      }

      function showMedia(index: number, animate: boolean) {
        const media = createMediaElement(slides[index]);
        mediaContainer!.appendChild(media);

        if (animate) {
          gsap.set(media, { opacity: 0, scale: 1.1 });
          gsap.to(media, { opacity: 1, duration: 0.5, ease: "power2.out" });
          gsap.to(media, { scale: 1, duration: 1, ease: "power2.out" });
        }

        while (mediaContainer!.children.length > 3) {
          mediaContainer!.firstElementChild!.remove();
        }
      }

      function animateIndicators(index: number) {
        const indicators = indicesContainer!.querySelectorAll("button");
        indicators.forEach((indicator, i) => {
          const marker = indicator.querySelector(".marker");
          const idx = indicator.querySelector(".index");
          gsap.to(idx, {
            opacity: i === index ? 1 : 0.5,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(marker, {
            scaleX: i === index ? 1 : 0,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      }

      function showSlide(index: number, animate: boolean) {
        activeSlide = index;
        setActive(index);
        showMedia(index, animate);
        setTitle(index, animate);
        animateIndicators(index);
      }

      // Initial state: first slide, no entrance animation
      showSlide(0, false);

      // Sem pin nem scroll: os indicadores trocam o slide direto
      if (reduced) {
        const setProgress = (index: number) =>
          gsap.set(progressBar, { scaleY: (index + 1) / slides.length });
        setProgress(0);
        goToRef.current = (index) => {
          if (index === activeSlide) return;
          showSlide(index, false);
          setProgress(index);
        };
        return;
      }

      const pinDistance = window.innerHeight * slides.length;

      const trigger = ScrollTrigger.create({
        trigger: scope.current!.querySelector(".projects-slider"),
        start: "top top",
        end: `+=${pinDistance}px`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        // Medido antes dos triggers das seções abaixo, mesmo criado depois
        refreshPriority: 1,
        onUpdate: (self) => {
          gsap.set(progressBar, { scaleY: self.progress });

          const currentSlide = Math.min(
            Math.floor(self.progress * slides.length),
            slides.length - 1
          );

          if (activeSlide !== currentSlide) showSlide(currentSlide, true);
        },
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      // Leva o scroll ao meio do trecho do slide; a troca vem do onUpdate
      goToRef.current = (index) => {
        const { start, end } = trigger;
        window.scrollTo({
          top: start + ((index + 0.5) / slides.length) * (end - start),
          behavior: "smooth",
        });
      };
    },
    { scope }
  );

  return (
    <section ref={scope} className="bg-white">
      {/* Fullscreen scroll slider */}
      <div className="projects-slider relative h-svh w-full overflow-hidden bg-[#0f0f0f]">
        {/* Media stack */}
        <div ref={mediaRef} className="absolute inset-0" />
        {/* Dark overlay for legibility (mais denso do lado do texto) */}
        <div className="pointer-events-none absolute inset-0 bg-black/35" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/85 via-black/60 via-50% to-transparent lg:bg-linear-to-r lg:from-black/90 lg:via-black/65 lg:to-90%" />

        {/* Section header — fixo durante todo o pin do slider */}
        <div className="pointer-events-none absolute left-0 top-20 z-10 w-full px-5 sm:px-8 lg:left-12 lg:top-28 lg:w-auto lg:px-0">
          <SectionBadge
            number="3"
            label="Projetos em destaque"
            variant="dark"
            className="mb-4"
          />
          <h2 className="text-[clamp(1.4rem,2.6vw,2.3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-white">
            <AppearByWords>Meus projetos</AppearByWords>
          </h2>
        </div>

        {/* Title */}
        <div className="absolute left-0 top-52 w-full px-5 sm:px-8 lg:left-12 lg:top-1/2 lg:w-1/2 lg:-translate-y-1/2 lg:px-0">
          <div ref={titleRef} />
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-[14px] font-medium">
            <Link
              href={`/projetos/${slides[active].slug}`}
              aria-label={`Ver projeto ${slides[active].title}`}
              className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-gray-900"
            >
              Ver projeto
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F26522] text-white transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
            <Link
              href="/projetos"
              className="text-white underline decoration-white/40 underline-offset-4 transition-colors duration-300 hover:decoration-white"
            >
              Todos os projetos
            </Link>
          </div>
        </div>

        {/* Indicator */}
        <div className="absolute bottom-8 right-5 sm:right-8 lg:bottom-auto lg:right-12 lg:top-1/2 lg:-translate-y-1/2">
          <div ref={indicesRef} className="flex flex-col py-2 pr-5">
            {slides.map((slide, i) => (
              <button
                key={slide.slug}
                type="button"
                onClick={() => goToRef.current(i)}
                aria-label={`Ir para ${slide.title}`}
                aria-current={i === active}
                className="flex cursor-pointer items-center gap-4 py-2 text-[13px] text-white"
              >
                <span className="marker h-px w-3 origin-right scale-x-0 bg-white" />
                <span className="index flex w-5 justify-end">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
          {/* Progress bar */}
          <div className="absolute right-0 top-0 h-full w-px bg-white/35">
            <div
              ref={progressRef}
              className="absolute left-1/2 top-0 h-full w-[3px] origin-top -translate-x-1/2 scale-y-0 bg-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
