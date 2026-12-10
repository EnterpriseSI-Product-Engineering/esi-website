import Product from "@/views/Product";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Agentic AI Acceleration Platform",
  description:
    "EnterpriseSI products for enterprise AI adoption: the Agentic AI Builder Playground and Business Pilot Accelerators.",
  path: "/product",
});

export default function Page() {
  return <Product />;
}
