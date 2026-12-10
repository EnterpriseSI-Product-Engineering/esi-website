import ProgramDetail from "@/views/ProgramDetail";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Forward Deployed Engineer Course",
  description:
    "80-hour hands-on program to design, build, integrate and deploy production AI agents and enterprise RAG applications as an AI Forward Deployed Engineer.",
  path: "/courses/ai-forward-deployed-engineer",
});

export default function Page() {
  return <ProgramDetail slug="ai-forward-deployed-engineer" />;
}
