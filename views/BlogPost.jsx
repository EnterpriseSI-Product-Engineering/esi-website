import { notFound } from "next/navigation";
import Link from "next/link";
import { Sparkles, Calendar, ArrowLeft, Mail, Phone } from "lucide-react";
import { getBlogBySlug, blogs } from "@/data/blogs";
import JsonLd from "@/components/common/JsonLd";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const toId = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const ContentBlock = ({ block }) => {
  switch (block.type) {
    case "heading":
      return (
        <h2 id={toId(block.text)} className="scroll-mt-28 text-2xl md:text-3xl font-bold text-neutral-900 mt-12 mb-4">
          {block.text}
        </h2>
      );
    case "subheading":
      return (
        <h3 className="text-xl font-semibold text-neutral-900 mt-8 mb-3">
          {block.text}
        </h3>
      );
    case "paragraph":
      return (
        <p className="text-neutral-600 leading-relaxed mb-4">{block.text}</p>
      );
    case "list": {
      const isOrdered = block.style === "decimal" || block.style === "lower-alpha";
      const ListTag = isOrdered ? "ol" : "ul";
      return (
        <ListTag
          className="pl-6 space-y-3 mb-4 text-neutral-600 leading-relaxed"
          style={{ listStyleType: block.style }}
        >
          {block.items.map((item, index) => (
            <li key={index} className="pl-1">
              {block.bold ? (
                <span className="text-neutral-900 font-semibold">{item}</span>
              ) : (
                item
              )}
            </li>
          ))}
        </ListTag>
      );
    }
    case "feature":
      return (
        <div className="border-l-4 border-[#1569a9] pl-5 py-1 mb-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-1">
            {block.title}
          </h3>
          <p className="text-neutral-600 leading-relaxed">{block.text}</p>
        </div>
      );
    case "tags":
      return (
        <div className="flex flex-wrap gap-2 mb-4">
          {block.items.map((tag, index) => (
            <span
              key={index}
              className="text-sm font-medium text-[#1569a9] bg-[#1569a9]/5 border border-[#1569a9]/20 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      );
    case "contact":
      return (
        <div className="rounded-xl bg-[#1569a9]/5 border border-[#1569a9]/20 p-6 my-8">
          <p className="text-neutral-700 leading-relaxed mb-4">{block.text}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {block.emails?.map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-[#1569a9] font-medium hover:underline"
              >
                <Mail className="w-4 h-4" />
                {email}
              </a>
            ))}
            {block.phone && (
              <a
                href={`tel:${block.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 text-[#1569a9] font-medium hover:underline"
              >
                <Phone className="w-4 h-4" />
                {block.phone}
              </a>
            )}
          </div>
        </div>
      );
    default:
      return null;
  }
};

const BlogPost = ({ slug }) => {
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const url = `${SITE_URL}/blog/${post.slug}`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: url,
    image: `${SITE_URL}/opengraph-image`,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  const headings = post.content.filter((b) => b.type === "heading");
  const related = blogs.filter((b) => b.slug !== post.slug).slice(0, 3);

  return (
    <div className="w-full bg-[#f9f7ef] min-h-screen container mx-auto px-4 py-32">
      <JsonLd data={articleLd} />
      <div className="max-w-3xl mx-auto mt-20">
        <Breadcrumbs items={[["Blog", "/blog"], [post.title, `/blog/${post.slug}`]]} />
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-[#1569a9] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blogs
        </Link>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-[#1569a9]/5 border border-[#1569a9]/20">
          <Sparkles className="w-3.5 h-3.5 text-[#1569a9]" />
          <span className="text-xs font-semibold text-[#1569a9] uppercase tracking-wider">
            {post.category}
          </span>
        </div>

        <h1 className="break-words text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-2 text-sm text-neutral-500 mb-10 pb-8 border-b border-neutral-200">
          <Calendar className="w-4 h-4" />
          <time dateTime={post.publishedAt}>{post.date}</time>
          <span aria-hidden="true">·</span>
          <span>By the {SITE_NAME} team</span>
        </div>

        <p className="mb-8 text-lg leading-relaxed text-neutral-700">{post.excerpt}</p>

        {headings.length > 3 && (
          <nav aria-label="Table of contents" className="mb-10 rounded-xl border border-neutral-200 p-5">
            <p className="font-semibold text-neutral-900">In this article</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
              {headings.map((h) => (
                <li key={h.text}>
                  <a href={`#${toId(h.text)}`} className="text-[#1569a9] hover:underline">{h.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div>
          {post.content.map((block, index) => (
            <ContentBlock key={index} block={block} />
          ))}
        </div>

        <aside aria-labelledby="about-author" className="mt-12 rounded-xl border border-neutral-200 p-6">
          <h2 id="about-author" className="text-lg font-bold text-neutral-900">About the publisher</h2>
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            {SITE_NAME} builds agentic AI platforms and runs AI training for enterprises and
            professionals. <Link href="/about-us" className="text-[#1569a9] underline">Meet our leadership</Link>.
          </p>
        </aside>

        <nav aria-labelledby="keep-exploring" className="mt-10">
          <h2 id="keep-exploring" className="text-lg font-bold text-neutral-900">Keep exploring</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {[
              ...related.map((r) => [r.title, `/blog/${r.slug}`]),
              ["AI training programs for teams", "/solutions/business-ai-programs"],
              ["AI Forward Deployed Engineer course", "/courses/ai-forward-deployed-engineer"],
              ["Agentic AI Builder Playground", "/product/agentic-ai-builder-playground"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-[#1569a9] hover:underline">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default BlogPost;
