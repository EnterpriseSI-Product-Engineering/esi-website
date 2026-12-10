import ManagedAgenticSandboxesRelease from "@/views/ManagedAgenticSandboxesRelease";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Managed Agentic Sandboxes",
  description:
    "Managed agentic sandboxes for secure AI experimentation and rapid prototyping inside your enterprise.",
  path: "/thought-leadership/product-innovation/managed-agentic-sandboxes-experimentation-prototyping",
});

export default function Page() {
  return <ManagedAgenticSandboxesRelease />;
}
