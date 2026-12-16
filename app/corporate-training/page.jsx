import CorporateTraining from "@/views/CorporateTraining";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Corporate AI Training for Enterprise Teams",
  description:
    "Corporate AI training in generative and agentic AI for leaders, business teams and engineers, with hands-on labs and programs tailored to your roles.",
  path: "/corporate-training",
});

export default function Page() {
  return <CorporateTraining />;
}
