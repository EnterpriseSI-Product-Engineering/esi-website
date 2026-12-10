import Blogs from "@/views/Blogs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blogs",
  description:
    "Insights from EnterpriseSI on agentic AI, enterprise AI adoption and building an AI-native workforce.",
  path: "/thought-leadership/blogs",
});

export default function Page() {
  return <Blogs />;
}
