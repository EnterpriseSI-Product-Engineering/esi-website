import BlogPost from "@/views/BlogPost";
import { getBlogBySlug, blogs } from "@/data/blogs";

export async function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Blog Post" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <BlogPost slug={slug} />;
}
