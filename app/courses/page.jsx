import Courses from "@/views/Courses";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Agentic AI Courses with Labs & Capstones",
  description:
    "Explore agentic AI courses: technical, business and domain programs with live labs, capstone projects and enterprise-focused curricula.",
  path: "/courses",
});

export default function Page() {
  return <Courses />;
}
