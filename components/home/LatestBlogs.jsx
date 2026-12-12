import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogs } from "@/data/blogs";

// Server-rendered links to the newest posts, so the homepage passes
// internal link equity to the blog.
export default function LatestBlogs() {
  const posts = [...blogs]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

  return (
    <section
      id="latest-blogs"
      aria-labelledby="latest-blogs-heading"
      className="w-full border-b border-neutral-300/60 bg-[#f9f7ef]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="latest-blogs-heading"
            className="max-w-xl text-balance text-2xl font-bold tracking-[-0.02em] text-neutral-900 md:text-3xl lg:text-4xl"
          >
            Latest insights on agentic AI
          </h2>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1569a9] hover:underline"
          >
            All articles <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="flex flex-col border border-neutral-300/80 bg-white/40 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1569a9]">
                {post.category}
              </p>
              <h3 className="mt-3 line-clamp-4 text-lg font-semibold tracking-tight text-neutral-900">
                <Link href={`/blog/${post.slug}`} className="hover:text-[#1569a9]">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-600">
                {post.excerpt}
              </p>
              <time dateTime={post.publishedAt} className="mt-4 text-xs text-neutral-500">
                {post.date}
              </time>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
