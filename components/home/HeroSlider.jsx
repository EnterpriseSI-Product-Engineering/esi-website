"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Outfit } from "next/font/google";

const chapterFont = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const SLIDES = [
  {
    id: "learning-path",
    chapter: 0,
    img: "/hero-slider/rapid-skilling/Platform-learning-path.png",
    alt: "Platform learning path interface",
  },
  {
    id: "platform-labs",
    chapter: 0,
    img: "/hero-slider/rapid-skilling/Platform-labs.png",
    alt: "Platform hands-on labs interface",
  },
  {
    id: "batch-admin",
    chapter: 0,
    img: "/hero-slider/rapid-skilling/Batch-admin.png",
    alt: "Batch administration dashboard",
  },
  {
    id: "auditing-copilot",
    chapter: 1,
    img: "/hero-slider/use-cases/Auditing-Copilot.png",
    alt: "Auditing Copilot enterprise AI use case",
  },
  {
    id: "loss-mitigation-copilot",
    chapter: 1,
    img: "/hero-slider/use-cases/Loss-mitigation-copilot.png",
    alt: "Loss Mitigation Copilot enterprise AI use case",
  },
  {
    id: "loss-copilot",
    chapter: 1,
    img: "/hero-slider/use-cases/Loss-copiliot.png",
    alt: "Loss Copilot enterprise AI use case",
  },
];

const CAREER_JOURNEYS = [
  "AI Business Strategist",
  "AI Forward Deployed Engineer",
  "AI Deployment Manager",
  "AI Business Operator",
];

