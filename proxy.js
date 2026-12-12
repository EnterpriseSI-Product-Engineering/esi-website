import { NextResponse } from "next/server";
import { blogs } from "@/data/blogs";
import { REMOVED_BLOG_SLUGS } from "@/lib/redirects";

const BLOG_SLUGS = new Set(blogs.map((b) => b.slug));
const REMOVED = new Set(REMOVED_BLOG_SLUGS);

// Unknown blog slugs must return a real 404 status (and removed ones 410).
// With Cache Components + Partial Prefetching the app shell is streamed first,
// so notFound() inside the page would otherwise respond 200 (a soft 404).
export function proxy(request) {
  const { pathname, search } = request.nextUrl;

  // Malformed percent-encoding (e.g. "%A") is an invalid request: answer 400.
  if (/%(?![0-9A-Fa-f]{2})/.test(pathname)) {
    return new NextResponse("Bad Request", { status: 400 });
  }

  // One URL per page: any path containing capitals redirects to lowercase.
  // Percent-escapes (%C3%A9) are left untouched: their hex case is not a slug.
  const lower = pathname.replace(/(%[0-9A-Fa-f]{2})|[A-Z]/g, (m, pct) =>
    pct ? m : m.toLowerCase(),
  );
  if (lower !== pathname) {
    const url = new URL(lower + search, request.url);
    return NextResponse.redirect(url, 308);
  }

  // Only /blog/:slug reaches the checks below.
  if (!pathname.startsWith("/blog/")) return NextResponse.next();

  const slug = pathname.split("/")[2];
  if (REMOVED.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 410 });
  }
  if (!BLOG_SLUGS.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  // blog slugs (404/410 checks) + any path containing an uppercase letter
  // (case redirect). Skips Next internals and files with extensions.
  matcher: ["/blog/:slug", "/((?!_next|api|.*\\..*).*[A-Z].*)"],
};
