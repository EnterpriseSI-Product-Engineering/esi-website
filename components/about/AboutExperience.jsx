// Server component. Figures come from the CEO bio already published on this
// page (TeamBehindPlatform); keep the two in sync.
const FACTS = [
  ["22+", "years in software products, solutions and technology consulting"],
  ["10+", "years working in AI"],
  ["4", "AI-powered products led in engineering"],
  ["35+", "AI projects delivered"],
  ["3", "AI startups founded and built"],
];

export default function AboutExperience() {
  return (
    <section
      aria-labelledby="about-experience-heading"
      className="container mx-auto mt-20 max-w-6xl px-4"
    >
      <h2 id="about-experience-heading" className="text-center text-3xl md:text-5xl mb-3">
        Experience behind EnterpriseSI
      </h2>
      <p className="mx-auto mb-10 max-w-3xl text-center text-base md:text-lg text-neutral-600">
        Enterprise AI programs here are led by a software product leader with
        hands-on experience building and shipping AI products.
      </p>
      <dl className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {FACTS.map(([value, label]) => (
          <div key={label} className="rounded-md border p-4 text-center">
            <dt className="text-3xl font-bold text-[#1569a9]">{value}</dt>
            <dd className="mt-2 text-sm leading-5 text-neutral-600">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
