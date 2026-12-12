import Home from "@/views/Home";
import { buildMetadata } from "@/lib/seo";

const HOME_TITLE = "Enterprise AI Training & Agentic AI Platform | EnterpriseSI";

export const metadata = {
  ...buildMetadata({
    title: HOME_TITLE,
    description:
      "Enterprise AI training, agentic AI platforms and role-ready AI courses: hands-on labs, accelerators and AI-native workforce programs.",
    path: "/",
  }),
  // absolute: the brand is already in the title, skip the "| EnterpriseSI" template
  title: { absolute: HOME_TITLE },
};

export default function Page() {
  return <Home />;
}
