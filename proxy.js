import { NextResponse } from "next/server";
import { blogs } from "@/data/blogs";
import { REMOVED_BLOG_SLUGS } from "@/lib/redirects";

const BLOG_SLUGS = new Set(blogs.map((b) => b.slug));
const REMOVED = new Set(REMOVED_BLOG_SLUGS);

// Unknown blog slugs must return a real 404 status (and removed ones 410).
// With Cache Components + Partial Prefetching the app shell is streamed first,
// so notFound() inside the page would otherwise respond 200 (a soft 404).
export function proxy(request) {
  const slug = request.nextUrl.pathname.split("/")[3];
  if (REMOVED.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 410 });
  }
  if (!BLOG_SLUGS.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/thought-leadership/blogs/:slug",
};
