import Breadcrumbs from "@/components/common/Breadcrumbs";
import PricingSection from "@/components/pricing/PricingSection";

export default function Pricing() {
  return (
    <div className="w-full bg-[#f9f7ef] min-h-screen pt-16 md:pt-20">
      <div className="container mx-auto max-w-7xl px-4 pt-6"><Breadcrumbs items={[["Pricing", "/pricing"]]} /></div>
      <PricingSection />
    </div>
  );
}
