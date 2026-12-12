"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    tag: "TEAM UPSKILLING",
    body: "Most courses stop at toy notebooks. My team spent six weeks in the sandboxes debugging real agent failures, and we actually got our internal support triage bot into staging before the quarter ended.",
    role: "AI SDE",
    initials: "AS",
    accent: "#1569a9",
  },
  {
    tag: "CAREER TRANSITION",
    body: "Coming from backend Java, I didn't know how to evaluate LLM outputs beyond eyeballing them. Building proper eval sets and sitting in on mock client scoping calls is what helped me land my FDE role.",
    role: "AI FDE",
    initials: "AF",
    accent: "#2563EB",
  },
  {
    tag: "HANDS-ON LABS",
    body: "Our engineers used to drop off halfway through video-heavy AI trainings. Having pre-wired cloud labs meant people spent their time fixing prompts and tool calls instead of fighting local Python installs.",
    role: "AI Engineering Lead",
    initials: "EL",
    accent: "#1569a9",
  },
  {
    tag: "BUSINESS & OPS",
    body: "I don't write code, so I was worried this would go over my head. The operator track showed me how to map our messy invoice process and spot where human sign-off actually needs to stay.",
    role: "AI Business Operator",
    initials: "BO",
    accent: "#2563EB",
  },
  {
    tag: "PILOT DELIVERY",
    body: "Our first two RAG pilots stalled because security couldn't trace where answers came from. Having audit logs and source citations baked into the architecture got legal comfortable enough to approve the rollout.",
    role: "AI Deployment Strategist",
    initials: "DS",
    accent: "#1569a9",
  },
];

