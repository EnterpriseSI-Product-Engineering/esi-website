import AIFDEProgramsSpecializations from "@/views/AIFDEProgramsSpecializations";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI FDE Programs & Specializations",
  description:
    "AI FDE programs and specializations by industry, business function and technology stack.",
  path: "/thought-leadership/product-innovation/ai-fde-programs-industry-function-tech-stack",
});

export default function Page() {
  return <AIFDEProgramsSpecializations />;
}
