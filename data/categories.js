// Course categories. Only categories with real courses get a page.
export const categories = {
  "ai-engineering": {
    name: "AI Engineering",
    path: "/courses/ai-engineering",
    seoTitle: "AI Engineering Courses: Agents, RAG and MCP",
    seoDescription:
      "Hands-on AI engineering courses for developers and architects: AI agents, enterprise RAG, MCP and AI-native software development.",
    h1: "AI Engineering Courses",
    intro:
      "For developers, architects, ML and cloud engineers who build AI systems. These courses are code-first: you design and ship agents, RAG pipelines and MCP integrations, and learn to use coding agents on real repositories.",
    courses: ["ai-forward-deployed-engineer", "ai-native-software-development"],
    faqs: [
      ["Which engineering course should I choose?", "Choose AI Forward Deployed Engineer to build and deploy agentic AI for enterprises. Choose AI-Native Software Development, when it opens, to change how you write software with coding agents."],
      ["Do I need programming experience?", "These courses are aimed at people who already build software, work with data or run cloud infrastructure."],
    ],
  },
  "ai-strategy": {
    name: "AI Strategy and Operations",
    path: "/courses/ai-strategy",
    seoTitle: "AI Strategy Courses for Business and Tech Roles",
    seoDescription:
      "AI strategy courses for consultants, managers and operators: find use cases, redesign processes, plan pilots and deploy enterprise AI.",
    h1: "AI Strategy and Operations Courses",
    intro:
      "For people who decide where AI goes and make it land: consultants, product and delivery managers, operations and pre-sales teams. One track goes deep into deployment; the other needs no code at all.",
    courses: ["ai-deployment-strategist", "ai-strategist-business-operator"],
    faqs: [
      ["Which strategy course should I choose?", "Choose AI Deployment Strategist if you want to bridge business needs and engineering, including building. Choose AI Business Operator if you do not code."],
      ["How long are the courses?", "AI Deployment Strategist is 80 hours. AI Business Operator is 40 hours."],
    ],
  },
};

export const categoryOf = (slug) =>
  Object.values(categories).find((c) => c.courses.includes(slug));
