import Breadcrumbs from "@/components/common/Breadcrumbs";
import Faq from "@/components/common/Faq";
import JsonLd from "@/components/common/JsonLd";
import ContactForm from "@/components/contact/ContactForm";
import { Page, Hero, Button, TextLink, Section, Cards } from "@/components/common/Landing";
import { SITE_URL } from "@/lib/site";

// Facts only: durations, audiences and delivery details come from the
// /solutions pages and course curricula.
const PROGRAMS = [
  { title: "Business AI programs", meta: "8-16 hours", text: "For CXOs, business practitioners, finance and audit, supply chain, HR and customer service teams.", href: "/solutions/business-ai-programs" },
  { title: "Technical AI programs", meta: "24-60 hours", text: "For engineers, architects, data scientists, testers and technical leaders.", href: "/solutions/ai-technical-programs" },
  { title: "AI Forward Deployed Architect", meta: "80 hours", text: "For solution architects and technical leads who take enterprise AI into production.", href: "/solutions/ai-forward-deployed-architect" },
];

const TECHNOLOGIES = [
  { title: "Agentic AI and RAG", text: "AI agents, multi-agent systems, MCP servers and enterprise RAG pipelines." },
  { title: "AWS, GCP and Azure AI", text: "Amazon Bedrock, Google Vertex AI and Azure AI Foundry." },
  { title: "Model ecosystems", text: "OpenAI, Anthropic and Mistral technologies, plus open-weight models." },
  { title: "AI coding tools", text: "GitHub Copilot, Cursor, Google AI Studio, Replit and Lovable.dev." },
];

const CUSTOMIZATION = [
  { title: "AI-native scoring", text: "Scoring and measurement across your key employee categories." },
  { title: "Learning paths", text: "Paths and journeys for your key employee personas, built around outcomes." },
  { title: "Competency mapping", text: "Journeys mapped to competency goals and KRAs with metrics." },
];

const USE_CASES = [
  { title: "Leadership alignment", text: "Help senior leaders understand what generative and agentic AI change in their business." },
  { title: "Finance, audit and risk", text: "Domain programs for practitioners, alongside our business pilot accelerators." },
  { title: "Engineering enablement", text: "Teach teams to design, ship and operate agents and RAG applications." },
  { title: "Process redesign", text: "Find AI use cases and design the to-be agentic process with no coding." },
  { title: "Software delivery", text: "Use AI coding assistants across architecture, testing and deployment." },
  { title: "BFSI and fintech", text: "Sandboxed experimentation for regulated teams.", href: "/blog/agentic-ai-playground-bfsi-fintech" },
];

const DELIVERY = [
  { title: "Instructor-led cohorts", text: "Practitioner-led sessions, technical demonstrations and enterprise case studies." },
  { title: "Hands-on labs", text: "Practical labs with AI tooling and cloud infrastructure, plus capstone projects." },
  { title: "Assessment", text: "Skill evaluation, MCQ assessments and skills interviews in the longer programs." },
];

const FAQS = [
  ["Can the training be customised for our roles?", "Yes. We build learning paths for your key employee personas and map them to competency goals. Tell us the roles and outcomes you need."],
  ["How long are corporate AI training programs?", "Business programs run 8 to 16 hours. Technical programs run 24 to 80 hours depending on depth."],
  ["Do non-technical teams need to know how to code?", "No. Business programs and the no-code business operator track are built for non-technical roles."],
  ["How is pricing decided?", "Corporate training is quoted per engagement. Send the inquiry form with your team size and goals."],
];

export default function CorporateTraining() {
  return (
    <Page>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Corporate AI Training",
          serviceType: "Corporate training",
          url: `${SITE_URL}/corporate-training`,
          provider: { "@id": `${SITE_URL}/#organization` },
          audience: { "@type": "BusinessAudience" },
        }}
      />
      <div>
        <Breadcrumbs items={[["Corporate Training", "/corporate-training"]]} />
        <Hero
          title="Corporate AI Training for Enterprise Teams"
          intro="EnterpriseSI upskills leaders, business teams and engineers in generative and agentic AI, with instructor-led programs, hands-on labs and learning paths shaped around your roles."
        >
          <Button href="#inquiry">Request corporate training</Button>
          <Button href="/demo" secondary>Book a demo</Button>
        </Hero>
      </div>

      <Section id="programs" title="Enterprise training programs">
        <Cards items={PROGRAMS} />
      </Section>
      <Section id="technologies" title="Technologies we train on">
        <Cards items={TECHNOLOGIES} />
      </Section>
      <Section id="customisation" title="Customised to your organisation" intro="Generic courses rarely change how a team works. We start from your roles and outcomes.">
        <Cards items={CUSTOMIZATION} />
        <p className="mt-4"><TextLink href="/solutions/ai-talent-transformation-strategy">AI talent transformation strategy</TextLink></p>
      </Section>
      <Section id="use-cases" title="Enterprise use cases">
        <Cards items={USE_CASES} />
      </Section>
      <Section id="delivery" title="How training is delivered">
        <Cards items={DELIVERY} />
      </Section>
      <Section id="trainers" title="Who teaches" intro="Our mentors and instructors are experts in AI, enterprise applications and business domains. Programs draw on AI consulting and pilot work, and content is updated monthly.">
        <TextLink href="/about-us">Meet our leadership</TextLink>
      </Section>

      <Faq items={FAQS} />

      <Section id="inquiry" title="Send a corporate training inquiry" intro="Tell us your team size, roles and goals. We reply within 1-2 business days.">
        <div className="max-w-2xl rounded-3xl border border-neutral-300/90 p-6 shadow-xl sm:p-8">
          <ContactForm defaultTopic="Enterprise AI training" source="Corporate Training" />
        </div>
      </Section>

      <p className="text-neutral-700">
        Related: <TextLink href="/product/agentic-ai-builder-playground">AI builder playground</TextLink>,{" "}
        <TextLink href="/product/agentic-ai-business-pilot-accelerators">business pilot accelerators</TextLink> and{" "}
        <TextLink href="/product-innovation/employee-ai-capability-assessment-advisory">AI capability assessment</TextLink>.
      </p>
    </Page>
  );
}
