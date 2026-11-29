"use client";

import Hero from "@/components/home/Hero";
import { About3DSection } from "@/components/about";
import ExplorePlatform from "@/components/home/ExplorePlatform";
import TestimonialsSlider from "@/components/home/TestimonialsSlider";
import BookACall from "@/components/home/BookACall";

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#f9f7ef] overflow-x-hidden">
      {/* 1. Hero */}
      <Hero />

      {/* 2. About Us — AI, EdTech & AI FDE 3D Progression Section */}
      <About3DSection />

      {/* 3. Explore Platform */}
      <ExplorePlatform />

      {/* 4. Testimonials Auto Slider */}
      <TestimonialsSlider />

      {/* 5. Book a Call Section */}
      <BookACall />
    </div>
  );
}
