import ProgramDetail from "@/views/ProgramDetail";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Deployment Strategist Course (80 Hrs)",
  description:
    "80-hour, 40-lab program that trains professionals to bridge business needs and AI engineering and deliver real-world enterprise AI solutions.",
  path: "/courses/ai-deployment-strategist",
});

export default function Page() {
  return <ProgramDetail slug="ai-deployment-strategist" />;
}
