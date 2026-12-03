"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Terminal,
  Briefcase,
  Users,
  ArrowRight,
  Check,
  ShieldCheck,
} from "lucide-react";

const PILLARS = [
  {
    id: "playground",
    step: "01",
    title: "AI Builder Playground",
    shortDesc: "Cloud GPU sandboxes for engineers to prototype and test agents.",
    icon: Terminal,
    heading: "Cloud sandboxes built for agent engineering",
    summary:
      "Give developers pre-configured GPU environments with LangGraph, LangFlow, Jupyter, and major model APIs already wired up, so they spend time building workflows instead of fighting local setup.",
    points: [
      "Instant A100/V100 sandboxes with zero local DevOps setup",
      "Pre-wired LangGraph, LangFlow, Claude, OpenAI, and Bedrock",
      "StacBot companion for 1-on-1 live debugging and code guidance",
      "Practical skill scoring across real implementation tasks",
    ],
    href: "/product/agentic-ai-builder-playground",
    buttonText: "Explore Builder Playground",
  },
  {
    id: "accelerators",
    step: "02",
    title: "Business Pilot Accelerators",
    shortDesc: "Pre-built domain copilots that cut pilot timelines in half.",
    icon: Briefcase,
    heading: "Working domain copilots for finance, audit, and risk",
    summary:
      "Start from tested enterprise workflows instead of blank notebooks. Each accelerator includes human-in-the-loop approval steps and audit trails so pilots can move safely into production.",
    points: [
      "Finance: 3-way invoice matching, reconciliation, and reporting",
      "Internal audit: evidence gathering and database query checks",
      "Risk & compliance: vendor due diligence and policy checks",
      "Built-in approval gates and traceable execution logs",
    ],
    href: "/product/agentic-ai-business-pilot-accelerators",
    buttonText: "Explore Pilot Accelerators",
  },
  {
    id: "enablement",
    step: "03",
    title: "Workforce & Talent Strategy",
    shortDesc: "Role-based training and advisory for engineering and ops teams.",
    icon: Users,
    heading: "Practical upskilling for builders and business teams",
    summary:
      "Move teams past slide decks with role-specific learning paths, hands-on labs, and Forward Deployed Architect coaching tailored to your stack and governance rules.",
    points: [
      "Separate tracks for engineers, architects, and business operators",
      "Hands-on lab assessments instead of passive video quizzes",
      "Forward Deployed Architect coaching on live internal use cases",
      "Rollout frameworks aligned with enterprise risk and compliance",
    ],
    href: "/solutions/ai-talent-transformation-strategy",
    buttonText: "Explore Talent Solutions",
  },
];

export default function ExplorePlatform() {
  const [activeId, setActiveId] = useState("playground");
  const shouldReduceMotion = useReducedMotion();
  const current = PILLARS.find((p) => p.id === activeId) || PILLARS[0];

  return (
    <section
      id="explore-platform"
      aria-labelledby="explore-platform-heading"
      className="py-16 md:py-24 bg-[#f9f7ef] border-b border-neutral-300/60"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 md:mb-12">
          <h2
            id="explore-platform-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight leading-tight"
          >
            The EnterpriseSI Platform
          </h2>
          <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
            One place to train your teams, test agent workflows in cloud
            sandboxes, and move working pilots into production.
          </p>
        </div>

        {/* 2-Column Interactive Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: 3-Pillar Selector */}
          <div
            role="tablist"
            aria-label="Platform pillars"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isActive = pillar.id === activeId;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${pillar.id}`}
                  id={`tab-${pillar.id}`}
                  onClick={() => setActiveId(pillar.id)}
                  className={`group relative text-left rounded-2xl p-5 border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] ${
                    isActive
                      ? "bg-[#fffdf7] border-[#1569a9]/50 shadow-md shadow-[#1569a9]/5"
                      : "bg-[#f2efe4]/60 border-neutral-300/70 hover:bg-[#fffdf7]/80 hover:border-neutral-400"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="platform-active-bar"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 400, damping: 32 }
                      }
                      aria-hidden="true"
                      className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-[#1569a9]"
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                        isActive
                          ? "bg-[#1569a9] text-white"
                          : "bg-[#1569a9]/10 text-[#1569a9] group-hover:bg-[#1569a9]/15"
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                          {pillar.title}
                        </h3>
                        <span className="font-mono text-xs font-semibold text-neutral-400">
                          {pillar.step}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-neutral-600 leading-snug">
                        {pillar.shortDesc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Focused Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                role="tabpanel"
                id={`panel-${current.id}`}
                aria-labelledby={`tab-${current.id}`}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl bg-[#fffdf7] border border-neutral-300/80 shadow-sm p-6 sm:p-8 lg:p-10"
              >
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1569a9] mb-2">
                  {current.step} · {current.title}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight leading-snug">
                  {current.heading}
                </h3>

                <p className="mt-3 text-base text-neutral-600 leading-relaxed">
                  {current.summary}
                </p>

                <ul className="mt-6 pt-6 border-t border-neutral-200/90 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                  {current.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#1569a9] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-neutral-700 leading-snug">
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-neutral-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href={current.href}
                      className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1569a9] hover:bg-[#0f568d] text-white font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffdf7]"
                    >
                      <span>{current.buttonText}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href="/product"
                      className="text-sm font-semibold text-neutral-600 hover:text-[#1569a9] transition-colors"
                    >
                      Platform architecture
                    </Link>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500">
                    <ShieldCheck
                      className="w-4 h-4 text-[#1569a9] shrink-0"
                      aria-hidden="true"
                    />
                    SOC 2 &amp; ISO 27001 aligned
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
