"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import AppearByWords from "@/src/components/animation/appear-by-words";

type Slide = {
  name: string;
  title: string;
  type: "video" | "image";
  src: string;
};

const SLIDES: Slide[] = [
  {
    name: "Narrativ",
    title:
      "Winner of Site of the Month 2025 — an interactive 3D showcase driving record engagement.",
    type: "video",
    src: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_122702_390f5305-8719-41d5-ae80-d23ab3796c28.mp4",
  },
  {
    name: "Luminar",
    title:
      "Transforming a dated platform into a conversion-focused brand experience.",
    type: "video",
    src: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_123323_f909c2b8-ff6c-4edf-882b-8ebcdbe389b5.mp4",
  },
  {
    name: "Atlas",
    title:
      "A modular design system powering a fintech rebrand across web and product.",
    type: "image",
    src: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090123_74be96d4-9c1b-40cf-932a-96f4f4babed3.png&w=1280&q=85",
  },
  {
    name: "Meridian",
    title:
      "An editorial e-commerce experience where storytelling meets seamless checkout.",
    type: "image",
    src: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85",
  },
];

function createMediaElement(slide: Slide, index: number) {
  if (slide.type === "video") {
    const video = document.createElement("video");
    video.src = slide.src;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("aria-hidden", "true");
    video.className = "absolute inset-0 h-full w-full object-cover";
    return video;
  }
  const img = document.createElement("img");
  img.src = slide.src;
  img.alt = `${slide.name} — slide ${index + 1}`;
  img.className = "absolute inset-0 h-full w-full object-cover";
  return img;
}

export default function CaseStudies() {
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
    <section ref={scope} className="bg-[#F5F5F5]">
      {/* Section header */}
      <div className="mx-auto max-w-[1440px] pb-10 pt-16 sm:pb-14 sm:pt-20 lg:pb-16 lg:pt-28">
        <div className="mb-6 flex items-center gap-3 px-5 sm:mb-8 sm:px-8 lg:px-12">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-[11px] font-semibold text-white sm:h-7 sm:w-7 sm:text-[12px]">
            2
          </span>
          <span className="rounded-full border border-gray-300 px-3 py-1 text-[12px] font-medium text-gray-900 sm:px-4 sm:py-1.5 sm:text-[13px]">
            Featured client work
          </span>
        </div>
        <h2 className="px-5 text-[clamp(1.75rem,7vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900 sm:px-8 sm:text-[clamp(2.5rem,5vw,4.2rem)] lg:px-12">
          <AppearByWords>Our projects</AppearByWords>
        </h2>
      </div>

      {/* Fullscreen scroll slider */}
      <div className="projects-slider relative h-svh w-full overflow-hidden bg-[#0f0f0f]">
        {/* Media stack */}
        <div ref={mediaRef} className="absolute inset-0" />
        {/* Dark overlay for legibility */}
        <div className="pointer-events-none absolute inset-0 bg-black/35" />

        {/* Title */}
        <div
          ref={titleRef}
          className="absolute left-0 top-24 w-full px-5 sm:px-8 lg:left-12 lg:top-1/2 lg:w-1/2 lg:-translate-y-1/2 lg:px-0"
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
