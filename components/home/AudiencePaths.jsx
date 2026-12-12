import Link from "next/link";
import { ArrowRight, Building2, GraduationCap } from "lucide-react";

const TEAM_LINKS = [
  ["Business AI Programs", "/solutions/business-ai-programs"],
  ["Technical AI Programs", "/solutions/ai-technical-programs"],
  ["AI Talent Transformation Strategy", "/solutions/ai-talent-transformation-strategy"],
  ["AI Forward Deployed Architect", "/solutions/ai-forward-deployed-architect"],
];

const PERSON_LINKS = [
  ["AI Deployment Strategist", "/courses/ai-deployment-strategist"],
  ["AI Forward Deployed Engineer", "/courses/ai-forward-deployed-engineer"],
  ["AI Business Operator", "/courses/ai-strategist-business-operator"],
];

function Path({ icon: Icon, eyebrow, title, text, links, cta }) {
  return (
    <div className="flex flex-col border border-neutral-300/80 bg-white/40 p-6 md:p-8">
      <Icon size={22} strokeWidth={1.6} className="text-[#1569a9]" aria-hidden="true" />
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1569a9]">
        {eyebrow}
      </p>
      <h3 className="mt-2 text-balance text-xl font-semibold tracking-tight text-neutral-900 md:text-2xl">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-neutral-600 md:text-base md:leading-7">
        {text}
      </p>
      <ul className="mt-5 space-y-2 text-sm">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="inline-block py-1 text-neutral-800 underline-offset-4 hover:text-[#1569a9] hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={cta.href}
        className="mt-5 inline-flex items-center gap-2 py-1.5 text-sm font-medium text-[#1569a9] hover:underline"
      >
        {cta.label} <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </div>
  );
}

// Two clearly separate entry points (B2B vs B2C) with crawlable links.
export default function AudiencePaths() {
  return (
    <section
      id="who-we-help"
      aria-labelledby="who-we-help-heading"
      className="w-full border-b border-neutral-300/60 bg-[#f9f7ef]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <h2
          id="who-we-help-heading"
          className="max-w-2xl text-balance text-2xl font-bold tracking-[-0.02em] text-neutral-900 md:text-3xl lg:text-4xl"
        >
          AI training for enterprise teams and individual professionals
        </h2>
        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2">
          <Path
            icon={Building2}
            eyebrow="For companies"
            title="Enterprise AI training programs"
            text="Skill business and technical teams in agentic AI with hands-on labs, accelerators and talent transformation programs built around your use cases."
            links={TEAM_LINKS}
            cta={{ label: "Request a demo", href: "/demo" }}
          />
          <Path
            icon={GraduationCap}
            eyebrow="For individuals"
            title="Role-ready AI courses"
            text="Structured, hands-on AI courses for professionals building careers as AI strategists, operators and forward deployed engineers."
            links={PERSON_LINKS}
            cta={{ label: "Explore all courses", href: "/courses" }}
          />
        </div>
      </div>
    </section>
  );
}
