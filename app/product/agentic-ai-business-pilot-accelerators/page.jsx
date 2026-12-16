import AgenticAIBusinessPilotAccelerators from "@/views/AgenticAIBusinessPilotAccelerators";
import RelatedSolutions from "@/components/common/RelatedSolutions";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Agentic AI Business Pilot Accelerators",
  description:
    "Agentic AI Business Pilot Accelerators help enterprises move AI agent pilots to production faster with proven patterns and guided delivery.",
  path: "/product/agentic-ai-business-pilot-accelerators",
});

export default function Page() {
  return (
    <>
      <AgenticAIBusinessPilotAccelerators />
      <RelatedSolutions current="/product/agentic-ai-business-pilot-accelerators" />
    </>
  );
}
