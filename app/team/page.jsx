import Team from "@/views/Team";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Team",
  description:
    "Meet the EnterpriseSI team building enterprise AI learning programs and agentic AI platforms.",
  path: "/team",
  robots: { index: false, follow: true }, // placeholder until content exists
});

export default function Page() {
  return <Team />;
}
