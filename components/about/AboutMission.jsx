// Server component. Mission and vision wording is drawn from the site's own
// homepage and Organization description (no new claims).
export default function AboutMission() {
  return (
    <section
      aria-labelledby="about-mission-heading"
      className="container mx-auto mt-20 max-w-6xl px-4"
    >
      <h2 id="about-mission-heading" className="text-center text-3xl md:text-5xl mb-10">
        Our mission and vision
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-md border p-6 md:p-8">
          <h3 className="text-xl md:text-2xl">Mission</h3>
          <p className="mt-3 text-base leading-7 text-neutral-600">
            Help enterprises build an AI-native workforce, with agentic AI
            accelerators, secure builder playgrounds, hands-on labs and
            role-ready AI training that turn AI ambition into operating
            advantage.
          </p>
        </div>
        <div className="rounded-md border p-6 md:p-8">
          <h3 className="text-xl md:text-2xl">Vision</h3>
          <p className="mt-3 text-base leading-7 text-neutral-600">
            Agentic AI acceleration structured around business outcomes: every
            enterprise adopting AI in a structured, measurable way, from
            customer experience and software development to compliance and
            decision making.
          </p>
        </div>
      </div>
    </section>
  );
}
