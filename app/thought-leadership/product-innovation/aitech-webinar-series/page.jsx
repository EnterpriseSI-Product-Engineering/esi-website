import AITechWebinarSeries from "@/views/AITechWebinarSeries";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AITech Webinar Series",
  description:
    "AITech webinar series from EnterpriseSI on agentic AI, enterprise adoption and engineering practices.",
  path: "/thought-leadership/product-innovation/aitech-webinar-series",
});

export default function Page() {
  return <AITechWebinarSeries />;
}
