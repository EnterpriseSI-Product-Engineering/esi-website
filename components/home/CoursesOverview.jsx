"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Code2,
  Compass,
  Clock,
  Sparkles,
} from "lucide-react";
import { programs } from "@/data/programs";

const COURSE_ICONS = {
  "ai-deployment-strategist": Compass,
  "ai-forward-deployed-engineer": Bot,
  "ai-strategist-business-operator": Briefcase,
  "ai-native-software-development": Code2,
};

const FILTERS = [
  { id: "all", label: "All Courses" },
  { id: "engineering", label: "Engineering" },
  { id: "strategy", label: "Business & Strategy" },
];

const easeCurve = [0.22, 1, 0.36, 1];

export default function CoursesOverview() {
  const [activeFilter, setActiveFilter] = useState("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredPrograms =
    activeFilter === "all"
      ? programs
      : programs.filter((p) => p.overview?.track === activeFilter);

  return (
    <section
      id="courses-overview"
      aria-labelledby="courses-overview-heading"
      className="relative py-16 md:py-22 bg-[#f9f7ef] border-b border-neutral-300/60 overflow-hidden"
    >
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#1569a9]/5 blur-3xl"
      />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Row */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: easeCurve }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <h2
              id="courses-overview-heading"
              className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-tight"
            >
              Role-Ready AI Courses
            </h2>
            <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
              Practitioner-led pathways designed for both engineering builders and
              business strategists to take agentic AI from pilot to production.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Animated Track Filter Pills */}
            <div
              role="group"
              aria-label="Filter courses by track"
              className="inline-flex items-center p-1 rounded-xl bg-[#f2efe4] border border-neutral-300/80"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] ${
                      isActive
                        ? "text-white"
                        : "text-neutral-700 hover:text-neutral-900"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="courses-filter-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-lg bg-[#1569a9] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/courses"
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-300 bg-[#fffdf7] text-sm font-semibold text-neutral-900 hover:border-[#1569a9] hover:text-[#1569a9] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9]"
            >
              <span>All Courses</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.div>

        {/* Compact Animated Course Cards Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            filteredPrograms.length <= 2 ? "lg:grid-cols-2" : "lg:grid-cols-4"
          } gap-5`}
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program, idx) => {
              const meta = program.overview || {
                trackLabel: "Program",
                duration: "Self-Paced / Live",
                highlights: [],
              };
              const Icon = COURSE_ICONS[program.slug] || Sparkles;

              const isComingSoon = Boolean(program.comingSoon);
              const cardClassName = `group relative flex h-full flex-col rounded-2xl border border-neutral-300/80 bg-[#fffdf7] p-5 sm:p-6 shadow-xs transition-all duration-300 ${
                isComingSoon
                  ? "cursor-not-allowed opacity-85"
                  : "hover:border-[#1569a9]/50 hover:shadow-lg hover:shadow-[#1569a9]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f9f7ef]"
              }`;

              const cardContent = (
                <>
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-[#1569a9]/10 text-[#1569a9] transition-all duration-300 ${
                        isComingSoon
                          ? ""
                          : "group-hover:bg-[#1569a9] group-hover:text-white group-hover:scale-105"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500">
                      <Clock className="w-3.5 h-3.5 text-[#1569a9]" aria-hidden="true" />
                      {meta.duration}
                    </span>
                  </div>

                  {/* Track Label + Title */}
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1569a9] mb-1.5">
                    {meta.trackLabel}
                  </span>
                  <h3
                    className={`text-lg font-bold text-neutral-900 leading-snug ${
                      isComingSoon
                        ? ""
                        : "group-hover:text-[#1569a9] transition-colors duration-200"
                    }`}
                  >
                    {program.title}
                  </h3>

                  {/* Concise Summary */}
                  <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed line-clamp-3">
                    {program.summary}
                  </p>

                  {/* Highlight Pills */}
                  {meta.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {meta.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-neutral-700 bg-[#f9f7ef] border border-neutral-200 px-2.5 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Bottom CTA */}
                  <div
                    className={`mt-auto pt-5 flex items-center justify-between border-t border-neutral-200/80 text-sm font-semibold ${
                      isComingSoon ? "text-neutral-500" : "text-[#1569a9]"
                    }`}
                  >
                    <span>{isComingSoon ? "Coming Soon" : "Explore overview"}</span>
                    {!isComingSoon && (
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </>
              );

              return (
                <motion.div
                  key={program.slug}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
                  }
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : idx * 0.07,
                    ease: easeCurve,
                  }}
                  whileHover={
                    shouldReduceMotion || isComingSoon ? undefined : { y: -4 }
                  }
                  className="h-full"
                >
                  {isComingSoon ? (
                    <div aria-disabled="true" className={cardClassName}>
                      {cardContent}
                    </div>
                  ) : (
                    <Link href={`/courses/${program.slug}`} className={cardClassName}>
                      {cardContent}
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
