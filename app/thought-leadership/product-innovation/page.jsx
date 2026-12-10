import ProductInnovation from "@/views/ProductInnovation";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Product Innovations",
  description:
    "Product innovations from EnterpriseSI: platforms, workshops and services for building an AI-native enterprise.",
  path: "/thought-leadership/product-innovation",
});

export default function Page() {
  return <ProductInnovation />;
}
