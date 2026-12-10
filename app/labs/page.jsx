import Labs from "@/views/Labs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hands-On Agentic AI Labs",
  description:
    "Hands-on AI labs from EnterpriseSI: practice building agents, RAG applications and enterprise AI workflows in guided, real-world environments.",
  path: "/labs",
});

export default function Page() {
  return <Labs />;
}
