import AgenticAIBuilderPlayground from "@/views/AgenticAIBuilderPlayground";
import RelatedSolutions from "@/components/common/RelatedSolutions";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Agentic AI Builder Playground",
  description:
    "The Agentic AI Builder Playground lets enterprise teams design, test and deploy AI agents in a governed, secure environment.",
  path: "/product/agentic-ai-builder-playground",
});

export default function Page() {
  return (
    <>
      <AgenticAIBuilderPlayground />
      <RelatedSolutions current="/product/agentic-ai-builder-playground" />
    </>
  );
}
