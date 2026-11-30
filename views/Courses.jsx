import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  Code2,
  Compass,
  Rocket,
  Users,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { programs } from "@/data/programs";

const icons = {
  "ai-deployment-strategist": Briefcase,
  "ai-forward-deployed-engineer": Rocket,
  "ai-strategist-business-operator": Compass,
  "ai-native-software-development": Code2,
};

const whyChooseUsPillars = [
  {
    title: "Enterprise Consulting Provenance",
    desc: "Derived directly from real Fortune 2000 client pilot turnarounds, not theoretical slides or toy examples.",
    icon: ShieldCheck,
  },
  {
    title: "Monthly Updated Research & Stacks",
    desc: "Curricula refreshed monthly to integrate state-of-the-art models (Claude 3.7, DeepSeek, o3) and evolving agent runtimes.",
    icon: Sparkles,
  },
  {
    title: "Practitioner-Led Live Cohorts",
    desc: "Learn directly from active Forward Deployed Engineers and AI transformation practitioners with live interactive Q&A.",
    icon: Users,
  },
  {
    title: "Measurable ROI & Career Acceleration",
    desc: "Equip your teams with the exact technical and operational capabilities required to lead enterprise AI transformation.",
    icon: ShieldCheck,
  },
];

const CourseCard = ({ slug, title, summary, topics, audience }) => {
  const Icon = icons[slug] ?? Compass;

  return (
    <Link
      href={`/courses/${slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-300/80 bg-[#f9f7ef] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#047857]/50 hover:shadow-xl hover:shadow-[#047857]/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#ecfdf5] via-[#d1fae5] to-[#a7f3d0] p-6 sm:p-7 text-emerald-950">
        <Icon
          className="absolute -right-6 -bottom-8 h-36 w-36 text-white/60 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none"
          aria-hidden="true"
        />
        <div className="relative flex items-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/70 text-[#047857]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
        <h3 className="relative mt-5 text-2xl font-bold leading-snug sm:min-h-[4.125rem]">
          {title}
        </h3>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="leading-relaxed text-neutral-700">{summary}</p>

        <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Core Focus Areas
        </p>
        <ul className="mt-3 mb-6 space-y-2.5">
          {topics.slice(0, 3).map((topic) => (
            <li
              key={topic}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                aria-hidden="true"
              />
              <span>{topic}</span>
            </li>
          ))}
        </ul>

        <p className="mt-auto flex items-start gap-2.5 border-t border-neutral-200 pt-4 text-sm text-neutral-600">
          <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
          <span>
            <strong>For:</strong> {audience.slice(0, 2).join(" · ")}
          </span>
        </p>

        <span className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-[#047857]/10 py-3 text-sm font-semibold text-[#047857] transition-colors group-hover:bg-[#047857] group-hover:text-white">
          Explore Program Details
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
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
            Courses & Enterprise Programs
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
            Role-specific, practitioner-led AI programs designed to transform enterprise teams
            into elite AI builders, deployment strategists, and operational leaders.
          </p>
        </div>

        {/* COURSES / PROGRAMS */}
        <section id="programs" className="scroll-mt-28 bg-[#f9f7ef]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program) => (
              <CourseCard key={program.slug} {...program} />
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
            {whyChooseUsPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-neutral-200 bg-[#f9f7ef] p-6 sm:p-7 shadow-xs hover:border-[#047857]/50 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-center gap-3.5 mb-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#047857]/10 text-[#047857]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="font-bold text-neutral-900 text-lg">{pillar.title}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom Call to Action Card */}
          <div className="mt-12 rounded-3xl bg-gradient-to-br from-[#047857] via-[#065f46] to-[#064e3b] p-8 sm:p-12 text-white text-center shadow-xl">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to upskill your team or launch your AI career?
            </h3>
            <p className="mt-3 max-w-2xl mx-auto text-emerald-100 text-base sm:text-lg">
              Explore upcoming cohort dates or speak with an enterprise transformation advisor to
              customize a program for your organization.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 font-semibold text-[#047857] shadow-sm hover:bg-emerald-50 transition-colors"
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
