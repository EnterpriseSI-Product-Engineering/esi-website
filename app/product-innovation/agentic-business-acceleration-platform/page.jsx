import AgenticBusinessAccelerationPlatform from "@/views/AgenticBusinessAccelerationPlatform";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Agentic Business Acceleration Platform",
  description:
    "How our Agentic Business Acceleration Platform drives an AI-native enterprise transformation loop across people, process and technology.",
  path: "/product-innovation/agentic-business-acceleration-platform",
});

export default function Page() {
  return <AgenticBusinessAccelerationPlatform />;
}
