"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Builder3,
  Reconciliation,
  LangflowScreenshot,
  AuditorCopilot,
} from "@/assets";

const SLIDES = [
  {
    id: "rapid-skilling",
    title:
      "AI rapid skilling for business & technical practitioners powered by our agentic AI playground",
    image: Builder3,
    alt: "Agentic AI Playground interface for rapid business and technical skilling",
  },
  {
    id: "use-case-acceleration",
    title:
      "Enable AI in your enterprise with our use cases implementation acceleration",
    image: Reconciliation,
    alt: "Enterprise AI use case implementation accelerator screenshot",
  },
  {
    id: "ai-labs",
    title: "AI Labs",
    image: LangflowScreenshot,
    alt: "Interactive AI Labs cloud workspace screenshot",
  },
  {
    id: "ai-copilot",
    title: "AI Copilot",
    image: AuditorCopilot,
    alt: "Enterprise AI Copilot interface screenshot",
  },
];

const AUTO_INTERVAL_MS = 5000;

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);

  const current = SLIDES[activeIndex];

  return (
    <section
      aria-label="Platform showcase slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-dvh min-h-[520px] overflow-hidden bg-[#f9f7ef] border-b border-neutral-300/60"
    >
      {/* Full-bleed Screenshot */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0"
        >
          <Image
            src={current.image}
            alt={current.alt}
            fill
            priority={activeIndex === 0}
            sizes="100vw"
            className="object-cover object-top"
          />
        </motion.div>
      </AnimatePresence>

      {/* Text Inside (Bottom-Left, Text Only) */}
      <div className="relative z-10 flex h-full w-full flex-col items-start justify-end px-6 sm:px-10 lg:px-14 pb-16 sm:pb-20 text-left pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.h1
            key={current.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
            className="max-w-2xl text-lg sm:text-xl md:text-2xl font-bold text-neutral-900 tracking-tight leading-snug drop-shadow-[0_1px_8px_rgba(249,247,239,0.95)]"
          >
            {current.title}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-neutral-300/80 bg-[#f9f7ef]/90 text-neutral-900 shadow-sm backdrop-blur-md transition hover:bg-[#1569a9] hover:border-[#1569a9] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9]"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-neutral-300/80 bg-[#f9f7ef]/90 text-neutral-900 shadow-sm backdrop-blur-md transition hover:bg-[#1569a9] hover:border-[#1569a9] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9]"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* 4 Dots Inside Bottom */}
      <div
        role="tablist"
        aria-label="Select screenshot slide"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-2.5 rounded-full border border-neutral-300/80 bg-[#f9f7ef]/90 px-3.5 py-2 backdrop-blur-md shadow-sm"
      >
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Slide ${idx + 1}: ${slide.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] ${
                isActive
                  ? "w-8 bg-[#1569a9]"
                  : "w-2.5 bg-neutral-400/60 hover:bg-neutral-600"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
