import AIForwardDeployedArchitect from "@/views/AIForwardDeployedArchitect";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Forward Deployed Architect Program",
  description:
    "AI Forward Deployed Architect program: an 80-hour pathway to architect and lead enterprise AI implementations from design to deployment.",
  path: "/solutions/ai-forward-deployed-architect",
});

export default function Page() {
  return <AIForwardDeployedArchitect />;
}
