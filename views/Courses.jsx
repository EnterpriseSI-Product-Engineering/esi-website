import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { programs } from "@/data/programs";

const whyChooseUsPillars = [
  {
    title: "Enterprise Consulting Provenance",
    desc: "Derived directly from real Fortune 2000 client pilot turnarounds, not theoretical slides or toy examples.",
  },
  {
    title: "Monthly Updated Research & Stacks",
    desc: "Curricula refreshed monthly to integrate state-of-the-art models (Claude 3.7, DeepSeek, o3) and evolving agent runtimes.",
  },
  {
    title: "Practitioner-Led Live Cohorts",
    desc: "Learn directly from active Forward Deployed Engineers and AI transformation practitioners with live interactive Q&A.",
  },
  {
    title: "Measurable ROI & Career Acceleration",
    desc: "Equip your teams with the exact technical and operational capabilities required to lead enterprise AI transformation.",
  },
];

const CourseCard = ({ slug, title, index, comingSoon }) => {
  const cardClass = `group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-2xl border border-neutral-300/80 bg-[#fffdf7] p-6 text-center shadow-xs transition-all duration-300 ${
    comingSoon
      ? "cursor-not-allowed opacity-80"
      : "hover:-translate-y-1 hover:border-[#1569a9]/60 hover:shadow-xl hover:shadow-[#1569a9]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f9f7ef] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
  }`;

  const content = (
    <>
      {!comingSoon && (
        <>
          {/* Subtle architectural dot-grid reveal on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#1569a9_1px,transparent_1px)] [background-size:14px_14px] opacity-0 transition-opacity duration-300 group-hover:opacity-[0.08]"
          />

          {/* Soft radial glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-[#1569a9]/10 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </>
      )}

      {/* Subtle decorative index */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-4 left-4 font-mono text-2xl font-extrabold tracking-tighter text-neutral-900/[0.06] ${
          comingSoon ? "" : "transition-colors duration-300 group-hover:text-[#1569a9]/20"
        }`}
      >
        0{index + 1}
      </span>

      <h3
        className={`relative z-10 text-base sm:text-lg font-bold text-neutral-900 leading-snug ${
          comingSoon ? "" : "transition-colors duration-200 group-hover:text-[#1569a9]"
        }`}
      >
        {title}
      </h3>

      {comingSoon ? (
        <span className="mt-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Coming Soon
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-[#f9f7ef] text-neutral-500 transition-all duration-300 group-hover:border-[#1569a9] group-hover:bg-[#1569a9] group-hover:text-white group-hover:scale-105"
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      )}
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
  return (
    <div className="pt-32 md:pt-40 pb-20 bg-[#f9f7ef] min-h-screen">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Main Header */}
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
        </div>

        {/* COURSES / PROGRAMS */}
        <section id="programs" className="scroll-mt-28 bg-[#f9f7ef]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {programs.map((program, index) => (
              <CourseCard
                key={program.slug}
                slug={program.slug}
                title={program.title}
                index={index}
                comingSoon={program.comingSoon}
              />
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section id="why-choose-us" className="scroll-mt-28 border-t border-neutral-200 pt-16 bg-[#f9f7ef]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
              Why Choose EnterpriseSI
            </h2>
            <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
              We bring proven enterprise delivery playbooks and elite practitioner faculty to ensure
              every learner emerges sponsor-grade and deployment-ready.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseUsPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-neutral-200 bg-[#f9f7ef] p-6 sm:p-7 shadow-xs hover:border-[#1569a9]/50 hover:shadow-md transition-all duration-200"
              >
                <h3 className="font-bold text-neutral-900 text-lg mb-2">{pillar.title}</h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Call to Action Card */}
          <div className="mt-12 rounded-3xl bg-gradient-to-br from-[#1569a9] via-[#0d5a8f] to-[#083e66] p-8 sm:p-12 text-white text-center shadow-xl">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to upskill your team or launch your AI career?
            </h3>
            <p className="mt-3 max-w-2xl mx-auto text-blue-100 text-base sm:text-lg">
              Explore upcoming cohort dates or speak with an enterprise transformation advisor to
              customize a program for your organization.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 font-semibold text-[#1569a9] shadow-sm hover:bg-blue-50 transition-colors"
              >
                Enroll in Next Cohort
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-8 py-3.5 font-semibold text-white hover:bg-white/20 transition-colors"
              >
                Talk to an Enterprise Advisor
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Courses;
