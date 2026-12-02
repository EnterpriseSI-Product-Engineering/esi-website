"use client";

import PricingSection from "@/components/pricing/PricingSection";

const COMPARISON_ROWS = [
  {
    feature: "Hands-on Labs",
    foundation: "Up to 10 labs",
    advanced: "Up to 10 labs",
    premium: "Up to 12 labs",
    custom: "Unlimited / Custom",
  },
  {
    feature: "Industry / Business Function Domain Agent Labs",
    foundation: "1 lab",
    advanced: "1 lab",
    premium: "2 labs",
    custom: "Custom domain labs",
  },
  {
    feature: "Agent & MCP Server Cloud Deployment Labs",
    foundation: "Not included",
    advanced: "2 labs",
    premium: "2 labs",
    custom: "Custom deployments",
  },
  {
    feature: "Assessments",
    foundation: "2 assessments",
    advanced: "2 assessments",
    premium: "3 assessments",
    custom: "Custom rubrics",
  },
  {
    feature: "Short Videos",
    foundation: "Up to 10 videos",
    advanced: "Up to 10 videos",
    premium: "Up to 12 videos",
    custom: "Full library + custom",
  },
  {
    feature: "Illustrated Study Notes",
    foundation: "Up to 5 notes",
    advanced: "Up to 5 notes",
    premium: "Up to 10 notes",
    custom: "Custom playbooks",
  },
  {
    feature: "1T+ Parameter Frontier Reasoning Models",
    foundation: "Not included",
    advanced: "Not included",
    premium: "Limited access",
    custom: "Full access",
  },
  {
    feature: "Private GPU VM Access",
    foundation: "API-driven infra",
    advanced: "API-driven infra",
    premium: "API-driven infra",
    custom: "Dedicated A100 / V100",
  },
];

export default function Pricing() {
  return (
    <div className="w-full bg-[#f9f7ef] min-h-screen pt-16 md:pt-20">
      <PricingSection />

      {/* Feature Comparison Table (HubSpot / SaaS style) */}
      <section className="py-16 md:py-24 bg-[#f9f7ef]">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Compare Plans Side by Side
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600">
              Detailed breakdown of labs, infrastructure, and model access across
              every EnterpriseSI plan.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-neutral-300/80 bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-[#f4f8fc]">
                  <th className="py-4 px-5 font-semibold text-neutral-900">
                    Capability
                  </th>
                  <th className="py-4 px-5 font-semibold text-[#1569a9]">
                    Foundation Plan
                  </th>
                  <th className="py-4 px-5 font-semibold text-neutral-700">
                    Advanced Plan
                  </th>
                  <th className="py-4 px-5 font-semibold text-neutral-700">
                    Premium Plan
                  </th>
                  <th className="py-4 px-5 font-semibold text-neutral-900">
                    Custom
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/80">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-neutral-50/70 transition-colors"
                  >
                    <td className="py-3.5 px-5 font-medium text-neutral-900">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-5 text-neutral-700">
                      {row.foundation}
                    </td>
                    <td className="py-3.5 px-5 text-neutral-600">
                      {row.advanced}
                    </td>
                    <td className="py-3.5 px-5 text-neutral-600">
                      {row.premium}
                    </td>
                    <td className="py-3.5 px-5 font-medium text-[#1569a9]">
                      {row.custom}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
