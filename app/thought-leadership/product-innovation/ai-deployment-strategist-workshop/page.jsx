import AIDeploymentStrategistWorkshop from "@/views/AIDeploymentStrategistWorkshop";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Deployment Strategist Workshop",
  description:
    "24-hour AI Deployment Strategist workshop on sharpening the consulting mindset for enterprise AI deployment.",
  path: "/thought-leadership/product-innovation/ai-deployment-strategist-workshop",
});

export default function Page() {
  return <AIDeploymentStrategistWorkshop />;
}
