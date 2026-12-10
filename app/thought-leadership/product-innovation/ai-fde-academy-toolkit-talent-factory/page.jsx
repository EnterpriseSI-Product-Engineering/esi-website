import AIFDEAcademyToolkit from "@/views/AIFDEAcademyToolkit";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI FDE Academy Toolkit",
  description:
    "The AI FDE Academy Toolkit: build your own talent factory for Forward Deployed Engineers with curricula, labs and assessments.",
  path: "/thought-leadership/product-innovation/ai-fde-academy-toolkit-talent-factory",
});

export default function Page() {
  return <AIFDEAcademyToolkit />;
}
