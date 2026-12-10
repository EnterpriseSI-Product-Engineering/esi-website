import About from "@/views/About";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us: Enterprise AI Leadership",
  description:
    "Meet the leadership behind EnterpriseSI: 22+ years of software product experience driving enterprise AI transformation and AI-native workforce programs.",
  path: "/about-us",
});

export default function Page() {
  return <About />;
}
