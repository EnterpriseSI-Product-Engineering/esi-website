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

          <p className="text-neutral-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-4">
            Secure sandboxes, ready-to-deploy pilots and an AI-ready workforce, all on our Agentic Business Acceleration Platform.
          </p>
        </ScrollExit>
      </div>
    </section>
  );
};
