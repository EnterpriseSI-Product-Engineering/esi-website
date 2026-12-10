import AITechnicalPrograms from "@/views/AITechnicalPrograms";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Technical AI Programs for Engineers",
  description:
    "Technical AI training programs for engineering teams: AI agents, RAG, AI-native development and production deployment for enterprises.",
  path: "/solutions/ai-technical-programs",
});

export default function Page() {
  return <AITechnicalPrograms />;
}
