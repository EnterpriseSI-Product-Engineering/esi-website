import curricula from "./curricula.json";

const BASE = "/thought-leadership/product-innovation";

export const programs = [
  {
    slug: "ai-deployment-strategist",
    curriculum: curricula.engineer,
    title: "AI Deployment Strategist",
    summary:
      "The client-facing role that bridges client expectations and technical AI solutions, aligning them to business goals.",
    
    // 1. ROLE: For whom it is built
    role: {
      title: "AI Deployment Strategist",
      subtitle: "The Business-to-Technical AI Bridge in Enterprise Transformation",
      overview:
        "The AI Deployment Strategist is the critical linchpin in enterprise AI adoption. While technical teams focus on model weights and code, and executive sponsors demand measurable business returns, projects frequently stall due to misaligned expectations, unclear ROI metrics, or missing governance. The AI Deployment Strategist translates ambiguous client business challenges into concrete, high-impact AI solution scopes that engineering teams can execute with certainty.",
      builtFor: [
        {
          title: "Client-Facing Consultants & Advisory Leaders",
          desc: "Management and technology consultants designing and delivering high-value AI transformation engagements for enterprise clients.",
        },
        {
          title: "Solution & Product Managers",
          desc: "Leaders responsible for defining AI-native product roadmaps, user workflows, human-in-the-loop controls, and feature specifications.",
        },
        {
          title: "Delivery & Engagement Managers",
          desc: "Operations leads orchestrating multidisciplinary squads of Forward Deployed Engineers, domain SMEs, and client executives.",
        },
        {
          title: "Pre-Sales & Enterprise Account Executives",
          desc: "Commercial teams who need deep domain fluency to pitch, scope, and price production-ready AI solutions rather than speculative demos.",
        },
      ],
      responsibilities: [
        "Discovering, prioritizing, and validating high-ROI AI use cases across business units",
        "Authoring comprehensive AI solution specifications that bridge business KPIs with technical deliverables",
        "Orchestrating collaboration between client stakeholders and Forward Deployed Engineers (FDEs)",
        "Designing AI governance, data privacy, and ethical risk-mitigation guardrails",
        "Establishing measurable business value frameworks and ROI tracking for enterprise rollouts",
      ],
    },

    // 2. PROGRAM: Explaining the program
    programDetails: {
      tagline: "Master the End-to-End Enterprise AI Consulting & Delivery Playbook",
      overview:
        "This program trains professionals to master the strategic, operational, and non-technical dimensions of delivering enterprise AI products and services. Rather than shallow theory, you learn through 20+ live case studies, hands-on AI spec-writing workshops, and interactive business pilot simulations. You will gain the exact methodology needed to lead client conversations, design TO-BE agentic workflows, and guarantee project success alongside technical engineering squads.",
      methodology: [
        {
          title: "Consulting Case Studies",
          desc: "Analyze real Fortune 2000 enterprise AI deployments across banking, healthcare, retail, and supply chain.",
        },
        {
          title: "Hands-on Spec Detailing",
          desc: "Practice writing sponsor-grade AI PRDs, agent workflow diagrams, and prompt architectures without writing code.",
        },
        {
          title: "FDE Squad Alignment",
          desc: "Learn the communication patterns, handover artifacts, and evaluation criteria required to lead technical squads.",
        },
        {
          title: "Live Cohort Interactive Labs",
          desc: "Collaborate in live cohort sessions with peer leaders and seasoned enterprise practitioners.",
        },
      ],
      keyOutcomes: [
        "Confidently lead C-suite AI discovery workshops and strategic capability roadmapping",
        "Accurately estimate timelines, feasibility, and token economics for enterprise AI pilots",
        "Design defensible governance, security, and human-in-the-loop decision architectures",
        "Deliver clear business cases with quantified ROI, cost-reduction, and revenue acceleration models",
      ],
    },

    questions: [
      "How do I turn a client's expectations into an AI solution we can deliver?",
      "Which use cases are worth pursuing first?",
      "How do I work effectively with Forward Deployed Engineers?",
      "How do I show that an engagement created business value?",
    ],
    audience: [
      "Client-facing consultants and business roles",
      "Solution and product managers",
      "Teams working alongside Forward Deployed Engineers",
    ],
    topics: [
      "Consulting skills for selling and delivering AI native products and services",
      "Use case discovery and solution alignment",
      "The non-technical side of an FDE engagement",
      "Aligning outcomes to business value creation",
    ],
    related: {
      label: "Consulting Mindset Workshop (24 hrs)",
      href: `${BASE}/ai-deployment-strategist-workshop`,
    },

    // 4. WHY CHOOSE US
    whyChooseUs: [
      {
        title: "Battle-Tested Consulting Playbooks",
        desc: "Curriculum developed from real-world enterprise deployments across Fortune 2000 clients, not academic hypotheses.",
      },
      {
        title: "Direct FDE Squad Integration",
        desc: "Specifically structured to bridge the communication gap between business strategy and Forward Deployed Engineering teams.",
      },
      {
        title: "Monthly Updated Industry Frameworks",
        desc: "Updated every month with current regulatory compliance (EU AI Act, NIST AI RMF), agent benchmarks, and market shifts.",
      },
      {
        title: "Practitioner-Led Live Cohorts",
        desc: "Instructed by seasoned AI transformation leaders who have led real enterprise implementations and pilot turnarounds.",
      },
    ],
  },
  {
    slug: "ai-forward-deployed-engineer",
    curriculum: curricula.engineer,
    title: "AI Forward Deployed Engineer",
    summary:
      "Build, deploy and deliver production-grade AI agents and RAG applications on real enterprise problems.",

    // 1. ROLE: For whom it is built
    role: {
      title: "AI Forward Deployed Engineer (AI FDE)",
      subtitle: "The Elite Builder Embedded at the Frontlines of Production AI",
      overview:
        "The AI Forward Deployed Engineer (AI FDE) is the specialized builder who takes AI out of isolated research notebooks and deploys it directly into complex enterprise software architectures. Where typical software engineers struggle with probabilistic models and nondeterministic agent behavior, and data scientists struggle with enterprise integration, cloud latency, and CI/CD pipelines, the AI FDE masters both worlds. They build reliable autonomous agents, advanced Agentic RAG systems, and resilient integration layers connected to enterprise data stores.",
      builtFor: [
        {
          title: "Full-Stack & Backend Software Engineers",
          desc: "Experienced developers looking to transition into agentic architectures, tool-calling pipelines, and autonomous workflows.",
        },
        {
          title: "AI & Machine Learning Engineers",
          desc: "Practitioners moving from static model fine-tuning to real-time multi-agent systems, GraphRAG, and reasoning models.",
        },
        {
          title: "Solution Architects & Technical Leads",
          desc: "Architects designing robust, scalable, and secure hybrid cloud/on-premise enterprise AI infrastructure.",
        },
        {
          title: "Client-Facing Technical Consultants",
          desc: "Technical specialists who deploy on-site or directly with enterprise client stakeholders to ship high-stakes AI pilots.",
        },
      ],
      responsibilities: [
        "Architecting and building production multi-agent systems using LangGraph, CrewAI, AutoGen, and LlamaIndex",
        "Developing advanced Agentic RAG and GraphRAG knowledge architectures connected to enterprise databases",
        "Building and integrating Model Context Protocol (MCP) servers with internal APIs and legacy systems",
        "Implementing automated evaluation harnesses, LLM-as-a-judge benchmarks, and continuous observability",
        "Securing AI agents against prompt injection, data exfiltration, and unsafe tool execution loops",
      ],
    },

    // 2. PROGRAM: Explaining the program
    programDetails: {
      tagline: "80 Hours of Deep Practitioner Training, 40+ Labs & 2 Capstone Projects",
      overview:
        "The AI Forward Deployed Engineer program is an intensive 80-hour technical masterclass engineered to take senior developers from basic API prompting to enterprise-grade AI architecture. You will work within real cloud and on-premise sandboxes, building production multi-agent systems, complex retrieval architectures, and automated testing suites. The program culminates in two comprehensive capstones reviewed against enterprise sponsor standards.",
      methodology: [
        {
          title: "Hands-on Agentic Sandboxes",
          desc: "Pre-configured cloud environments with GPU runtimes, vector databases, and real enterprise APIs ready on day one.",
        },
        {
          title: "40+ Production Labs",
          desc: "Step-by-step engineering labs covering reflection patterns, tool use, memory architectures, and GraphRAG.",
        },
        {
          title: "2 Sponsor-Grade Capstones",
          desc: "Build an enterprise Multi-Agent Autonomous Squad and an advanced Enterprise Agentic RAG System.",
        },
        {
          title: "Rigorous Evaluation Harnesses",
          desc: "Learn to benchmark accuracy, hallucination rates, and latency with LangSmith, Phoenix, and Ragas.",
        },
      ],
      keyOutcomes: [
        "Build resilient, production-ready multi-agent workflows with stateful memory and human-in-the-loop gates",
        "Implement enterprise GraphRAG with dynamic knowledge graph extraction and vector re-ranking",
        "Connect agents to corporate ERP, CRM, and SQL data using the open Model Context Protocol (MCP)",
        "Deploy and monitor enterprise AI systems with end-to-end security, RBAC, and guardrail architectures",
      ],
    },

    questions: [
      "How do I take an AI agent from prototype to production?",
      "How do I evaluate whether my agent or RAG application is good enough?",
      "How do I handle security and governance for AI systems?",
      "Should this run on cloud or on-premise?",
    ],
    audience: [
      "Software and AI engineers",
      "Solution architects",
      "Technical teams delivering AI implementation projects",
    ],
    topics: [
      "Agentic AI engineering and LLM concepts",
      "End-to-end agent development lifecycle",
      "Production architecture, evaluation, security and governance",
      "AI infrastructure on cloud and on-premise",
      "Selling and delivering AI products and solutions",
    ],
    related: {
      label: "Industry and tech stack specializations",
      href: `${BASE}/ai-fde-programs-industry-function-tech-stack`,
    },

    // 4. WHY CHOOSE US
    whyChooseUs: [
      {
        title: "40+ Production Labs & 2 Capstones",
        desc: "Over 50% of program time is spent coding in real development sandboxes, producing portfolio-grade enterprise systems.",
      },
      {
        title: "Modern 2026 Agentic Tech Stack",
        desc: "Updated monthly with cutting-edge tools: LangGraph, MCP, DeepSeek, Claude 3.7 / Sonnet, OpenAI o3, and Llama 3.",
      },
      {
        title: "Enterprise Deployment Standards",
        desc: "Learn architectures validated across Fortune 2000 deployments — including strict governance, guardrails, and audit trails.",
      },
      {
        title: "Direct Practitioner Mentorship",
        desc: "1-on-1 code reviews and architectural critiques by senior forward-deployed architects and practitioners.",
      },
    ],
  },
  {
    slug: "ai-strategist-business-operator",
    curriculum: curricula.operator,
    title: "AI Strategist / Business Operator",
    summary:
      "Translate business goals into high-impact AI strategies and put AI to work in day-to-day operations.",

    // 1. ROLE: For whom it is built
    role: {
      title: "AI Strategist / Business Operator",
      subtitle: "The Operational Catalyst Driving AI Adoption Across Business Functions",
      overview:
        "The AI Strategist and Business Operator is the non-technical champion who unlocks 10x productivity and process innovation across core enterprise workflows. While engineers build underlying systems, business operators identify workflow bottlenecks, reimagine business processes with human-in-the-loop AI, and pilot no-code agentic solutions. They bridge domain knowledge in finance, HR, legal, sales, and operations with modern AI capabilities.",
      builtFor: [
        {
          title: "Operations & Business Unit Leaders",
          desc: "COOs, VPs, Directors, and Managers modernizing operational workflows and eliminating manual administrative friction.",
        },
        {
          title: "Sales, Marketing & Commercial Teams",
          desc: "Revenue teams leveraging AI agents for deep market research, hyper-personalized outreach, and proposal generation.",
        },
        {
          title: "Finance, Risk & Compliance Professionals",
          desc: "Specialists applying Agentic Document Workflows (ADW) for audit analysis, invoice reconciliations, and regulatory compliance.",
        },
        {
          title: "Domain SMEs & Business Analysts",
          desc: "Functional experts looking to design no-code agents, spreadsheet automation, and conversational data analytics.",
        },
      ],
      responsibilities: [
        "Auditing existing business operations to identify high-leverage AI opportunities",
        "Designing TO-BE Agentic workflows with human-in-the-loop decision checkpoints",
        "Deploying no-code AI agents, custom GPTs, and spreadsheet automation across business units",
        "Developing business cases, cost-benefit analyses, and ROI dashboards for AI investments",
        "Leading change management and upskilling teams to adopt AI assistants into daily routines",
      ],
    },

    // 2. PROGRAM: Explaining the program
    programDetails: {
      tagline: "40 Hours of Practical, No-Code Business AI Transformation",
      overview:
        "This 40-hour executive and operational program equips non-technical leaders with hands-on fluency in Generative and Agentic AI. Through 20+ live tool demonstrations, hands-on prompting labs, and no-code agent construction exercises, you will learn how to turn business pain points into working AI assistants. You will leave with a complete roadmap for operationalizing AI in your team.",
      methodology: [
        {
          title: "20+ Interactive Tool Demos",
          desc: "Experience state-of-the-art AI tools for document synthesis, spreadsheet intelligence, and autonomous research.",
        },
        {
          title: "Zero-Code Agent Building",
          desc: "Build functional business copilots and workflow automations without writing a single line of traditional code.",
        },
        {
          title: "Business ROI Modeling",
          desc: "Calculate hard cost savings, employee hours reclaimed, and efficiency gains using standardized financial models.",
        },
        {
          title: "Governance & Risk Readiness",
          desc: "Master prompt safety, brand protection, and legal compliance under global AI regulations.",
        },
      ],
      keyOutcomes: [
        "Prioritize business AI use cases with proven impact vs feasibility scoring matrices",
        "Build and deploy custom business copilots for domain workflows in hours rather than months",
        "Lead operational process re-engineering and cultural AI adoption across your department",
        "Protect corporate data assets with robust prompt security and Responsible AI frameworks",
      ],
    },

    questions: [
      "Where should we apply AI first?",
      "How do we redesign processes and bring people along?",
      "How do we manage AI governance and risk?",
      "How do we measure return on AI investment?",
    ],
    audience: [
      "Sales and pre-sales teams",
      "Delivery teams",
      "Product managers",
      "Operations teams",
      "Other non-tech and low-tech roles",
    ],
    topics: [
      "Identifying and prioritising AI use cases",
      "Process re-engineering and change management",
      "AI governance and risk",
      "Measuring return on AI investment",
    ],

    // 4. WHY CHOOSE US
    whyChooseUs: [
      {
        title: "Immediate On-the-Job Application",
        desc: "Designed specifically for rapid implementation; participants deploy real workflow automations during the program.",
      },
      {
        title: "Zero Coding Required",
        desc: "Empowers low-code and non-technical business professionals using modern visual builders, agent interfaces, and spreadsheet AI.",
      },
      {
        title: "Trained Thousands of Enterprise Leaders",
        desc: "Over 2.5 years of delivering AI enablement workshops to senior executives across Fortune 2000 enterprises.",
      },
      {
        title: "Comprehensive Responsible AI & Governance",
        desc: "In-depth coverage of EU AI Act, risk mitigation, and guardrails tailored specifically to business decision-makers.",
      },
    ],
  },
  {
    slug: "ai-native-software-development",
    curriculum: curricula.nativeDev,
    title: "AI Native Software Development",
    summary:
      "Build software with AI coding agents such as Claude Code, Codex and GitHub Copilot.",

    // 1. ROLE: For whom it is built
    role: {
      title: "AI-Native Software Developer",
      subtitle: "The 10x Engineer Leveraging Autonomous Coding Agents & Open Standards",
      overview:
        "The AI-Native Software Developer represents the modern evolution of software engineering. Rather than manually typing boilerplate, memorizing syntactical edge cases, and hand-crafting unit tests, AI-native engineers operate as software architects. They guide autonomous CLI coding agents (Claude Code, Aider, Codex), conduct Spec-Driven Development, leverage Model Context Protocol (MCP) servers, and automate repository-level workflows through AGENTS.md conventions.",
      builtFor: [
        {
          title: "Frontend, Backend & Full-Stack Developers",
          desc: "Engineers wanting to multiply code throughput, automate refactoring, and orchestrate terminal-based coding agents.",
        },
        {
          title: "Engineering Managers & Tech Leads",
          desc: "Leaders modernizing team software development life cycles (SDLC), code review pipelines, and quality gates.",
        },
        {
          title: "QA & Test Automation Engineers",
          desc: "Specialists using reasoning models and browser agents to generate comprehensive test suites and bug reproductions.",
        },
        {
          title: "DevOps & Cloud Engineers",
          desc: "Practitioners automating CI/CD scripting, infrastructure-as-code, and agentic PR validation workflows.",
        },
      ],
      responsibilities: [
        "Directing autonomous CLI coding agents (Claude Code, OpenAI Codex, Aider) for multi-file feature development",
        "Authoring precise technical specifications using GitHub Spec Kit to eliminate ambiguous prompting",
        "Developing and configuring custom Model Context Protocol (MCP) servers for database and API context",
        "Structuring team-wide repository standards using AGENTS.md and custom Agent Skills",
        "Implementing automated agentic PR reviews, regression testing, and CI/CD validation loops",
      ],
    },

    // 2. PROGRAM: Explaining the program
    programDetails: {
      tagline: "40 Hours of Hands-on AI-Native Engineering, MCP Standards & Spec-Driven Coding",
      overview:
        "This 40-hour hands-on masterclass transforms traditional software developers into AI-native engineering powerhouses. Moving far beyond trivial tab-autocomplete suggestions, you will master deterministic, reproducible workflows using state-of-the-art coding agents. Learn how to scaffold entire services from specs, build custom MCP developer tools, and establish automated multi-agent code reviews.",
      methodology: [
        {
          title: "Spec-Driven Development (SDD)",
          desc: "Learn to write structured PRDs and markdown technical specs with GitHub Spec Kit to achieve zero-hallucination code generation.",
        },
        {
          title: "MCP & Agent Skills Tooling",
          desc: "Build custom Model Context Protocol servers in TypeScript/Python to give coding agents access to internal schemas and logs.",
        },
        {
          title: "Enterprise Monorepo Refactoring",
          desc: "Safely navigate and refactor complex 50k+ LOC repositories with automated context budgeting and symbol search.",
        },
        {
          title: "Agentic CI/CD & Testing",
          desc: "Deploy AI-driven pull request reviewers and automated test generation pipelines in GitHub Actions.",
        },
      ],
      keyOutcomes: [
        "Achieve 3x-5x development velocity while maintaining high code quality and test coverage",
        "Eliminate trial-and-error prompting with structured Spec-Driven Development",
        "Build and distribute custom MCP servers and Agent Skills across your engineering organization",
        "Standardize team-level agent behavior using repository-grounded AGENTS.md rule engines",
      ],
    },

    questions: [
      "Which AI coding agent should I use for which task?",
      "How do I get consistent results instead of trial-and-error prompting?",
      "How do I review and test code that an agent wrote?",
      "How do MCP, Agent Skills and AGENTS.md fit into my workflow?",
    ],
    audience: [
      "Software developers",
      "Tech leads and architects",
      "QA and DevOps engineers",
    ],
    topics: [
      "Working with Claude Code, OpenAI Codex and GitHub Copilot",
      "Spec driven development with GitHub Spec Kit",
      "Code generation, review, testing and deployment with AI agents",
      "Open standards: MCP, Agent Skills and AGENTS.md",
    ],

    // 4. WHY CHOOSE US
    whyChooseUs: [
      {
        title: "Pioneers in Open Standards (MCP & Agent Skills)",
        desc: "Learn the official Model Context Protocol (MCP) and Agent Skills frameworks from practitioners actively contributing to the ecosystem.",
      },
      {
        title: "Beyond Simple Autocomplete",
        desc: "Focus on multi-file autonomous agents, terminal tooling, and end-to-end SDLC automation rather than basic line completion.",
      },
      {
        title: "Enterprise Codebase Labs",
        desc: "All labs run against real, complex monorepos with real dependencies, tests, and CI/CD pipelines.",
      },
      {
        title: "Immediate Developer Productivity Gains",
        desc: "Leave the program with customized developer templates, configured MCP servers, and team-ready AGENTS.md standards.",
      },
    ],
  },
];

export const getProgram = (slug) => programs.find((p) => p.slug === slug);
