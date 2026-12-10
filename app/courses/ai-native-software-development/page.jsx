import ProgramDetail from "@/views/ProgramDetail";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI-Native Software Development Course",
  description:
    "40-hour hands-on course on building software with AI coding agents such as Claude Code, Codex and GitHub Copilot, with MCP and spec-driven development.",
  path: "/courses/ai-native-software-development",
});

export default function Page() {
  return <ProgramDetail slug="ai-native-software-development" />;
}
