"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { programs } from "@/data/programs";

const COURSE_FILTERS = [
  { id: "all", label: "All" },
  { id: "technical", label: "Technical Program" },
  { id: "business", label: "Business Program" },
  { id: "domain", label: "Domain Training" },
];

const domainInDepthCourses = [
  {
    slug: "financial-accounting-for-ai-and-software-engineer",
    title: "Financial Accounting for AI & Software Engineer",
  },
  {
    slug: "supply-chain-and-manufacturing-for-ai-and-software-engineer",
    title: "Supply Chain & Manufacturing for AI & Software Engineer",
  },
  {
    slug: "marketing-sales-service-and-commerce-for-ai-and-software-engineer",
    title: "Marketing, Sales, Service & Commerce for AI & Software Engineer",
  },
  {
    slug: "banking-and-financial-services-for-ai-and-software-engineer",
    title: "Banking & Financial Services for AI & Software Engineer",
  },
  {
    slug: "insurance",
    title: "Insurance",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
  },
  {
    slug: "life-science-pharma",
    title: "Life Science / Pharma",
  },
  {
    slug: "cpg-and-retail",
    title: "CPG & Retail",
  },
  {
    slug: "oil-and-gas",
    title: "Oil & Gas",
  },
];

const whyChooseUsPillars = [
  {
    title: "5,000+ Professionals Trained",
    desc: "We have trained more than 5,000 professionals through AI and technology learning programmes, building experience in developing and delivering capability-building initiatives at scale.",
  },
  {
    title: "4+ Years of Continuous Curriculum Evolution",
    desc: "Our curriculum has been continuously updated over the last 4+ years to reflect developments in AI technologies, tools, frameworks and enterprise implementation practices.",
  },
  {
    title: "Practitioner-Oriented Learning",
    desc: "Our programmes connect concepts with practical engineering, architecture, consulting and implementation scenarios, helping learners understand how AI solutions are designed and delivered.",
  },
  {
    title: "40 Hands-on Labs and Capstone Projects",
    desc: "Participants gain practical exposure through structured labs, technical exercises and two capstone projects focused on AI Agent and RAG application development.",
  },
  {
    title: "Exposure to Leading AI Ecosystems",
    desc: "Learn across a broad technology landscape, including OpenAI, Anthropic, Google, Microsoft, AWS and open-source AI frameworks and tools.",
  },
  {
    title: "Enterprise Implementation Perspective",
    desc: "Go beyond building prototypes. Understand architecture, security, governance, infrastructure, deployment, cost optimisation and post-production operations.",
  },
  {
    title: "Business and Technology Together",
    desc: "Develop the ability to connect enterprise business challenges with AI opportunities, solution design, implementation planning and measurable outcomes.",
  },
];

