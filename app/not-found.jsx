import Link from "next/link";

// Rendered for unknown URLs. Next serves it with a real 404 status and
// injects <meta name="robots" content="noindex">.
export default function NotFound() {
  const links = [
    { href: "/courses", label: "Explore AI courses" },
    { href: "/pricing", label: "View pricing" },
    { href: "/thought-leadership/blogs", label: "Read the blog" },
    { href: "/about-us", label: "About EnterpriseSI" },
  ];
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-semibold tracking-widest text-neutral-500">
        ERROR 404
      </p>
      <h1 className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-4 text-neutral-600">
        The page may have moved or never existed. Try one of these instead:
      </p>
      <ul className="mt-6 flex flex-wrap justify-center gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="rounded-full border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-100"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/" className="mt-8 text-sm underline underline-offset-4">
        Back to homepage
      </Link>
    </main>
  );
}
