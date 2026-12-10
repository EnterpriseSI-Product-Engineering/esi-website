import AITalentTransformationStrategy from "@/views/AITalentTransformationStrategy";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Talent Transformation Strategy",
  description:
    "Build an AI-native workforce with AI scoring, skilling roadmaps and talent transformation strategy tailored to your enterprise.",
  path: "/solutions/ai-talent-transformation-strategy",
});

export default function Page() {
  return <AITalentTransformationStrategy />;
}
