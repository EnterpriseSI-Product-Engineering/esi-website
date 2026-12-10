import DomainDeepdiveLearningSeries from "@/views/DomainDeepdiveLearningSeries";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Domain Deepdive for AI Software Engineers",
  description:
    "Domain deep-dive learning series that equips AI software engineers with industry knowledge across BFSI, healthcare, retail and more.",
  path: "/thought-leadership/product-innovation/domain-deepdive-ai-software-engineers",
});

export default function Page() {
  return <DomainDeepdiveLearningSeries />;
}
