import EmployeeAICapabilityAssessmentAdvisory from "@/views/EmployeeAICapabilityAssessmentAdvisory";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Employee AI Capability Assessment & Advisory",
  description:
    "Employee AI capability assessment and advisory to benchmark skills and plan targeted AI upskilling.",
  path: "/thought-leadership/product-innovation/employee-ai-capability-assessment-advisory",
});

export default function Page() {
  return <EmployeeAICapabilityAssessmentAdvisory />;
}
