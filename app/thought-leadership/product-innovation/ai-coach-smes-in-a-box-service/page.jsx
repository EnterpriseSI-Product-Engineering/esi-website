import AICoachSMEService from "@/views/AICoachSMEService";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Coach SMEs In A Box Service",
  description:
    "AI Coach SMEs in a Box: scalable AI subject-matter-expert coaching that accelerates enterprise AI skilling.",
  path: "/thought-leadership/product-innovation/ai-coach-smes-in-a-box-service",
});

export default function Page() {
  return <AICoachSMEService />;
}
