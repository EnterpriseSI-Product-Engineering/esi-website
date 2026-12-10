import AIFDEFactorySeries from "@/views/AIFDEFactorySeries";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Forward Deployed Engineer Factory",
  description:
    "The AI Forward Deployed Engineer Factory series: a structured pipeline to develop job-ready AI FDEs at enterprise scale.",
  path: "/thought-leadership/product-innovation/ai-forward-deployed-engineer-factory",
});

export default function Page() {
  return <AIFDEFactorySeries />;
}
