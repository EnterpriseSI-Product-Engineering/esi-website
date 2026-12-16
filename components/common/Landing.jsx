import Link from "next/link";

// Small server-side building blocks shared by the landing pages.
export const Page = ({ children }) => (
  <div className="min-h-screen bg-[#f9f7ef] px-4 pb-24 pt-32 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-6xl space-y-16">{children}</div>
  </div>
);

export const Hero = ({ title, intro, children }) => (
  <header className="max-w-3xl">
    <h1 className="text-3xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
      {title}
    </h1>
    <p className="mt-5 text-base leading-relaxed text-neutral-700 sm:text-lg">{intro}</p>
    {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
  </header>
);

export const Button = ({ href, secondary, children }) => (
  <Link
    href={href}
    className={`rounded-xl px-6 py-3 font-semibold transition-colors ${
      secondary
        ? "border border-[#1569a9]/40 text-[#1569a9] hover:bg-white"
        : "bg-[#1569a9] text-white hover:bg-[#0d5a8f]"
    }`}
  >
    {children}
  </Link>
);

export const TextLink = ({ href, children }) => (
  <Link href={href} className="font-medium text-[#1569a9] underline underline-offset-4">
    {children}
  </Link>
);

export const Section = ({ id, title, intro, children }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28">
    <h2 id={`${id}-heading`} className="text-2xl font-bold text-neutral-900 sm:text-3xl">
      {title}
    </h2>
    {intro && <p className="mt-3 max-w-3xl leading-7 text-neutral-700">{intro}</p>}
    <div className="mt-6">{children}</div>
  </section>
);

// items: [{ title, text, meta?, href? }]
export const Cards = ({ items }) => (
  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map(({ title, text, meta, href }) => (
      <li key={title} className="rounded-2xl border border-neutral-200 bg-white/70 p-6">
        <h3 className="text-lg font-semibold text-neutral-900">
          {href ? <TextLink href={href}>{title}</TextLink> : title}
        </h3>
        {meta && <p className="mt-1 text-sm font-medium text-[#1569a9]">{meta}</p>}
        <p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p>
      </li>
    ))}
  </ul>
);
