import CourseCategory from "@/views/CourseCategory";
import { categories } from "@/data/categories";
import { buildMetadata } from "@/lib/seo";

const { seoTitle: title, seoDescription: description, path } = categories["ai-engineering"];

export const metadata = buildMetadata({ title, description, path });

export default function Page() {
  return <CourseCategory id="ai-engineering" />;
}
