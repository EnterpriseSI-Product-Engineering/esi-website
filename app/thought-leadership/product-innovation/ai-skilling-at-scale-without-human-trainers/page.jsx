import AISkillingAtScaleWithoutTrainers from "@/views/AISkillingAtScaleWithoutTrainers";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Skilling at Scale Without Trainers",
  description:
    "Scale AI skilling across your enterprise without relying on human trainers, using platform-led learning paths and labs.",
  path: "/thought-leadership/product-innovation/ai-skilling-at-scale-without-human-trainers",
});

export default function Page() {
  return <AISkillingAtScaleWithoutTrainers />;
}
