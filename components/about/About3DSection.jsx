"use client";

import React, { useState, useCallback } from "react";
import {
  Bot,
  GraduationCap,
  ShieldCheck,
  Pause,
  Play,
} from "lucide-react";
import About3DProgressionCanvas, { STAGES } from "./About3DProgressionCanvas";

export default function About3DSection({ className = "" }) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  const handleStageChange = useCallback((idx) => {
    setActiveStageIndex(idx);
  }, []);

  const handleSelectStage = (idx) => {
    setActiveStageIndex(idx);
  };

  const toggleAnimation = () => {
    setIsAnimating((prev) => !prev);
  };

  const currentStage = STAGES[activeStageIndex] || STAGES[0];
  const stageNum = String(activeStageIndex + 1).padStart(2, "0");

  return (
    <section
      id="about"
      className={`w-full py-12 lg:py-16 bg-[#f9f7ef] text-[#0A221C] border-b border-neutral-300/60 relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(640px 480px at 18% 50%, rgba(16, 185, 129, 0.08) 0%, rgba(16, 185, 129, 0) 70%),
          radial-gradient(520px 420px at 30% 25%, rgba(37, 99, 235, 0.05) 0%, rgba(37, 99, 235, 0) 70%),
          #f9f7ef`,
      }}
    >
      <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          
          {/* LEFT COLUMN: 3D PROGRESSION ANIMATION (LEARNING -> AI FDE) */}
          <div className="lg:col-span-5 w-full">
            <div
              className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 border border-[#DDE7E1] transition-shadow duration-300 w-full"
              style={{
                background:
                  "linear-gradient(160deg, #FFFFFF 0%, #F4F9F6 55%, #ECFDF5 100%)",
                boxShadow:
                  "0 20px 50px -18px rgba(10, 34, 28, 0.08), 0 2px 8px -2px rgba(10, 34, 28, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
              }}
            >
              {/* Subtle background stage grid */}
              <div
                className="pointer-events-none absolute inset-0 opacity-80"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(4, 120, 87, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(4, 120, 87, 0.045) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />

              {/* Top Telemetry Bar */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-800/15 bg-white/90 px-2.5 sm:px-3 py-1 sm:py-1.5 shadow-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-wider text-[#0A221C] uppercase">
                    {stageNum}/07 • {currentStage.short}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={toggleAnimation}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7E2] bg-white/90 px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono text-[10px] sm:text-[11px] font-medium text-[#475B55] transition hover:border-emerald-600/40 hover:text-[#0A221C] cursor-pointer"
                  title="Pause or resume 3D transition animation"
                >
                  {isAnimating ? (
                    <Pause className="w-3 h-3 text-[#475B55]" />
                  ) : (
                    <Play className="w-3 h-3 text-[#047857]" />
                  )}
                  <span>{isAnimating ? "ANIMATING" : "PAUSED"}</span>
                </button>
              </div>

              {/* 3D Canvas Stage */}
              <div className="relative z-10 my-1 sm:my-2 flex items-center justify-center">
                <About3DProgressionCanvas
                  activeStageIndex={activeStageIndex}
                  onStageChange={handleStageChange}
                  isAnimating={isAnimating}
                  onToggleAnimation={toggleAnimation}
                />
              </div>

              {/* Active Transition Caption Card */}
              <div className="relative z-10 mb-3 flex items-center justify-between rounded-xl border border-emerald-950/10 bg-white/80 px-3 sm:px-3.5 py-2 backdrop-blur-sm shadow-xs">
                <div>
                  <div className="font-bold text-[12.5px] sm:text-[13.5px] text-[#0A221C]">
                    {currentStage.title}
                  </div>
                  <div className="text-[10.5px] sm:text-[11.5px] text-[#475B55]">
                    {currentStage.desc}
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2 sm:px-2.5 py-0.5 font-mono text-[9.5px] sm:text-[10px] font-semibold text-[#047857] uppercase tracking-wide border border-emerald-500/15 shrink-0 ml-2">
                  Stage {activeStageIndex + 1}
                </span>
              </div>

              {/* Bottom 7-Stage Interactive Rail */}
              <div className="relative z-10 flex flex-wrap items-center gap-1 sm:gap-1.5 border-t border-emerald-950/10 pt-2.5 sm:pt-3">
                {STAGES.map((s, idx) => {
                  const isActive = idx === activeStageIndex;
                  return (
                    <button
                      key={s.short}
                      type="button"
                      onClick={() => handleSelectStage(idx)}
                      className={`rounded-full px-2 sm:px-2.5 py-0.5 sm:py-1 font-mono text-[9px] sm:text-[10px] font-medium transition-all duration-180 cursor-pointer ${
                        isActive
                          ? "bg-[#0A221C] text-white border border-[#0A221C] shadow-xs"
                          : "bg-white text-[#475B55] border border-[#E5E7E2] hover:border-emerald-600/40 hover:text-[#0A221C]"
                      }`}
                    >
                      {s.short}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: REDESIGNED ABOUT US CONTENT */}
          <div className="lg:col-span-7 w-full">
            {/* Eyebrow */}
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-emerald-50/80 px-3 sm:px-3.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" />
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-[#047857] uppercase">
                About Us • AI • EdTech • AI FDE
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.12] font-bold tracking-[-0.02em] text-[#0A221C]">
              Turn AI Ambition into{" "}
              <span className="text-[#047857]">Operating Advantage</span>
            </h2>

            {/* About Us Narrative */}
            <p className="mt-3.5 max-w-[620px] text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#475B55]">
              We are an AI &amp; EdTech engineering collective bridging frontier research
              and real-world execution. Our{" "}
              <strong className="font-semibold text-[#0A221C]">
                Forward Deployed Engineers (AI FDEs)
              </strong>{" "}
              embed directly alongside your teams—combining adaptive learning
              systems, governed agentic workflows, and instant cloud sandboxes to move
              from prototype to production at speed.
            </p>

            {/* Redesigned Bento Highlights */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-12">
              
              {/* Signature Mint Highlight Card (Span 5 on Desktop/Tablet) */}
              <div
                className="relative overflow-hidden rounded-[18px] p-4.5 sm:p-5 sm:col-span-5 flex flex-col justify-between"
                style={{
                  background:
                    "linear-gradient(135deg, #E2FDF0 0%, #C4F9E2 58%, #A7F3D0 100%)",
                  border: "1px solid rgba(4, 120, 87, 0.14)",
                  boxShadow: "0 12px 30px -14px rgba(4, 120, 87, 0.25)",
                }}
              >
                {/* Subtle Lightning Watermark */}
                <svg
                  className="pointer-events-none absolute -top-2 -right-3 h-24 sm:h-28 w-24 sm:w-28 text-white/45"
                  viewBox="0 0 120 120"
                  fill="none"
                >
                  <path
                    d="M68 12L24 68H58L50 108L96 52H62L68 12Z"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="text-[38px] sm:text-[44px] leading-none font-extrabold tracking-tight text-[#0A221C]">
                      50%+
                    </div>
                    <div className="mt-1.5 text-[12.5px] sm:text-[13px] font-medium text-[#047857]">
                      shorter AI pilot cycles
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-6">
                    <h3 className="text-[16px] sm:text-[17px] leading-snug font-bold text-[#0A221C]">
                      Ready-to-Deploy Accelerators
                    </h3>
                    <p className="mt-1.5 text-[12.5px] sm:text-[13px] leading-[1.5] text-[#0A221C]/80">
                      Embedded AI FDEs and proven copilots for EdTech, Operations,
                      and Enterprise teams built to reach production fast.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Sub-grid of 3 Pillars (Span 7 on Desktop/Tablet) */}
              <div className="grid grid-cols-1 gap-3.5 sm:gap-4 sm:col-span-7 sm:grid-cols-2">
                
                {/* Card 1: Agentic Systems */}
                <div className="rounded-[16px] p-3.5 sm:p-4 bg-white/88 border border-[#E5E7E2] backdrop-blur-md transition-all duration-220 hover:-translate-y-0.5 hover:border-[#B7E4CE] hover:shadow-[0_12px_28px_-14px_rgba(10,34,28,0.1)]">
                  <div className="mb-2.5 sm:mb-3 inline-flex h-8 sm:h-9 w-8 sm:w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#047857]">
                    <Bot className="h-4.5 sm:h-5 w-4.5 sm:w-5" />
                  </div>
                  <h3 className="text-[14.5px] sm:text-[15.5px] font-bold text-[#0A221C]">
                    Agentic Systems
                  </h3>
                  <p className="mt-1 text-[12px] sm:text-[13px] leading-[1.5] text-[#475B55]">
                    Multi-agent workflows that reason and act autonomously, with
                    humans in control.
                  </p>
                </div>

                {/* Card 2: AI-Native EdTech */}
                <div className="rounded-[16px] p-3.5 sm:p-4 bg-white/88 border border-[#E5E7E2] backdrop-blur-md transition-all duration-220 hover:-translate-y-0.5 hover:border-[#B7E4CE] hover:shadow-[0_12px_28px_-14px_rgba(10,34,28,0.1)]">
                  <div className="mb-2.5 sm:mb-3 inline-flex h-8 sm:h-9 w-8 sm:w-9 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                    <GraduationCap className="h-4.5 sm:h-5 w-4.5 sm:w-5" />
                  </div>
                  <h3 className="text-[14.5px] sm:text-[15.5px] font-bold text-[#0A221C]">
                    AI-Native EdTech
                  </h3>
                  <p className="mt-1 text-[12px] sm:text-[13px] leading-[1.5] text-[#475B55]">
                    Adaptive learning labs, GPU sandboxes, and real-time skill
                    intelligence.
                  </p>
                </div>

                {/* Card 3: Governed & Audit-Ready (Span 2) */}
                <div className="rounded-[16px] p-3.5 sm:p-4 bg-white/88 border border-[#E5E7E2] backdrop-blur-md transition-all duration-220 hover:-translate-y-0.5 hover:border-[#B7E4CE] hover:shadow-[0_12px_28px_-14px_rgba(10,34,28,0.1)] flex items-start gap-3 sm:gap-3.5 sm:col-span-2">
                  <div className="inline-flex h-8 sm:h-9 w-8 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#047857]">
                    <ShieldCheck className="h-4.5 sm:h-5 w-4.5 sm:w-5" />
                  </div>
                  <div>
                    <h3 className="text-[14.5px] sm:text-[15.5px] font-bold text-[#0A221C]">
                      Governed &amp; Audit-Ready AI FDE Delivery
                    </h3>
                    <p className="mt-1 text-[12px] sm:text-[13px] leading-[1.5] text-[#475B55]">
                      Built-in guardrails, compliance automation, and chain-of-custody
                      tracking at every deployment step.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
