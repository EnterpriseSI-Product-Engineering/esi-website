import Stacbot from "@/views/Stacbot";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Stacbot: AI Coding Companion",
  description:
    "Stacbot is an AI companion that supercharges coding workflows, including Jupyter notebooks, with real-time chat and intelligent assistance.",
  path: "/stacbot",
});

export default function Page() {
  return <Stacbot />;
}