const HERO_CARD = {
  id: 1,
  label: "Chapter 2",
  startIndex: 3,
};

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [drumRoles, setDrumRoles] = useState(CAREER_JOURNEYS);
  const [isDrumStepping, setIsDrumStepping] = useState(false);

  useEffect(() => {
    let resetTimeoutId = null;
    let intervalId = null;

    const stepDrum = () => {
      setIsDrumStepping(true);
      resetTimeoutId = setTimeout(() => {
        setIsDrumStepping(false);
        setDrumRoles((prev) => [...prev.slice(1), prev[0]]);
      }, 1140);
    };

    const startTimeoutId = setTimeout(() => {
      stepDrum();
      intervalId = setInterval(stepDrum, 3400);
    }, 1200);

    return () => {
      clearTimeout(startTimeoutId);
      if (resetTimeoutId) clearTimeout(resetTimeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  const cardRefs = useRef([]);
  const activeRef = useRef(0);
  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const timerRef = useRef(null);
  const dragStartXRef = useRef(null);

  const total = SLIDES.length;

  const step = useCallback(
    (dir) => {
      targetPosRef.current += dir;
      const next = ((activeRef.current + dir) % total + total) % total;
      activeRef.current = next;
      setActiveIndex(next);
    },
    [total],
  );

  const resetAutoplay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    timerRef.current = setInterval(() => step(1), 3400);
  }, [step]);

  const goTo = useCallback(
    (index) => {
      const nextActive = ((index % total) + total) % total;
      let delta = nextActive - (((targetPosRef.current % total) + total) % total);
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      targetPosRef.current += delta;
      activeRef.current = nextActive;
      setActiveIndex(nextActive);
      resetAutoplay();
    },
    [total, resetAutoplay],
  );

  useEffect(() => {
    resetAutoplay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetAutoplay]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    const updateFrame = () => {
      rafId = requestAnimationFrame(updateFrame);
      if (prefersReduced) {
        currentPosRef.current = targetPosRef.current;
      } else {
        currentPosRef.current += (targetPosRef.current - currentPosRef.current) * 0.085;
      }

      const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
      const spreadX = vw < 640 ? 220 : vw < 1024 ? 320 : vw < 1280 ? 390 : 440;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        let offset = (((i - currentPosRef.current) % total) + total) % total;
        if (offset > total / 2) offset -= total;

        const absOff = Math.abs(offset);
        const isCenter = i === activeRef.current && absOff < 0.35;
        card.dataset.center = isCenter ? "true" : "false";

        const centerBell = Math.max(0, 1 - Math.min(absOff, 1));
        const easeBell = centerBell * centerBell * (3 - 2 * centerBell);

        const tx = offset * spreadX;
        const tz = -absOff * 165 + easeBell * 185;
        const ry = offset * -20;
        const scale = 0.7 - Math.max(0, absOff - 1) * 0.16 + easeBell * 0.4;
        const opacity =
          absOff >= 2.3 ? 0 : Math.max(0, 1 - Math.pow(absOff / 2.4, 2.2));
        const blurPx = Math.max(0, (absOff - 0.25) * 0.85);
        const sat = 0.82 + easeBell * 0.18;

        card.style.transform = `translate3d(${tx.toFixed(2)}px, 0, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round(30 - absOff * 10));
        card.style.filter =
          blurPx < 0.05
            ? "none"
            : `saturate(${sat.toFixed(2)}) blur(${blurPx.toFixed(2)}px)`;
        card.style.pointerEvents = opacity > 0.1 ? "auto" : "none";
      });
    };

    rafId = requestAnimationFrame(updateFrame);
    return () => cancelAnimationFrame(rafId);
  }, [total]);

  return (
    <section
      aria-labelledby="hero-slider-heading"
      className="relative w-full min-h-[100dvh] lg:min-h-[100dvh] flex items-center pt-24 sm:pt-28 pb-10 border-b border-neutral-300/60 overflow-hidden bg-[#f9f7ef]"
      style={{
        background: `radial-gradient(circle at 14% 18%, rgba(21, 105, 169, 0.11) 0%, rgba(249, 247, 239, 0) 46%),
          radial-gradient(circle at 82% 76%, rgba(6, 182, 212, 0.08) 0%, rgba(249, 247, 239, 0) 46%),
          #f9f7ef`,
      }}
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-4xl mx-auto mb-8 lg:mb-10">
          <h1
            id="hero-slider-heading"
            className={`${chapterFont.className} text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.16] tracking-tight text-neutral-900`}
          >
            Introducing World&apos;s No. 1{" "}
            <span className="kinetic-shimmer font-black">Agentic AI</span>{" "}
            Project based Skilling &amp;{" "}
            <span className="kinetic-shimmer font-black">
              Use Case Piloting Platform
            </span>
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] xl:grid-cols-[410px_1fr] gap-5 lg:gap-7 items-center">
          {/* Left Single Feature Card */}
          <aside className="relative z-20 flex flex-col justify-center">
            <div
              className={`flex flex-col w-full max-w-[420px] mx-auto lg:mx-0 ${chapterFont.className}`}
            >
              {(() => {
                const activeDrumIdx = isDrumStepping ? 2 : 1;
                return (
                  <article
                    role="button"
                    tabIndex={0}
                    onClick={() => goTo(HERO_CARD.startIndex)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        goTo(HERO_CARD.startIndex);
                      }
                    }}
                    aria-label={HERO_CARD.label}
                    className="w-full rounded-[20px] bg-[#EAF1FF] border border-[#C5DCFF] p-7 sm:p-8 cursor-pointer shadow-[0_14px_32px_rgba(22,104,178,0.12)] hover:shadow-[0_18px_36px_rgba(22,104,178,0.16)] transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1668B2]"
                  >
                    <header className="mb-2">
                      <h2 className="text-[21px] sm:text-[23px] leading-[1.3] font-bold tracking-tight text-[#191C21] text-left">
                        Build World Class Teams | Career Journeys:
                      </h2>
                    </header>
                    <div className="role-drum-viewport w-full" aria-live="polite">
                      <div
                        className={`role-drum-track ${
                          isDrumStepping ? "is-animating" : ""
                        }`}
                        style={{
                          transform: isDrumStepping
                            ? "translateY(-44px)"
                            : "translateY(0)",
                        }}
                      >
                        {drumRoles.map((role, idx) => {
                          const isActive = idx === activeDrumIdx;
                          return (
                            <p
                              key={role}
                              className={`role-drum-item text-[19px] sm:text-[20px] leading-[28px] font-semibold tracking-tight text-left ${
                                isActive
                                  ? "is-active text-[#1668B2] font-bold"
                                  : "is-adjacent text-[#191C21]"
                              }`}
                            >
                              {role}
                            </p>
                          );
                        })}
                      </div>
                    </div>
                  </article>
                );
              })()}
            </div>
          </aside>

          {/* Right 3D Perspective Carousel */}
          <div className="flex flex-col justify-between min-w-0 gap-4">
            <div
              onMouseEnter={() => {
                if (timerRef.current) clearInterval(timerRef.current);
              }}
              onMouseLeave={resetAutoplay}
              onPointerDown={(e) => {
                dragStartXRef.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (dragStartXRef.current === null) return;
                const dx = e.clientX - dragStartXRef.current;
                if (Math.abs(dx) > 40) {
                  step(dx < 0 ? 1 : -1);
                  resetAutoplay();
                }
                dragStartXRef.current = null;
              }}
              className="relative h-[230px] sm:h-[320px] lg:h-[400px] xl:h-[440px] flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible [perspective:1250px]"
            >
              <div className="relative w-[84vw] max-w-[320px] sm:max-w-none sm:w-[460px] lg:w-[580px] xl:w-[660px] 2xl:w-[720px] h-[160px] sm:h-[224px] lg:h-[282px] xl:h-[322px] 2xl:h-[350px] [transform-style:preserve-3d]">
                {SLIDES.map((slide, idx) => (
                  <article
                    key={slide.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    data-center="false"
                    onClick={() => goTo(idx)}
                    className="absolute inset-0 rounded-[20px] bg-white border border-neutral-300/80 shadow-[0_16px_36px_rgba(15,23,42,0.08)] overflow-hidden cursor-pointer will-change-[transform,opacity,filter] transition-[box-shadow,border-color] duration-400 data-[center=true]:border-[#1569a9]/50 data-[center=true]:shadow-[0_32px_68px_rgba(21,105,169,0.22)]"
                  >
                    <div className="relative h-full w-full bg-white">
                      <Image
                        src={slide.img}
                        alt={slide.alt}
                        fill
                        quality={100}
                        priority={idx <= 1}
                        sizes="(min-width: 1536px) 900px, (min-width: 1280px) 840px, (min-width: 1024px) 740px, (min-width: 640px) 580px, 84vw"
                        className="object-contain"
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Grouped Pagination Dots */}
            <div className="relative z-10 flex items-center justify-center pt-1">
              <div className="flex items-center gap-1.5">
                {SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <span key={slide.id} className="inline-flex items-center">
                      {idx === 3 && (
                        <span
                          aria-hidden="true"
                          className="w-px h-3 bg-neutral-400/50 mx-1.5"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => goTo(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`relative before:absolute before:-inset-2.5 h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] ${
                          isActive
                            ? "w-6 bg-[#1569a9]"
                            : "w-2 bg-neutral-400/40 hover:bg-neutral-500"
                        }`}
                      />
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
