import Link from "next/link";
import {
  Users,
  Target,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  BookOpen,
  Award,
  ShieldCheck,
  ArrowRight,
  Layers,
  Clock,
  Briefcase,
  ChevronRight,
} from "lucide-react";
import { getProgram } from "@/data/programs";
import CourseHero from "@/components/courses/CourseHero";
import Curriculum from "@/components/courses/Curriculum";
import CourseUpdatesForm from "@/components/courses/CourseUpdatesForm";

const linkClass =
  "font-semibold text-[#047857] underline underline-offset-4 hover:text-[#065f46] inline-flex items-center gap-1";

const SectionBadge = ({ icon: Icon, children }) => (
  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#047857]/10 border border-[#047857]/20 text-[#047857] text-xs font-semibold tracking-wide uppercase mb-3">
    <Icon className="w-3.5 h-3.5" />
    <span>{children}</span>
  </div>
);

const ProgramDetail = ({ slug }) => {
  const program = getProgram(slug);

  if (!program) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-32 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">Program Not Found</h1>
        <p className="mt-2 text-neutral-600">The requested program could not be located.</p>
        <Link
          href="/courses"
          className="mt-6 inline-flex items-center gap-2 text-[#047857] font-semibold underline"
        >
          &larr; Back to all courses
        </Link>
      </div>
    );
  }

  const role = program.role ?? {
    title: program.title,
    subtitle: `Built for ${program.audience?.join(", ")}`,
    overview: program.summary,
    builtFor: program.audience?.map((a) => ({ title: a, desc: `Tailored for ${a}` })) ?? [],
    responsibilities: program.topics ?? [],
  };

  const programDetails = program.programDetails ?? {
    tagline: program.summary,
    overview: program.summary,
    methodology: [],
    keyOutcomes: program.curriculum?.outcomes ?? [],
  };

  const whyChooseUs = program.whyChooseUs ?? [
    {
      title: "Battle-Tested Enterprise Curriculum",
      desc: "Designed from real-world enterprise deployments across Fortune 2000 clients.",
    },
    {
      title: "Production-Grade Hands-on Sandboxes",
      desc: "Work with real GPU runtimes, vector databases, and enterprise MCP integrations.",
    },
    {
      title: "Practitioner-Led Instruction",
      desc: "Learn from seasoned AI architects actively building and delivering production systems.",
    },
    {
      title: "Monthly Updated Content",
      desc: "Stay ahead with monthly updates covering the latest models, tools, and regulatory requirements.",
    },
  ];

  return (
    <div className="w-full bg-[#f9f7ef] min-h-screen">
      <CourseHero program={program} />

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 md:py-20 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_22rem] bg-[#f9f7ef]">
        {/* Main Left Column: 1. Role -> 2. Program -> 3. Curriculum -> 4. Why Choose Us */}
        <div className="space-y-16">
          {/* ========================================================= */}
          {/* 1. EXPLAINING THE ROLE FOR WHOM IT IS BUILT */}
          {/* ========================================================= */}
          <section id="role" className="scroll-mt-28 bg-[#f9f7ef]">
            <SectionBadge icon={Target}>Step 1 · Target Role & Audience</SectionBadge>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              The Role: {role.title}
            </h2>
            <p className="mt-1 text-base sm:text-lg font-medium text-[#047857]">
              {role.subtitle}
            </p>

            <div className="mt-5 rounded-2xl border border-neutral-200 bg-[#f9f7ef] p-6 sm:p-7 shadow-xs">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                Why This Role Matters Today
              </h3>
              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
                {role.overview}
              </p>
            </div>

            {/* Who It Is Built For Grid */}
            <div className="mt-8">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-[#047857]" />
                Who This Program Is Built For
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {role.builtFor.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between rounded-xl border border-neutral-200/90 bg-[#f9f7ef] p-5 shadow-xs hover:border-[#047857]/40 hover:shadow-md transition-all duration-200"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#047857]/10 text-xs font-bold text-[#047857]">
                          {idx + 1}
                        </span>
                        <h4 className="font-semibold text-neutral-900 text-sm sm:text-base">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Responsibilities */}
            {role.responsibilities?.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-bold text-neutral-900 mb-3 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#047857]" />
                  Key Responsibilities You Will Master
                </h3>
                <div className="rounded-xl border border-neutral-200/80 bg-[#f9f7ef] p-5 shadow-xs">
                  <ul className="space-y-3">
                    {role.responsibilities.map((resp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-neutral-700 text-sm sm:text-base leading-relaxed"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </section>

          {/* ========================================================= */}
          {/* 2. EXPLAINING THE PROGRAM */}
          {/* ========================================================= */}
          <section id="program" className="scroll-mt-28 border-t border-neutral-200 pt-12 bg-[#f9f7ef]">
            <SectionBadge icon={BookOpen}>Step 2 · Program Architecture</SectionBadge>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              About the Program
            </h2>
            <p className="mt-1 text-base sm:text-lg font-medium text-[#047857]">
              {programDetails.tagline}
            </p>

            <p className="mt-4 text-base sm:text-lg text-neutral-700 leading-relaxed">
              {programDetails.overview}
            </p>

            {/* Questions Solved / Burning Challenges */}
            <div className="mt-8">
              <h3 className="text-lg font-bold text-neutral-900 mb-3 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#047857]" />
                Do you catch yourself asking any of these?
              </h3>
              <div className="space-y-2.5">
                {program.questions.map((question, i) => (
                  <div
                    key={question}
                    className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-[#f9f7ef] p-4 text-sm sm:text-base text-neutral-800"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#047857]/15 text-xs font-bold text-[#047857]">
                      Q{i + 1}
                    </span>
                    <span className="font-medium">{question}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Methodology */}
            {programDetails.methodology?.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#047857]" />
                  How the Program Works
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {programDetails.methodology.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-neutral-200 bg-[#f9f7ef] p-5 shadow-xs"
                    >
                      <h4 className="font-semibold text-neutral-900 text-sm sm:text-base mb-1">
                        {m.title}
                      </h4>
                      <p className="text-sm text-neutral-600 leading-relaxed">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* What you will be able to do / Key outcomes */}
            <div className="mt-8">
              <h3 className="text-lg font-bold text-neutral-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#047857]" />
                What You Will Be Able to Do
              </h3>
              <div className="rounded-xl border border-neutral-200/80 bg-[#f9f7ef] p-5 shadow-xs">
                <ul className="space-y-3">
                  {(program.curriculum?.outcomes ?? programDetails.keyOutcomes).map(
                    (outcome, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-neutral-700 text-sm sm:text-base leading-relaxed"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 3. CURRICULUM */}
          {/* ========================================================= */}
          <section id="curriculum" className="scroll-mt-28 border-t border-neutral-200 pt-12 bg-[#f9f7ef]">
            <SectionBadge icon={Layers}>Step 3 · Detailed Curriculum</SectionBadge>
            {program.curriculum ? (
              <Curriculum curriculum={program.curriculum} />
            ) : (
              <div id="syllabus" className="scroll-mt-28 bg-[#f9f7ef]">
                <h2 className="text-2xl font-bold text-neutral-900">Curriculum Topics</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-base sm:text-lg text-neutral-700">
                  {program.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* ========================================================= */}
          {/* 4. WHY CHOOSE US */}
          {/* ========================================================= */}
          <section id="why-choose-us" className="scroll-mt-28 border-t border-neutral-200 pt-12 bg-[#f9f7ef]">
            <SectionBadge icon={ShieldCheck}>Step 4 · Enterprise Advantage</SectionBadge>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Why Choose EnterpriseSI
            </h2>
            <p className="mt-2 text-base sm:text-lg text-neutral-600 leading-relaxed">
              We specialize in turning theoretical AI concepts into battle-tested enterprise
              execution through proven deployment frameworks and practitioner-led instruction.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyChooseUs.map((usp, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-neutral-200 bg-[#f9f7ef] p-6 shadow-xs hover:border-[#047857]/50 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#047857]/10 text-[#047857]">
                      <Award className="w-5 h-5" />
                    </span>
                    <h3 className="font-bold text-neutral-900 text-base sm:text-lg">
                      {usp.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {usp.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Related Workshops or Tracks */}
            {program.related && (
              <div className="mt-8 rounded-xl border border-[#047857]/20 bg-[#ecfdf5]/50 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
                    Complementary Track
                  </p>
                  <h4 className="font-semibold text-neutral-900 text-base">
                    {program.related.label}
                  </h4>
                </div>
                <Link href={program.related.href} className={linkClass}>
                  Explore specialization <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </section>
        </div>

        {/* Sticky Sidebar Right */}
        <aside>
          <div className="space-y-4 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-neutral-300/80 bg-[#f9f7ef] p-6 sm:p-7 shadow-xs">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-bold text-neutral-900">Live Cohort</h3>
                <p className="text-right text-lg font-bold text-neutral-900">
                  {program.price ?? "Price on request"}
                </p>
              </div>
              <p className="mt-1 text-sm text-neutral-600">
                Learn live alongside an elite cohort of industry peers
              </p>

              {program.curriculum && (
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-neutral-700 bg-white/70 rounded-lg p-2.5 border border-neutral-200">
                  <Clock className="w-4 h-4 text-[#047857]" />
                  <span>{program.curriculum.totalHours} hours of comprehensive training</span>
                </div>
              )}

              <p className="mt-3 text-sm font-semibold text-neutral-900">
                {program.dates ?? "Cohort dates to be announced"}
              </p>

              <Link
                href="/demo"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#047857] py-3.5 text-center font-semibold text-white shadow-sm transition-colors hover:bg-[#065f46]"
              >
                Enroll in Program
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="mt-4 rounded-lg bg-emerald-50/80 p-3 text-center text-xs text-neutral-600">
                <Link href="/demo" className="font-semibold text-[#047857] underline">
                  Enrolling a team or enterprise? Talk to an advisor &rarr;
                </Link>
              </div>

              {/* Quick Navigation Anchor Links */}
              <div className="mt-6 pt-5 border-t border-neutral-200">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                  On this page
                </p>
                <nav className="space-y-2 text-sm">
                  <a
                    href="#role"
                    className="flex items-center justify-between text-neutral-600 hover:text-[#047857] transition-colors"
                  >
                    <span>1. The Role</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#program"
                    className="flex items-center justify-between text-neutral-600 hover:text-[#047857] transition-colors"
                  >
                    <span>2. The Program</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#syllabus"
                    className="flex items-center justify-between text-neutral-600 hover:text-[#047857] transition-colors"
                  >
                    <span>3. Curriculum</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#why-choose-us"
                    className="flex items-center justify-between text-neutral-600 hover:text-[#047857] transition-colors"
                  >
                    <span>4. Why Choose Us</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </nav>
              </div>
            </div>

            <CourseUpdatesForm course={program.title} />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ProgramDetail;
