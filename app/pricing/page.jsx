import Pricing from "@/views/Pricing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pricing: AI Training & Platform Plans",
  description:
    "Transparent pricing plans for EnterpriseSI — Foundation Plan, Advanced Plan, Premium Plan, and Custom enterprise deployments.",
  path: "/pricing",
});

export default function Page() {
  return <Pricing />;
}
