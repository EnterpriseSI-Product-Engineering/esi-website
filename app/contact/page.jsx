import Contact from "@/views/Contact";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us: Enterprise AI Training & Courses",
  description:
    "Contact EnterpriseSI about enterprise AI training, our agentic AI platform, courses and partnerships. Send a message and we reply in 1-2 business days.",
  path: "/contact",
});

export default function Page() {
  return <Contact />;
}
