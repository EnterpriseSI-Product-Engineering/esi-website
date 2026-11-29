import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  Code2,
  Compass,
  Rocket,
  Users,
  Target,
  BookOpen,
  Layers,
  ShieldCheck,
  Award,
  Clock,
  Sparkles,
  Cpu,
} from "lucide-react";
import { programs } from "@/data/programs";

const icons = {
  "ai-deployment-strategist": Briefcase,
  "ai-forward-deployed-engineer": Rocket,
  "ai-strategist-business-operator": Compass,
  "ai-native-software-development": Code2,
};

const targetRoles = [
  {
    role: "AI Forward Deployed Engineer",
    badge: "Technical Builders & Architects",
    icon: Rocket,
    desc: "For software engineers, AI/ML engineers, and technical architects who build, deploy, and scale production-grade multi-agent swarms, GraphRAG, and MCP integrations.",
    linkedSlug: "ai-forward-deployed-engineer",
  },
  {
    role: "AI Deployment Strategist",
    badge: "Consultants & Delivery Leaders",
    icon: Briefcase,
    desc: "For client-facing management consultants, solution managers, and engagement leads who translate ambiguous business requirements into high-ROI AI deliverables.",
    linkedSlug: "ai-deployment-strategist",
  },
  {
    role: "AI Strategist / Business Operator",
    badge: "Operational & Functional Leaders",
    icon: Compass,
    desc: "For COOs, VPs, and functional teams (Finance, Sales, Ops, HR) who identify automation bottlenecks and deploy no-code agents and document workflows.",
    linkedSlug: "ai-strategist-business-operator",
  },
  {
    role: "AI-Native Software Developer",
    badge: "Engineering Squads & Developers",
    icon: Code2,
    desc: "For developers and tech leads adopting autonomous coding agents (Claude Code, Cursor), Spec-Driven Development, and repository-grounded AGENTS.md rules.",
    linkedSlug: "ai-native-software-development",
  },
];

const curriculumHighlights = [
  {
    title: "40 to 80 Hours of Deep Instruction",
    desc: "Comprehensive multi-week curricula designed for working professionals, balancing conceptual depth with live execution.",
    icon: Clock,
  },
  {
    title: "40+ Hands-on Production Labs",
    desc: "Participants build and test live agents inside pre-configured cloud GPU sandboxes with real enterprise vector databases.",
    icon: Cpu,
  },
  {
    title: "Open Standards (MCP & Agent Skills)",
    desc: "First-class mastery of Model Context Protocol (MCP), Agent Skills, and GitHub Spec Kit for reproducible architectures.",
    icon: Layers,
  },
  {
    title: "Sponsor-Grade Capstone Evaluations",
    desc: "Every program concludes with rigorous capstone assessments that produce tangible, executive-ready deliverables.",
    icon: Award,
  },
];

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
    icon: Target,
  },
];

const CourseCard = ({ slug, title, summary, topics, audience, curriculum }) => {
  const Icon = icons[slug] ?? Compass;
  const hours = curriculum?.totalHours ?? 40;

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
        <div className="relative flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/70 text-[#047857]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-[#047857]/30 bg-white/60 px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
              {hours} Hours
            </span>
            <span className="rounded-full border border-[#047857]/30 bg-white/50 px-2.5 py-0.5 text-xs font-semibold">
              Live Cohort
            </span>
          </div>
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
    <div className="pt-32 md:pt-40 pb-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Main Header */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#047857]/10 border border-[#047857]/20 text-[#047857] text-xs font-semibold tracking-wide uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Enterprise AI Education & Enablement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight leading-tight">
            Courses & Enterprise Programs
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
            Role-specific, practitioner-led AI programs designed to transform enterprise teams
            into elite AI builders, deployment strategists, and operational leaders.
          </p>
        </div>

        {/* ========================================================= */}
        {/* STEP 1: EXPLAINING THE ROLES FOR WHOM IT IS BUILT */}
        {/* ========================================================= */}
        <section id="roles" className="scroll-mt-28">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#047857]/10 border border-[#047857]/20 text-[#047857] text-xs font-semibold tracking-wide uppercase mb-3">
              <Target className="w-3.5 h-3.5" />
              <span>Step 1 · Target Roles</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
              Built for Modern Enterprise AI Roles
            </h2>
            <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
              Successful enterprise AI adoption requires specialized skills across both business
              and engineering. Our courses are specifically designed for four distinct profiles:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {targetRoles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-neutral-200 bg-[#f9f7ef] p-6 sm:p-7 shadow-xs hover:border-[#047857]/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#047857] border border-neutral-200 shadow-xs">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="rounded-full bg-[#047857]/10 px-3 py-1 text-xs font-semibold text-[#047857]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-2">{item.role}</h3>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-neutral-200/80">
                    <Link
                      href={`/courses/${item.linkedSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065f46]"
                    >
                      View role curriculum &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================================= */}
        {/* STEP 2: EXPLAINING THE PROGRAMS */}
        {/* ========================================================= */}
        <section id="programs" className="scroll-mt-28 border-t border-neutral-200 pt-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#047857]/10 border border-[#047857]/20 text-[#047857] text-xs font-semibold tracking-wide uppercase mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Step 2 · Our Programs</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
              Explore Our Live Cohort Programs
            </h2>
            <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
              Each program combines structured live lectures, interactive sandbox labs, and
              mentor feedback to take you from foundational concepts to production deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program) => (
              <CourseCard key={program.slug} {...program} />
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* STEP 3: CURRICULUM ARCHITECTURE */}
        {/* ========================================================= */}
        <section id="curriculum-overview" className="scroll-mt-28 border-t border-neutral-200 pt-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#047857]/10 border border-[#047857]/20 text-[#047857] text-xs font-semibold tracking-wide uppercase mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Step 3 · Curriculum Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
              Rigorous, Lab-First Curriculum Design
            </h2>
            <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
              Every course is built around deep hands-on execution rather than passive observation.
              Here is what defines our curriculum standard:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {curriculumHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs flex flex-col justify-between hover:border-[#047857]/40 hover:shadow-md transition-all duration-200"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#047857]/10 text-[#047857] mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-neutral-900 text-base mb-2">{item.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================================= */}
        {/* STEP 4: WHY CHOOSE US */}
        {/* ========================================================= */}
        <section id="why-choose-us" className="scroll-mt-28 border-t border-neutral-200 pt-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#047857]/10 border border-[#047857]/20 text-[#047857] text-xs font-semibold tracking-wide uppercase mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Step 4 · Enterprise Advantage</span>
            </div>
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
