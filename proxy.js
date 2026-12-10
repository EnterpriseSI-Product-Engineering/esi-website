import { NextResponse } from "next/server";
import { blogs } from "@/data/blogs";

const BLOG_SLUGS = new Set(blogs.map((b) => b.slug));

// Unknown blog slugs must return a real 404 status. With Cache Components +
// Partial Prefetching the app shell is streamed first, so notFound() inside
// the page would otherwise respond 200 (a soft 404).
export function proxy(request) {
  const slug = request.nextUrl.pathname.split("/")[3];
  if (!BLOG_SLUGS.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/thought-leadership/blogs/:slug",
};