const CourseCard = ({ slug, title, overview, index, comingSoon }) => {
  const cardClass = `group relative flex flex-col justify-between border-r border-b border-neutral-300/80 bg-white p-6 sm:p-8 transition-colors duration-200 ${
    comingSoon
      ? "cursor-not-allowed bg-neutral-50/60"
      : "hover:bg-[#f4f8fc]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1569a9]"
  }`;

  const metaLine = [overview?.duration, overview?.trackLabel]
    .filter(Boolean)
    .join(" · ");

  const content = (
    <>
      <div>
        {/* Status Pill */}
        <span
          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium ${
            comingSoon
              ? "border-neutral-200 bg-neutral-100 text-neutral-500"
              : "border-neutral-200 bg-white text-neutral-800"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              comingSoon ? "bg-neutral-400" : "bg-neutral-900"
            }`}
          />
          {comingSoon ? "Coming Soon" : "Live"}
        </span>

        {/* Course Title */}
        <h3
          className={`mt-4 text-xl sm:text-2xl font-semibold tracking-tight leading-snug ${
            comingSoon
              ? "text-neutral-500"
              : "text-neutral-900 group-hover:text-[#1569a9] transition-colors duration-200"
          }`}
        >
          {title}
        </h3>

        {/* Duration · Track Metadata */}
        {metaLine && (
          <p className="mt-2.5 text-xs sm:text-sm text-neutral-500">
            {metaLine}
          </p>
        )}
      </div>

      {/* Bottom Row: Action + Outlined Index Number */}
      <div className="mt-8 flex items-end justify-between gap-4">
        {comingSoon ? (
          <span className="text-xs sm:text-sm font-medium text-neutral-400">
            Upcoming Cohort
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-neutral-700 group-hover:text-[#1569a9] transition-colors">
            <span>Explore Program</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        )}

        <span
          aria-hidden="true"
          className={`select-none text-3xl sm:text-4xl font-bold leading-none text-transparent [-webkit-text-stroke:1.25px_#d4d4d8] ${
            comingSoon
              ? ""
              : "transition-all duration-200 group-hover:[-webkit-text-stroke:1.25px_#1569a9]"
          }`}
        >
          {index + 1}
        </span>
      </div>
    </>
  );

  if (comingSoon) {
    return (
      <div aria-disabled="true" className={cardClass}>
        {content}
      </div>
    );
  }

  return (
    <Link href={`/courses/${slug}`} className={cardClass}>
      {content}
    </Link>
  );
};

const Courses = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPrograms =
    activeFilter === "technical"
      ? programs.filter((p) => p.overview?.track === "engineering")
      : activeFilter === "business"
        ? programs.filter((p) => p.overview?.track === "strategy")
        : programs;

  const showPrograms = activeFilter !== "domain";
  const showDomain = activeFilter === "all" || activeFilter === "domain";

  return (
    <div className="pt-32 md:pt-40 pb-20 bg-[#f9f7ef] min-h-screen">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Main Header + Filter Bar */}
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight leading-tight">
            Advance Your Career in{" "}
            <span className="text-[#1569a9]">Applied Agentic AI</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
            Learn directly from practitioners through structured modules, live
            AI labs, and real-world use cases, building the skills to design
            workflows, ship intelligent agents, and deploy enterprise AI.
          </p>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter courses by category"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-xl bg-[#f2efe4] border border-neutral-300/80"
          >
            {COURSE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] ${
                    isActive
                      ? "bg-[#1569a9] text-white shadow-xs"
                      : "text-neutral-700 hover:text-neutral-900"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* COURSES / PROGRAMS */}
        {showPrograms && (
          <section id="programs" className="scroll-mt-28 bg-[#f9f7ef]">
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-neutral-300/80 bg-white max-w-5xl mx-auto">
              {filteredPrograms.map((program, index) => (
                <CourseCard
                  key={program.slug}
                  slug={program.slug}
                  title={program.title}
                  overview={program.overview}
                  index={index}
                  comingSoon={program.comingSoon}
                />
              ))}
            </div>
          </section>
        )}

        {/* DOMAIN IN-DEPTH */}
        {showDomain && (
          <section id="domain-in-depth" className="scroll-mt-28 bg-[#f9f7ef]">
            <div className="max-w-5xl mx-auto mb-8 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
                Domain in-Depth
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-neutral-300/80 bg-white max-w-5xl mx-auto">
              {domainInDepthCourses.map((course, index) => (
                <CourseCard
                  key={course.slug}
                  slug={course.slug}
                  title={course.title}
                  overview={{ trackLabel: "Domain in-Depth" }}
                  index={index}
                  comingSoon
                />
              ))}
            </div>
          </section>
        )}

        {/* WHY CHOOSE US */}
        <section id="why-choose-us" className="scroll-mt-28 border-t border-neutral-200 pt-16 bg-[#f9f7ef]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
              Why EnterpriseSI?
            </h2>
            <p className="mt-3 text-lg sm:text-xl font-semibold text-[#1569a9]">
              Learn AI from an Organisation Focused on Real-World AI Capability Building
            </p>
            <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
              EnterpriseSI combines AI engineering knowledge, practical learning and
              enterprise-focused programme design to help professionals develop skills that
              can be applied to real implementation environments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseUsPillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`rounded-2xl border border-neutral-200 bg-white/80 p-6 sm:p-7 shadow-xs hover:border-[#1569a9]/50 hover:shadow-md transition-all duration-200 ${
                  idx === whyChooseUsPillars.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <h3 className="font-bold text-neutral-900 text-lg mb-2">{pillar.title}</h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#1569a9]/25 bg-[#f4f8fc] p-6 sm:p-7 text-center">
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed max-w-3xl mx-auto">
              <strong className="font-semibold text-neutral-900">Our Approach:</strong>{" "}
              We aim to make AI learning practical, implementation-oriented and relevant to
              the evolving needs of enterprise technology teams and professionals.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Courses;
