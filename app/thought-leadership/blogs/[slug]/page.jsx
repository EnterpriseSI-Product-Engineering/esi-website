import BlogPost from "@/views/BlogPost";
import { getBlogBySlug, blogs } from "@/data/blogs";
import { buildMetadata, SHARE_IMAGE } from "@/lib/seo";

export async function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

const clip = (text, max) =>
  text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Blog Post", robots: { index: false } };

  const title = post.seoTitle ?? clip(post.title, 55);
  const description = post.seoDescription ?? clip(post.excerpt, 155);
  const path = `/thought-leadership/blogs/${post.slug}`;
  return {
    ...buildMetadata({ title, description, path }),
    openGraph: {
      type: "article",
      siteName: "EnterpriseSI",
      title,
      description,
      url: path,
      images: [SHARE_IMAGE],
      publishedTime: post.publishedAt,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <BlogPost slug={slug} />;
}
