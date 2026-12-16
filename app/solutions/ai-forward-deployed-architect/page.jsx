import AIForwardDeployedArchitect from "@/views/AIForwardDeployedArchitect";
import RelatedSolutions from "@/components/common/RelatedSolutions";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Forward Deployed Architect Program",
  description:
    "AI Forward Deployed Architect program: an 80-hour pathway to architect and lead enterprise AI implementations from design to deployment.",
  path: "/solutions/ai-forward-deployed-architect",
});

export default function Page() {
  return (
    <>
      <AIForwardDeployedArchitect />
      <RelatedSolutions current="/solutions/ai-forward-deployed-architect" />
    </>
  );
}
