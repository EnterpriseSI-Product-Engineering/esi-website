import AIFDEConsultingMindsetWorkshop from "@/views/AIFDEConsultingMindsetWorkshop";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI FDE Consulting Mindset Workshop",
  description:
    "20-hour workshop on the AI Forward Deployed Engineering consulting mindset for engineers delivering enterprise AI.",
  path: "/thought-leadership/product-innovation/ai-fde-consulting-mindset-workshop",
});

export default function Page() {
  return <AIFDEConsultingMindsetWorkshop />;
}
