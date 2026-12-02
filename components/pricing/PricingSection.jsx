"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Check, Globe, Lock, Sparkles, X } from "lucide-react";

const PLANS = [
  {
    id: "foundation",
    name: "Foundation Plan",
    badge: "Available Now",
    tagline:
      "Core AI & agentic engineering labs powered by API-driven cloud infrastructure.",
    enabled: true,
    toggleEnabled: true,
    popular: true,
    pricing: {
      "6m": { inr: 4000, usd: 49 },
      "3m": { inr: 5000, usd: 59 },
    },
    included: [
      "Up to 10 labs (incl. 1 Industry / business function domain agent lab)",
      "2 assessments",
      "Up to 10 short videos",
      "Up to 5 illustrated study notes",
      "All AI & cloud infra for labs is API-driven",
    ],
    excluded: [
      "No access to private GPU VM",
      "No access to 1T+ parameter / largest frontier reasoning models",
      "No Cloud deployment lab",
    ],
    ctaLabel: "Subscribe",
  },
  {
    id: "advanced",
    name: "Advanced Plan",
    badge: "Coming Soon",
    tagline:
      "Adds agent & MCP server cloud deployment labs for production-ready builders.",
    enabled: false,
    toggleEnabled: false,
    popular: false,
    pricing: {
      "6m": { inr: 8000, usd: 99 },
      "3m": { inr: 10000, usd: 119 },
    },
    included: [
      "Up to 10 labs (incl. 1 Industry / business function domain agent lab & 2 agent & MCP server cloud deployment labs)",
      "2 assessments",
      "Up to 10 short videos",
      "Up to 5 illustrated study notes",
      "All AI & cloud infra for labs is API-driven",
    ],
    excluded: [
      "No access to 1T+ parameter / largest frontier reasoning models",
      "No access to private GPU VM",
    ],
    ctaLabel: "Coming Soon",
  },
  {
    id: "premium",
    name: "Premium Plan",
    badge: "Coming Soon",
    tagline:
      "Expanded domain agent labs, frontier reasoning model access, and deeper study guides.",
    enabled: false,
    toggleEnabled: false,
    popular: false,
    pricing: {
      "6m": { inr: 12000, usd: 149 },
      "3m": { inr: 15000, usd: 179 },
    },
    included: [
      "Up to 12 labs (incl. 2 Industry / business function domain agent labs & 2 agent & MCP server cloud deployment labs)",
      "3 assessments",
      "Up to 12 short videos",
      "Up to 10 illustrated study notes",
      "Limited access to 1T+ parameter / largest frontier reasoning models",
      "All AI & cloud infra for labs is API-driven",
    ],
    excluded: ["No access to private GPU VM"],
    ctaLabel: "Coming Soon",
  },
  {
    id: "custom",
    name: "Custom",
    badge: "Enterprise",
    tagline:
      "Custom pricing based on specific requirements that go beyond standard plan features.",
    enabled: true,
    toggleEnabled: false,
    isCustom: true,
    popular: false,
    included: [
      "Dedicated private GPU VMs (A100 / V100)",
      "Full access to 1T+ parameter frontier reasoning models",
      "Custom industry & business function domain agent labs",
      "Custom cloud & MCP server deployment labs",
      "Custom assessments, team analytics & enterprise SLA",
    ],
    excluded: [],
    ctaLabel: "Contact Sales",
  },
];

