"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { programs } from "@/data/programs";

const easeCurve = [0.22, 1, 0.36, 1];

export default function CoursesOverview() {
  const shouldReduceMotion = useReducedMotion();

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

          <div className="flex items-center">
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
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            programs.length <= 2 ? "lg:grid-cols-2" : "lg:grid-cols-4"
          } gap-5`}
        >
          {programs.map((program, idx) => {
            const isComingSoon = Boolean(program.comingSoon);
            const cardClassName = `group relative flex h-full flex-col justify-between gap-6 rounded-2xl border border-neutral-300/80 bg-[#fffdf7] p-5 sm:p-6 shadow-xs transition-all duration-300 ${
              isComingSoon
                ? "cursor-not-allowed opacity-85"
                : "hover:border-[#1569a9]/50 hover:shadow-lg hover:shadow-[#1569a9]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f9f7ef]"
            }`;

            const cardContent = (
              <>
                <h3
                  className={`text-lg font-bold text-neutral-900 leading-snug ${
                    isComingSoon
                      ? ""
                      : "group-hover:text-[#1569a9] transition-colors duration-200"
                  }`}
                >
                  {program.title}
                </h3>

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
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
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
        </div>
      </div>
    </section>
  );
}