export default function TestimonialsSlider() {
  const [scrollPos, setScrollPos] = useState(0);
  const cardRefs = useRef([]);
  const viewportRef = useRef(null);

  const stateRef = useRef({
    scrollPos: 0,
    targetSnap: null,
    isHovered: false,
    isDragging: false,
    dragStartX: 0,
    dragStartPos: 0,
    dwellStart: 0,
  });

  const N = TESTIMONIALS.length;
  const DWELL_MS = 4500; // 4.5 seconds pause per card in front

  const snapTo = useCallback(
    (idx) => {
      const current = stateRef.current.scrollPos;
      const currentMod = ((current % N) + N) % N;
      let delta = idx - currentMod;
      if (delta > N / 2) delta -= N;
      if (delta < -N / 2) delta += N;
      stateRef.current.targetSnap = current + delta;
      stateRef.current.dwellStart = performance.now();
    },
    [N]
  );

  const handlePrev = useCallback(() => {
    const nearest = Math.round(stateRef.current.scrollPos);
    stateRef.current.targetSnap = nearest - 1;
    stateRef.current.dwellStart = performance.now();
  }, []);

  const handleNext = useCallback(() => {
    const nearest = Math.round(stateRef.current.scrollPos);
    stateRef.current.targetSnap = nearest + 1;
    stateRef.current.dwellStart = performance.now();
  }, []);

  useEffect(() => {
    stateRef.current.dwellStart = performance.now();
    let animId;

    const render = (now) => {
      const state = stateRef.current;

      if (state.targetSnap !== null) {
        const diff = state.targetSnap - state.scrollPos;
        state.scrollPos += diff * 0.085;
        if (Math.abs(diff) < 0.002) {
          state.scrollPos = state.targetSnap;
          state.targetSnap = null;
          state.dwellStart = now;
        }
      } else if (!state.isHovered && !state.isDragging) {
        if (now - state.dwellStart >= DWELL_MS) {
          state.targetSnap = Math.round(state.scrollPos) + 1;
        }
      } else {
        state.dwellStart = now;
      }

      setScrollPos(state.scrollPos);

      // Responsive spacing calculation (345 on desktop, proportional on mobile)
      const isMobile = window.innerWidth < 640;
      const cardSpacing = isMobile
        ? Math.min(300, Math.max(240, window.innerWidth * 0.78))
        : 345;
      const depthFactor = isMobile ? 105 : 145;
      const rotFactor = isMobile ? 18 : 24;

      // Apply 3D transforms directly to DOM elements for ultra-smooth 60fps performance
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        let d = (((i - state.scrollPos) % N) + N) % N;
        if (d > N / 2) d -= N;

        const absD = Math.abs(d);
        const translateX = d * cardSpacing;
        const translateZ = -absD * depthFactor;
        const rotateY = Math.max(-42, Math.min(42, -d * rotFactor));
        const scale = Math.max(isMobile ? 0.78 : 0.72, 1 - absD * 0.13);
        const opacity = Math.max(0, 1 - absD * 0.34);
        const zIndex = Math.round(100 - absD * 20);

        // Center card via calc(-50% + translateX) ensuring absolute centering across all viewports
        card.style.transform = `translate3d(calc(-50% + ${translateX}px), -50%, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = zIndex;
        card.style.pointerEvents = absD < 1.6 ? "auto" : "none";

        if (absD < 0.35) {
          card.classList.add("border-[#1569a9]/40", "shadow-[0_28px_60px_-18px_rgba(21,105,169,0.18)]");
        } else {
          card.classList.remove("border-[#1569a9]/40", "shadow-[0_28px_60px_-18px_rgba(21,105,169,0.18)]");
        }
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [N]);

  // Pointer drag support
  const onPointerDown = (e) => {
    stateRef.current.isDragging = true;
    stateRef.current.targetSnap = null;
    stateRef.current.dragStartX = e.clientX;
    stateRef.current.dragStartPos = stateRef.current.scrollPos;
  };

  const onPointerMove = (e) => {
    if (!stateRef.current.isDragging) return;
    const dx = e.clientX - stateRef.current.dragStartX;
    stateRef.current.scrollPos = stateRef.current.dragStartPos - dx / 300;
  };

  const onPointerUp = () => {
    if (!stateRef.current.isDragging) return;
    stateRef.current.isDragging = false;
    stateRef.current.targetSnap = Math.round(stateRef.current.scrollPos);
    stateRef.current.dwellStart = performance.now();
  };

  const activeIndex = ((Math.round(scrollPos) % N) + N) % N;

  return (
    <section
      id="testimonials"
      className="w-full py-12 sm:py-16 lg:py-20 bg-[#f9f7ef] text-[#0A221C] border-b border-neutral-300/60 relative overflow-hidden select-none"
      style={{
        background: `radial-gradient(660px 440px at 50% 58%, rgba(21, 105, 169, 0.08) 0%, rgba(21, 105, 169, 0) 70%),
          radial-gradient(520px 380px at 18% 30%, rgba(37, 99, 235, 0.045) 0%, rgba(37, 99, 235, 0) 70%),
          #f9f7ef`,
      }}
    >
      <div className="container mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-12">
        {/* Top Header Row */}
        <div className="flex flex-col justify-between gap-4 pb-6 sm:pb-8 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.1] font-extrabold tracking-[-0.028em] text-[#0A221C]">
              Stories from People Who{" "}
              <span className="text-[#1569a9]">
                Build &amp; Ship
              </span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475B55] max-w-xl">
              Honest feedback from engineers, strategists, and operators putting these workflows into practice.
            </p>
          </div>

          {/* Prev / Next Controls */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E5DF] bg-white/90 text-[#0A221C] transition hover:border-[#1569a9] hover:text-[#1569a9] shadow-xs cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E5DF] bg-white/90 text-[#0A221C] transition hover:border-[#1569a9] hover:text-[#1569a9] shadow-xs cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3D Perspective Auto-Scroll Carousel Viewport */}
        <div
          ref={viewportRef}
          onMouseEnter={() => {
            stateRef.current.isHovered = true;
          }}
          onMouseLeave={() => {
            stateRef.current.isHovered = false;
            stateRef.current.dwellStart = performance.now();
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          className="relative h-[385px] sm:h-[360px] overflow-hidden"
          style={{
            perspective: "1350px",
            perspectiveOrigin: "50% 48%",
            touchAction: "pan-y",
          }}
        >
          {/* Soft Edge Fade Masks */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 left-0 w-6 sm:w-28 z-40"
            style={{
              background:
                "linear-gradient(to right, #f9f7ef 0%, rgba(249, 247, 239, 0) 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute top-0 bottom-0 right-0 w-6 sm:w-28 z-40"
            style={{
              background:
                "linear-gradient(to left, #f9f7ef 0%, rgba(249, 247, 239, 0) 100%)",
            }}
          />

          {/* 3D Stage */}
          <div
            className="relative w-full h-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {TESTIMONIALS.map((item, idx) => (
              <article
                key={idx}
                ref={(el) => (cardRefs.current[idx] = el)}
                onClick={() => snapTo(idx)}
                className="absolute top-1/2 left-1/2 w-[88vw] max-w-[410px] sm:w-[410px] rounded-[22px] border border-[#DDE7E1] p-5 sm:p-7 transition-colors duration-200 cursor-pointer"
                style={{
                  background:
                    "linear-gradient(165deg, rgba(255, 255, 255, 0.98) 0%, rgba(246, 251, 248, 0.96) 100%)",
                  boxShadow:
                    "0 24px 48px -20px rgba(10, 34, 28, 0.14), 0 2px 8px -2px rgba(10, 34, 28, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
                  transformStyle: "preserve-3d",
                  willChange: "transform, opacity",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] sm:text-[10.5px] font-semibold tracking-[0.14em] uppercase"
                    style={{ color: item.accent }}
                  >
                    {item.tag}
                  </span>
                </div>

                <blockquote className="mt-3.5 sm:mt-4 font-semibold text-[15px] sm:text-[17px] leading-[1.46] tracking-[-0.01em] text-[#0A221C]">
                  &ldquo;{item.body}&rdquo;
                </blockquote>

                <div className="mt-4 sm:mt-5 border-t border-[#E2E5DF] pt-3.5 sm:pt-4 flex items-center justify-between">
                  <div className="font-bold text-[13.5px] sm:text-[14px] text-[#0A221C]">
                    {item.role}
                  </div>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold text-white shadow-xs shrink-0"
                    style={{ backgroundColor: item.accent }}
                  >
                    {item.initials}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Progress Indicator Dots */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((_, idx) => {
            const isAct = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => snapTo(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                className="relative before:absolute before:-inset-2.5 h-2 rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: isAct ? "24px" : "8px",
                  backgroundColor: isAct ? "#1569a9" : "rgba(71, 91, 85, 0.25)",
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