function detectIsIndia() {
  if (typeof window === "undefined") return true;
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = navigator.language || "";
    if (
      tz === "Asia/Kolkata" ||
      tz === "Asia/Calcutta" ||
      lang.toLowerCase().endsWith("-in")
    ) {
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

function formatPrice(amount, currency) {
  if (currency === "INR") {
    return `₹${amount.toLocaleString("en-IN")}`;
  }
  return `$${amount.toLocaleString("en-US")}`;
}

export default function PricingSection({ isHomePage = false }) {
  const [currency, setCurrency] = useState("INR");
  const [foundationDuration, setFoundationDuration] = useState("6m");

  useEffect(() => {
    setCurrency(detectIsIndia() ? "INR" : "USD");
  }, []);

  return (
    <section
      id="pricing"
      className="py-20 md:py-28 bg-[#f9f7ef] border-b border-neutral-300/60"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight leading-tight">
            Simple, Transparent{" "}
            <span className="text-[#1569a9]">Plans</span> for Every Builder
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
            Start with hands-on AI &amp; agentic labs on our Foundation Plan, or
            partner with us for custom enterprise deployments.
          </p>

          {/* Currency Switcher (auto-detected by region, manually overridable) */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-neutral-300/80 bg-white/80 p-1 shadow-xs">
            <span className="flex items-center gap-1.5 pl-3 pr-1 text-xs font-medium text-neutral-500">
              <Globe className="w-3.5 h-3.5 text-[#1569a9]" />
              Currency:
            </span>
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                currency === "INR"
                  ? "bg-[#1569a9] text-white"
                  : "text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              INR (₹)
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                currency === "USD"
                  ? "bg-[#1569a9] text-white"
                  : "text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              USD ($)
            </button>
          </div>
        </div>

        {/* 4-Column Pricing Cards (HubSpot / Claude / Codex layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {PLANS.map((plan) => {
            const duration = plan.toggleEnabled ? foundationDuration : "6m";
            const priceObj = plan.pricing?.[duration];
            const threeMoObj = plan.pricing?.["3m"];
            const sixMoObj = plan.pricing?.["6m"];

            const formattedCurrent = priceObj
              ? formatPrice(
                  currency === "INR" ? priceObj.inr : priceObj.usd,
                  currency,
                )
              : null;

            return (
              <div
                key={plan.id}
                className={`flex flex-col rounded-2xl border bg-white p-6 sm:p-7 transition-all duration-200 ${
                  plan.popular
                    ? "border-[#1569a9] shadow-xl shadow-[#1569a9]/10 ring-1 ring-[#1569a9]/20"
                    : "border-neutral-300/80 shadow-xs hover:border-[#1569a9]/40"
                }`}
              >
                {/* Plan Title & Badge */}
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-neutral-900">
                    {plan.name}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                      plan.popular
                        ? "bg-[#1569a9]/10 text-[#1569a9]"
                        : plan.isCustom
                          ? "bg-blue-50 text-[#1569a9]"
                          : "bg-neutral-100 text-neutral-500"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed min-h-[3.75rem]">
                  {plan.tagline}
                </p>

                {/* Price Block */}
                <div className="mt-5 pt-5 border-t border-neutral-200/80">
                  {plan.isCustom ? (
                    <div className="min-h-[4.5rem] flex flex-col justify-center">
                      <div className="text-3xl font-extrabold tracking-tight text-neutral-900">
                        Custom Pricing
                      </div>
                      <p className="mt-1 text-xs text-neutral-500">
                        Tailored to seats, GPUs &amp; enterprise SLA
                      </p>
                    </div>
                  ) : (
                    <div className="min-h-[4.5rem]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
                          {formattedCurrent}
                        </span>
                        <span className="text-xs font-medium text-neutral-500">
                          / person / mo
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-neutral-500">
                        {plan.toggleEnabled
                          ? duration === "6m"
                            ? "6-month plan · Save 20% vs 3-month"
                            : "3-month plan · Flexible term"
                          : `6-mo: ${formatPrice(
                              currency === "INR" ? sixMoObj.inr : sixMoObj.usd,
                              currency,
                            )}/mo · 3-mo: ${formatPrice(
                              currency === "INR"
                                ? threeMoObj.inr
                                : threeMoObj.usd,
                              currency,
                            )}/mo`}
                      </p>
                    </div>
                  )}

                  {/* 3 Months / 6 Months Toggle (Enabled only on Foundation Plan) */}
                  {!plan.isCustom ? (
                    <div className="mt-4">
                      <div
                        className={`grid grid-cols-2 rounded-xl border p-1 text-xs font-semibold ${
                          plan.toggleEnabled
                            ? "border-neutral-300 bg-[#f9f7ef]"
                            : "border-neutral-200 bg-neutral-100 opacity-60 cursor-not-allowed"
                        }`}
                        aria-label={`${plan.name} billing duration`}
                      >
                        <button
                          type="button"
                          disabled={!plan.toggleEnabled}
                          onClick={() =>
                            plan.toggleEnabled && setFoundationDuration("6m")
                          }
                          className={`rounded-lg py-2 transition-all ${
                            plan.toggleEnabled ? "cursor-pointer" : "cursor-not-allowed"
                          } ${
                            duration === "6m"
                              ? plan.toggleEnabled
                                ? "bg-[#1569a9] text-white shadow-xs"
                                : "bg-neutral-300 text-neutral-700"
                              : "text-neutral-600 hover:text-neutral-900"
                          }`}
                        >
                          6 Months
                        </button>
                        <button
                          type="button"
                          disabled={!plan.toggleEnabled}
                          onClick={() =>
                            plan.toggleEnabled && setFoundationDuration("3m")
                          }
                          className={`rounded-lg py-2 transition-all ${
                            plan.toggleEnabled ? "cursor-pointer" : "cursor-not-allowed"
                          } ${
                            duration === "3m"
                              ? plan.toggleEnabled
                                ? "bg-[#1569a9] text-white shadow-xs"
                                : "bg-neutral-300 text-neutral-700"
                              : "text-neutral-600 hover:text-neutral-900"
                          }`}
                        >
                          3 Months
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 h-[42px] flex items-center text-xs font-medium text-[#1569a9]">
                      <Sparkles className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                      Annual &amp; multi-year enterprise contracts
                    </div>
                  )}

                  {/* Action Button */}
                  <div className="mt-4">
                    {plan.isCustom ? (
                      <Link
                        href={isHomePage ? "#book-a-call" : "/demo?plan=custom"}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#1569a9] bg-white py-3 text-sm font-semibold text-[#1569a9] transition-colors hover:bg-[#1569a9]/5"
                      >
                        <span>{plan.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    ) : plan.enabled ? (
                      <Link
                        href={`/demo?plan=${plan.id}&duration=${foundationDuration}&currency=${currency}`}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1569a9] py-3 text-sm font-semibold text-white shadow-md shadow-[#1569a9]/25 transition-colors hover:bg-[#0d5a8f]"
                      >
                        <span>{plan.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-200 py-3 text-sm font-semibold text-neutral-500 cursor-not-allowed"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>{plan.ctaLabel}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Features List */}
                <div className="mt-6 pt-5 border-t border-neutral-200/80 flex-1 flex flex-col">
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                    What&apos;s included
                  </p>
                  <ul className="space-y-2.5 text-sm text-neutral-700">
                    {plan.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1569a9] shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                    {plan.excluded.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-neutral-400"
                      >
                        <X className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
