import { programs } from "./programs";

// Single source of truth for site-wide crawlable links (used by the Footer).
// Plain relative paths so crawlers and client-side navigation both work.
export const footerGroups = [
  {
    title: "Company",
    links: [
      ["Home", "/"],
      ["About us", "/about-us"],
      ["Pricing", "/pricing"],
      ["Schedule a Demo", "/demo"],
      ["Contact us", "/contact"],
      ["FAQ", "/faq"],
    ],
  },
  {
    title: "Products",
    links: [
      ["Platform Overview", "/product"],
      ["AI Labs", "/labs"],
      ["StacBot", "/stacbot"],
      ["AI Builder Playground", "/product/agentic-ai-builder-playground"],
      [
        "Business Pilot Accelerators",
        "/product/agentic-ai-business-pilot-accelerators",
      ],
    ],
  },
  {
    title: "Enterprise AI Training",
    links: [
      ["Corporate Training", "/corporate-training"],
      ["AI Talent Strategy", "/solutions/ai-talent-transformation-strategy"],
      ["Business AI Programs", "/solutions/business-ai-programs"],
      ["Technical AI Programs", "/solutions/ai-technical-programs"],
      [
        "AI Forward Deployed Architect",
        "/solutions/ai-forward-deployed-architect",
      ],
    ],
  },
  {
    title: "Courses",
    links: [
      ["All Courses", "/courses"],
      ["AI Engineering Courses", "/courses/ai-engineering"],
      ["AI Strategy Courses", "/courses/ai-strategy"],
      ...programs
        .filter((p) => !p.comingSoon)
        .map((p) => [p.title, `/courses/${p.slug}`]),
    ],
  },
  {
    title: "Resources",
    links: [
      ["Agentic AI Blogs", "/blog"],
      ["Product Innovations", "/product-innovation"],
    ],
  },
];
