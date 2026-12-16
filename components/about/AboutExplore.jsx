import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

const LINKS = [
  ["Agentic AI platform", "/product", "Accelerators, playgrounds and labs for enterprise teams."],
  ["Enterprise AI training", "/solutions/business-ai-programs", "Business and technical AI programs for your workforce."],
  ["AI courses", "/courses", "Role-ready courses for individual professionals."],
  ["Pricing", "/pricing", "Plans for learners, builders and enterprises."],
  ["Insights", "/blog", "Articles on agentic AI and enterprise adoption."],
];

// Server component: crawlable internal links + an in-page contact CTA.
export default function AboutExplore() {
  return (
    <section
      aria-labelledby="about-explore-heading"
      className="container mx-auto mt-20 max-w-6xl px-4"
    >
      <h2 id="about-explore-heading" className="text-center text-3xl md:text-5xl mb-10">
        Explore what we offer
      </h2>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {LINKS.map(([label, href, text]) => (
          <li key={href} className="rounded-md border p-5">
            <Link href={href} className="text-lg font-semibold text-[#1569a9] hover:underline">
              {label}
            </Link>
            <p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center text-base md:text-lg">
        Questions about enterprise AI training?{" "}
        <Link href="/demo" className="font-semibold text-[#1569a9] underline underline-offset-4">
          Talk to our experts
        </Link>{" "}
        or write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </section>
  );
}
