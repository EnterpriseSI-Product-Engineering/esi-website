"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Code2,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";

const OUTCOMES = [
  {
    icon: Users,
    title: "Improve Customer Experience",
    description: "Marketing | Service | E-Com | Sales | UI-UX Transformation",
  },
  {
    icon: Workflow,
    title: "Improve Business Processes",
    description:
      "Process Intelligence | Process Automation | Process Optimization | Process Analytics & Exception Handling",
  },
  {
    icon: TrendingUp,
    title: "Improve Revenue, Profit & Cash Flow",
    description:
      "Revenue Generation | Profit Optimization | Cash Flow Management",
  },
  {
    icon: Lightbulb,
    title: "Improve Employee Productivity & Creativity",
    description:
      "Intelligent Assistance | Augmentation | Learning & Development",
  },
  {
    icon: Code2,
    title: "Improve Software Development Outcomes",
    description:
      "Design & Analysis | Coding | Testing | Deployment | Operations Transformation",
  },
  {
    icon: BarChart3,
    title: "Improve Analysis & Decision Making",
    description:
      "Real Time Insights | Next Best Action / Recommendation | Insight-to-action | Decision Simulation / What-if analysis",
  },
  {
    icon: ShieldCheck,
    title: "Improve Regulatory Compliance & Risk Management",
    description:
      "Real Time Risk / Threat Detection | Compliance Automation | Audit reporting augmentation | Audit task automation",
  },
];

export default function OurVision() {
  return (
    <section
      id="outcomes"
      className="w-full bg-[#f9f7ef] border-b border-neutral-300/60"
    >
      <div className="outcomes mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8 lg:py-28">
        <div className="outcomes__header mb-8 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1569a9]">
              Our vision
            </p>
            <h2 className="mt-3 max-w-xl text-balance text-2xl font-bold tracking-[-0.02em] text-neutral-900 md:mt-4 md:text-3xl md:tracking-[-0.035em] lg:text-4xl">
              Agentic AI acceleration, structured around business outcomes.
            </h2>
          </div>
          <div>
            <p className="max-w-2xl text-base leading-6 md:text-lg md:leading-8 text-neutral-600">
              Our Agentic AI Acceleration platform provides AI Accelerators
              &amp; Playgrounds helping Enterprises embrace Artificial General
              Intelligence in a structured manner, enabling Business Outcomes
              like:
            </p>
            <Link
              href="/product"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#1569a9] hover:underline md:mt-6"
            >
              Explore platform <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="outcomes__grid grid border-t border-neutral-300/80 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {OUTCOMES.map((outcome, index) => {
            const Icon = outcome.icon;
            return (
              <article
                key={outcome.title}
                className={`outcomes__item flex min-h-[auto] flex-col border-b border-l border-neutral-300/80 p-5 md:p-8 ${
                  index % 3 !== 2 ? "xl:border-r" : ""
                } ${index % 2 === 0 ? "md:border-r xl:border-r" : ""} ${
                  index === 5 ? "border-r" : ""
                }`}
              >
                <Icon
                  size={22}
                  strokeWidth={1.6}
                  className="text-[#1569a9]"
                  aria-hidden="true"
                />
                <h3 className="mt-6 max-w-sm text-balance text-xl font-semibold tracking-tight text-neutral-900 md:mt-10 md:text-2xl">
                  {outcome.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600 md:mt-4">
                  {outcome.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
