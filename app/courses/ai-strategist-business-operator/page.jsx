import ProgramDetail from "@/views/ProgramDetail";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Strategist Course: No-Code AI Agents",
  description:
    "40-hour no-code program to identify AI use cases, redesign processes around AI agents and take AI from pilot to production in real businesses.",
  path: "/courses/ai-strategist-business-operator",
});

export default function Page() {
  return <ProgramDetail slug="ai-strategist-business-operator" />;
}
