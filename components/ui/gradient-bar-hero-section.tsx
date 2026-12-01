"use client";

import React from "react";
import { ScrollExit } from "@/components/common/ScrollEffects";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";

interface GradientBarHeroSectionProps {
  title?: string;
  subtitle?: string;
}

export const GradientBarHeroSection: React.FC<
  GradientBarHeroSectionProps
> = () => {
  return (
    <section className="relative isolate min-h-screen flex flex-col items-center px-4 sm:px-6 md:px-12 overflow-hidden bg-[#f9f7ef]">
      <BackgroundCubesGrid
        variant="isometric"
        topColor="#f9f7ef"
        leftColor="#e2e8f0"
        rightColor="#cbd5e1"
        glowColor="#38bdf8"
        glow={0.65}
        className="-z-10"
      />

      <div className="relative z-10 text-center w-full max-w-5xl mx-auto flex flex-col items-center justify-center min-h-screen py-24 sm:py-28">
        <ScrollExit className="w-full flex flex-col items-center">
          <h1 className="w-full text-neutral-900 leading-tight tracking-tight mb-5 sm:mb-6 px-4">
            <span className="block font-bold text-2xl sm:text-3xl md:text-4xl lg:text-[45px] leading-tight sm:leading-tight md:leading-tight lg:leading-[52px]">
              Scale Enterprise AI,
            </span>
            <span className="block font-bold text-2xl sm:text-3xl md:text-4xl lg:text-[45px] leading-tight sm:leading-tight md:leading-tight lg:leading-[52px] bg-gradient-to-r from-[#1569a9] to-[#06b6d4] bg-clip-text text-transparent">
              From Pilot to Production
            </span>
          </h1>

          <p className="text-neutral-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4">
            Secure sandboxes, ready-to-deploy pilots and an AI-ready workforce, all on our Agentic Business Acceleration Platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 px-4">
            <a
              href="#explore-platform"
              className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#1569a9] text-white font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-[#0d5a8f] shadow-md shadow-[#1569a9]/25 cursor-pointer"
            >
              Explore platform
            </a>
            <a
              href="#book-a-call"
              className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border border-[#1569a9]/30 bg-white/80 text-neutral-900 font-semibold text-sm sm:text-base backdrop-blur-sm transition-all duration-300 hover:bg-white hover:border-[#1569a9]/60 cursor-pointer"
            >
              Book a call
            </a>
          </div>
        </ScrollExit>
      </div>
    </section>
  );
};
