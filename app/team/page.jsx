import Team from "@/views/Team";

export const metadata = {
  robots: { index: false, follow: true }, // placeholder page until content exists
  title: "Team",
  description:
    "Meet the EnterpriseSI team building enterprise AI learning programs and agentic AI platforms.",
};

export default function Page() {
  return <Team />;
}
