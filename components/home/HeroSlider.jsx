"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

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
    img: "/hero-slider/use-cases/Auditing-Copilot.jpeg",
    alt: "Auditing Copilot enterprise AI use case",
  },
  {
    id: "loss-mitigation-copilot",
    chapter: 1,
    img: "/hero-slider/use-cases/Loss-mitigation-copilot.jpeg",
    alt: "Loss Mitigation Copilot enterprise AI use case",
  },
  {
    id: "loss-copilot",
    chapter: 1,
    img: "/hero-slider/use-cases/Loss-copiliot.jpeg",
    alt: "Loss Copilot enterprise AI use case",
  },
];

const CHAPTERS = [
  {
    id: 0,
    label: "Chapter 1",
    renderTitle: (isFront) => {
      const cls = isFront ? "kinetic-shimmer font-black" : "text-[#1569a9] font-black";
      return (
        <>
          <span className={cls}>AI Rapid Skilling</span> for business &amp;
          technical practitioners powered by our{" "}
          <span className={cls}>Agentic AI Playground</span>
        </>
      );
    },
    startIndex: 0,
  },
  {
    id: 1,
    label: "Chapter 2",
    renderTitle: (isFront) => (
      <>
        Enable your enterprise with our{" "}
        <span className={isFront ? "kinetic-shimmer font-black" : "text-[#1569a9] font-black"}>
          use cases implementation accelerators
        </span>
      </>
    ),
    startIndex: 3,
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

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
      const spreadX = vw < 640 ? 200 : vw < 1024 ? 290 : vw < 1280 ? 340 : 380;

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
        const tz = -absOff * 165 + easeBell * 245;
        const ry = offset * -20;
        const scale = 0.74 - Math.max(0, absOff - 1) * 0.16 + easeBell * 0.34;
        const opacity =
          absOff >= 2.2 ? 0 : Math.max(0, 1 - Math.pow(absOff / 2.2, 1.8));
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

  const activeSlide = SLIDES[activeIndex];
  const activeChapter = activeSlide.chapter;

  return (
    <section
      aria-label="Platform synced 2-chapter showcase"
      className="relative w-full min-h-[100dvh] lg:h-[100dvh] flex items-center pt-20 sm:pt-24 pb-6 border-b border-neutral-300/60 overflow-hidden bg-[#f9f7ef]"
      style={{
        background: `radial-gradient(circle at 14% 18%, rgba(21, 105, 169, 0.11) 0%, rgba(249, 247, 239, 0) 46%),
          radial-gradient(circle at 82% 76%, rgba(6, 182, 212, 0.08) 0%, rgba(249, 247, 239, 0) 46%),
          #f9f7ef`,
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 lg:gap-8 items-center">
          {/* Left Stacked 2-Chapter Deck */}
          <aside className="relative z-20 flex flex-col justify-center">
            <div className="relative w-[280px] sm:w-[310px] mx-auto lg:mx-0 h-[270px] sm:h-[290px]">
              {CHAPTERS.map((ch) => {
                const isFront = activeChapter === ch.id;
                return (
                  <div
                    key={ch.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => goTo(ch.startIndex)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        goTo(ch.startIndex);
                      }
                    }}
                    aria-label={ch.label}
                    className={`absolute left-0 right-0 rounded-[22px] border p-5 sm:p-6 cursor-pointer transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] ${
                      isFront
                        ? "top-[95px] translate-x-[10px] scale-100 z-30 opacity-100 bg-gradient-to-br from-[#f7faff] to-[#ebf3ff] border-[#1569a9]/45 shadow-[0_24px_48px_rgba(21,105,169,0.14)]"
                        : "top-0 -translate-x-1 scale-95 z-10 opacity-95 bg-gradient-to-br from-[#e7f1ff] to-[#dceaff] border-[#1569a9]/25 shadow-[0_14px_28px_rgba(21,105,169,0.07)]"
                    }`}
                  >
                    <h1 className="text-[17px] sm:text-[20px] font-extrabold leading-[1.28] tracking-tight text-neutral-900">
                      {ch.renderTitle(isFront)}
                    </h1>
                  </div>
                );
              })}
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
              className="relative h-[240px] sm:h-[340px] lg:h-[430px] flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible [perspective:1250px]"
            >
              <div className="relative w-[320px] sm:w-[540px] lg:w-[660px] xl:w-[720px] h-[160px] sm:h-[262px] lg:h-[320px] xl:h-[350px] [transform-style:preserve-3d]">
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
                        priority={idx <= 1}
                        sizes="(min-width: 1280px) 720px, (min-width: 1024px) 660px, (min-width: 640px) 540px, 320px"
                        className="object-contain"
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Grouped Pagination Dots + Counter */}
            <div className="relative z-10 flex items-center justify-center gap-3.5 pt-1">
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
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] ${
                          isActive
                            ? "w-6 bg-[#1569a9]"
                            : "w-2 bg-neutral-400/40 hover:bg-neutral-500"
                        }`}
                      />
                    </span>
                  );
                })}
              </div>
              <span className="font-mono text-[11px] font-bold text-neutral-500">
                0{activeIndex + 1} / 0{total}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
