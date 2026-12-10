import Demo from "@/views/Demo";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Schedule a Demo",
  description:
    "Schedule a demo with EnterpriseSI to see how our AI learning platform, labs and enterprise AI programs can upskill your team.",
  path: "/demo",
});

export default function Page() {
  return <Demo />;
}
