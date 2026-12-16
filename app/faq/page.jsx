import Breadcrumbs from "@/components/common/Breadcrumbs";
import Faq from "@/components/common/Faq";
import { Page as Shell, Hero, TextLink } from "@/components/common/Landing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "FAQ: AI Courses and Corporate Training",
  description:
    "Answers about EnterpriseSI courses and corporate AI training: formats, duration, coding requirements, pricing, labs and how to get in touch.",
  path: "/faq",
});

const COMPANIES = [
  ["What corporate training do you offer?", "Generative and agentic AI programs for business leaders, business practitioners and technical teams."],
  ["Can a program be tailored?", "Yes. We build learning paths around your employee personas and outcomes."],
  ["How do we get a quote?", "Book a demo or send us a message from the contact page."],
];
const LEARNERS = [
  ["Which courses are open?", "AI Deployment Strategist, AI Forward Deployed Engineer and AI Business Operator. AI-Native Software Development is coming soon."],
  ["Are the courses live?", "Yes, they run as instructor-led live cohorts."],
  ["Do I need to know how to code?", "Not for AI Business Operator. The engineering courses expect software or data experience."],
  ["What does a course cost?", "Live cohort pricing is on request. Self-serve lab plans are listed on the pricing page."],
];

export default function Page() {
  return (
    <Shell>
      <div>
        <Breadcrumbs items={[["FAQ", "/faq"]]} />
        <Hero title="Frequently Asked Questions" intro="Short answers for companies planning team training and for individuals choosing a course." />
      </div>
      <Faq title="For companies" items={COMPANIES} />
      <section aria-label="For individual learners">
        <h2 className="text-2xl font-bold text-neutral-900 sm:text-3xl">For individual learners</h2>
        <dl className="mt-6 space-y-6">
          {LEARNERS.map(([q, a]) => (
            <div key={q}>
              <dt className="font-semibold text-neutral-900">{q}</dt>
              <dd className="mt-1 leading-7 text-neutral-600">{a}</dd>
            </div>
          ))}
        </dl>
      </section>
      <p className="text-neutral-700">
        More: <TextLink href="/solutions/business-ai-programs">business AI programs</TextLink>, <TextLink href="/courses">courses</TextLink>,{" "}
        <TextLink href="/pricing">pricing</TextLink> and <TextLink href="/contact">contact us</TextLink>.
      </p>
    </Shell>
  );
}
