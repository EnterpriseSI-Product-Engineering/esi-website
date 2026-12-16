import Link from "next/link";

const SOLUTIONS = [
  ["Corporate AI training", "/corporate-training"],
  ["AI talent transformation strategy", "/solutions/ai-talent-transformation-strategy"],
  ["Business AI programs", "/solutions/business-ai-programs"],
  ["Technical AI programs", "/solutions/ai-technical-programs"],
  ["AI Forward Deployed Architect", "/solutions/ai-forward-deployed-architect"],
  ["Agentic AI Builder Playground", "/product/agentic-ai-builder-playground"],
  ["Agentic AI business pilot accelerators", "/product/agentic-ai-business-pilot-accelerators"],
];

export default function RelatedSolutions({ current }) {
  return (
    <nav aria-labelledby="related-solutions" className="mx-auto max-w-6xl px-4 pb-16">
      <h2 id="related-solutions" className="text-2xl font-bold text-neutral-900">
        Related enterprise solutions
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SOLUTIONS.filter(([, href]) => href !== current).map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="font-medium text-[#1569a9] hover:underline">{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
