"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import AppearByWords from "@/src/components/animation/appear-by-words";
import SectionBadge from "@/src/components/section-badge";

type Slide = {
  name: string;
  title: string;
  type: "video" | "image";
  src: string;
};

const SLIDES: Slide[] = [
  {
    name: "Dashboard Tasked",
    title: "Dashboard de gestão de projetos e tarefas.",
    type: "image",
    src: "/projetos/design/mockup-DashboardTasked.webp",
  },
  {
    name: "Marcos Paulo",
    title: "Portfólio de fotógrafo com galeria elegante e responsiva.",
    type: "image",
    src: "/projetos/marcosFotografo/mockup-MarcosP.webp",
  },
  {
    name: "Donna Coffee",
    title: "Site de cafeteria com história, cardápio e reserva de mesas.",
    type: "image",
    src: "/projetos/donnacoffee/mockup-DonnaCoffe.webp",
  },
];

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

function createMediaElement(slide: Slide, index: number) {
  if (slide.type === "video") {
    const video = document.createElement("video");
    video.src = slide.src;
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
  img.src = optimized(slide.src, pickWidth());
  img.alt = `${slide.name} — slide ${index + 1}`;
  img.decoding = "async";
  img.className = "absolute inset-0 h-full w-full object-cover";
  return img;
}

export default function Projects() {
  const scope = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const indicesRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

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

        titleContainer!.innerHTML = `<p class="mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-white/70">${String(index + 1).padStart(2, "0")} — ${SLIDES[index].name}</p><h3 class="text-[clamp(1.6rem,4vw,3rem)] font-medium leading-[1.2] tracking-[-0.02em] text-white">${SLIDES[index].title}</h3>`;

        if (!animate) return;

        const label = titleContainer!.querySelector("p");
        currentSplit = new SplitText(titleContainer!.querySelector("h3"), {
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
        const media = createMediaElement(SLIDES[index], index);
        mediaContainer!.appendChild(media);

        if (animate) {
          gsap.set(media, { opacity: 0, scale: 1.1 });
          gsap.to(media, { opacity: 1, duration: 0.5, ease: "power2.out" });
          gsap.to(media, { scale: 1, duration: 1, ease: "power2.out" });
        }

        const allMedia = mediaContainer!.querySelectorAll("img, video");
        if (allMedia.length > 3) {
          for (let i = 0; i < allMedia.length - 3; i++) {
            mediaContainer!.removeChild(allMedia[i]);
          }
        }
      }

      function animateIndicators(index: number) {
        const indicators = indicesContainer!.querySelectorAll("p");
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

      // Initial state: first slide, no entrance animation
      showMedia(0, false);
      setTitle(0, false);
      animateIndicators(0);

      if (reduced) return;

      const pinDistance = window.innerHeight * SLIDES.length;

      ScrollTrigger.create({
        trigger: scope.current!.querySelector(".projects-slider"),
        start: "top top",
        end: `+=${pinDistance}px`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          gsap.set(progressBar, { scaleY: self.progress });

          const currentSlide = Math.min(
            Math.floor(self.progress * SLIDES.length),
            SLIDES.length - 1
          );

          if (activeSlide !== currentSlide) {
            activeSlide = currentSlide;
            showMedia(currentSlide, true);
            setTitle(currentSlide, true);
            animateIndicators(currentSlide);
          }
        },
      });
    },
    { scope }
  );

  return (
    <section ref={scope} className="bg-white">
      {/* Fullscreen scroll slider */}
      <div className="projects-slider relative h-svh w-full overflow-hidden bg-[#0f0f0f]">
        {/* Media stack */}
        <div ref={mediaRef} className="absolute inset-0" />
        {/* Dark overlay for legibility */}
        <div className="pointer-events-none absolute inset-0 bg-black/35" />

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
        <div
          ref={titleRef}
          className="absolute left-0 top-52 w-full px-5 sm:px-8 lg:left-12 lg:top-1/2 lg:w-1/2 lg:-translate-y-1/2 lg:px-0"
        />

        {/* Indicator */}
        <div className="absolute bottom-8 right-5 sm:right-8 lg:bottom-auto lg:right-12 lg:top-1/2 lg:-translate-y-1/2">
          <div ref={indicesRef} className="flex flex-col gap-4 py-4 pr-5">
            {SLIDES.map((slide, i) => (
              <p
                key={slide.name}
                className="flex items-center gap-4 text-[13px] text-white"
              >
                <span className="marker h-px w-3 origin-right scale-x-0 bg-white" />
                <span className="index flex w-5 justify-end">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </p>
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
