import WorkforceTransformationAINativeEnterpriseReset from "@/views/WorkforceTransformationAINativeEnterpriseReset";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI-Native Enterprise Workforce Transformation",
  description:
    "Workforce transformation roadmap for an AI-native enterprise reset: roles, skills and operating model change.",
  path: "/thought-leadership/product-innovation/workforce-transformation-ai-native-enterprise-reset",
});

export default function Page() {
  return <WorkforceTransformationAINativeEnterpriseReset />;
}
