import BusinessAIPrograms from "@/views/BusinessAIPrograms";
import RelatedSolutions from "@/components/common/RelatedSolutions";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Business AI Programs for Leaders",
  description:
    "Business AI programs for leaders and operators: AI strategy, process redesign and no-code agents to deliver measurable enterprise outcomes.",
  path: "/solutions/business-ai-programs",
});

export default function Page() {
  return (
    <>
      <BusinessAIPrograms />
      <RelatedSolutions current="/solutions/business-ai-programs" />
    </>
  );
}
