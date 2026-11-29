"use client";

import { Bot, Cpu, ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";

const PILLARS = [
  {
    icon: Bot,
    title: "Agentic Systems",
    description:
      "Multi-agent workflows that act on their own, with humans in control.",
  },
  {
    icon: Cpu,
    title: "Instant Sandboxes",
    description:
      "Secure cloud environments with A100/V100 GPUs, enterprise templates and our StacBot AI companion.",
  },
  {
    icon: ShieldCheck,
    title: "Governed and Audit-Ready",
    description:
      "Built-in guardrails, compliance automation and chain-of-custody tracking at every step.",
    wide: true,
  },
];

const IconBox = ({ icon: Icon }) => (
  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#047857]/10 text-[#047857]">
    <Icon className="h-5 w-5" aria-hidden="true" />
  </span>
);

// Scroll into view: the outline is drawn (design), then the card fills in (build).
// `delay` is the custom value passed by each BuildCard.
const outline = {
  design: { pathLength: 0, opacity: 0 },
  build: (delay) => ({
    pathLength: 1,
    opacity: [1, 1, 0],
    transition: {
      pathLength: { delay, duration: 0.5, ease: "easeInOut" },
      opacity: { delay, duration: 1.1, times: [0, 0.75, 1] },
    },
  }),
};

const surface = {
  design: { clipPath: "inset(0% 0% 100% 0% round 1.5rem)" },
  build: (delay) => ({
    clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
    transition: { delay: delay + 0.4, duration: 0.45, ease: "easeOut" },
  }),
};

const BuildCard = ({ delay, className = "", children }) => (
  // The wrapper is what gets observed: a fully clipped element never counts as in view.
  <motion.div
    initial="design"
    whileInView="build"
    viewport={{ once: true, amount: 0.25 }}
    className={`relative grid ${className}`}
  >
    <motion.div
      variants={surface}
      custom={delay}
      className="grid motion-reduce:![clip-path:none]"
    >
      {children}
    </motion.div>
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible motion-reduce:hidden"
      aria-hidden="true"
    >
      <motion.rect
        variants={outline}
        custom={delay}
        width="100%"
        height="100%"
        rx="24"
        fill="none"
        stroke="#047857"
        strokeWidth="2"
      />
    </svg>
  </motion.div>
);

export default function AboutShortDesc() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-[#f9f7ef] border-b border-neutral-300/60"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center mb-12 md:mb-16 motion-reduce:!opacity-100 motion-reduce:!transform-none"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#047857]">
            About EnterpriseSI
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight leading-tight">
            Turn AI Ambition into{" "}
            <span className="text-[#047857]">Operating Advantage</span>
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Featured card */}
          <BuildCard delay={0} className="md:col-span-2 lg:col-span-1 lg:row-span-2">
            <article className="relative flex flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-gradient-to-br from-[#ecfdf5] via-[#d1fae5] to-[#a7f3d0] p-8 text-emerald-950">
              <Zap
                className="absolute -right-10 -top-10 h-56 w-56 text-white/60"
                aria-hidden="true"
              />
              <p className="relative">
                <span className="block text-7xl lg:text-8xl font-bold tracking-tighter leading-none">
                  50%+
                </span>
                <span className="mt-3 block text-lg text-emerald-900">
                  shorter AI pilot cycles
                </span>
              </p>
              <div className="relative">
                <h3 className="text-2xl font-bold">Ready-to-Deploy Accelerators</h3>
                <p className="mt-2 leading-relaxed text-emerald-900">
                  Proven copilots for Finance, Auditing, Risk and Operations,
                  built to reach production fast.
                </p>
              </div>
            </article>
          </BuildCard>

          {PILLARS.map(({ icon, title, description, wide }, index) => (
            <BuildCard
              key={title}
              delay={(index + 1) * 0.15}
              className={wide ? "md:col-span-2" : ""}
            >
              <article
                className={`rounded-3xl border border-neutral-300/80 bg-[#f9f7ef] p-7 transition-colors hover:border-[#047857]/50 ${
                  wide ? "flex flex-col sm:flex-row sm:items-center gap-5" : ""
                }`}
              >
                <IconBox icon={icon} />
                <div>
                  <h3
                    className={`text-xl font-bold text-neutral-900 ${wide ? "" : "mt-8"}`}
                  >
                    {title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-neutral-600">
                    {description}
                  </p>
                </div>
              </article>
            </BuildCard>
          ))}
        </div>
      </div>
    </section>
  );
}
