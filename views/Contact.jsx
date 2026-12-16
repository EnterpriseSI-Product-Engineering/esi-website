import Link from "next/link";
import { Mail, Building2, GraduationCap } from "lucide-react";
import JsonLd, { breadcrumbLd } from "@/components/common/JsonLd";
import ContactForm from "@/components/contact/ContactForm";
import { SITE_URL, SITE_NAME, LEGAL_NAME, CONTACT_EMAIL, SOCIAL_PROFILES } from "@/lib/site";

const FAQS = [
  [
    "How quickly will EnterpriseSI reply?",
    "We aim to reply to every message within 1-2 business days.",
  ],
  [
    "I want AI training for my team. Where should I start?",
    "Book a demo so a solutions architect can understand your goals, or send a message here with your team size and priorities. You can also browse our enterprise AI training programs first.",
  ],
  [
    "I am an individual learner. How do I enrol?",
    "Browse the course catalog and open a course for its curriculum and details. Use this form if you have a question the course page does not answer.",
  ],
  [
    "Where can I see plans and pricing?",
    "Plans for learners, builders and enterprises are on the pricing page. Write to us for a custom enterprise quote.",
  ],
];

export default function Contact() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${SITE_URL}/contact#webpage`,
          url: `${SITE_URL}/contact`,
          name: `Contact ${SITE_NAME}`,
          isPartOf: { "@id": `${SITE_URL}/#organization` },
          about: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          ["Home", SITE_URL],
          ["Contact Us", `${SITE_URL}/contact`],
        ])}
      />
      <div className="bg-[#f9f7ef] px-4 pb-24 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-500">
            <ol className="flex gap-2">
              <li>
                <Link href="/" className="hover:underline">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-neutral-800">Contact Us</li>
            </ol>
          </nav>

          <header className="mb-12 max-w-3xl">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
              Contact EnterpriseSI
            </h1>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
              Questions about enterprise AI training, our agentic AI platform or
              our courses? Send us a message or write to us directly. We reply
              within 1-2 business days.
            </p>
          </header>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-8 lg:col-span-5">
              <section aria-labelledby="contact-details-heading">
                <h2 id="contact-details-heading" className="text-xl font-bold text-neutral-900">
                  Contact details
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-neutral-700">
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#1569a9]" aria-hidden="true" />
                    <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-[#1569a9] hover:underline">
                      {CONTACT_EMAIL}
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_PROFILES.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#1569a9] hover:underline"
                    >
                      {SITE_NAME} on LinkedIn
                    </a>
                  </li>
                  <li className="text-neutral-600">
                    {SITE_NAME}, a brand of {LEGAL_NAME}
                  </li>
                </ul>
              </section>

              <section aria-labelledby="contact-paths-heading">
                <h2 id="contact-paths-heading" className="text-xl font-bold text-neutral-900">
                  Find the right team
                </h2>
                <ul className="mt-4 space-y-4">
                  <li className="flex gap-3">
                    <Building2 className="mt-1 h-5 w-5 shrink-0 text-[#1569a9]" aria-hidden="true" />
                    <p className="text-sm leading-6 text-neutral-600">
                      <strong className="text-neutral-900">For companies:</strong> see{" "}
                      <Link href="/solutions/business-ai-programs" className="font-medium text-[#1569a9] underline underline-offset-4">
                        enterprise AI training programs
                      </Link>{" "}
                      or{" "}
                      <Link href="/demo" className="font-medium text-[#1569a9] underline underline-offset-4">
                        book a demo
                      </Link>
                      .
                    </p>
                  </li>
                  <li className="flex gap-3">
                    <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-[#1569a9]" aria-hidden="true" />
                    <p className="text-sm leading-6 text-neutral-600">
                      <strong className="text-neutral-900">For individuals:</strong> explore the{" "}
                      <Link href="/courses" className="font-medium text-[#1569a9] underline underline-offset-4">
                        AI course catalog
                      </Link>{" "}
                      or compare{" "}
                      <Link href="/pricing" className="font-medium text-[#1569a9] underline underline-offset-4">
                        plans and pricing
                      </Link>
                      .
                    </p>
                  </li>
                </ul>
              </section>
            </div>

            <section
              aria-labelledby="contact-form-heading"
              className="rounded-3xl border border-neutral-300/90 bg-[#f9f7ef] p-6 shadow-xl sm:p-8 lg:col-span-7"
            >
              <h2 id="contact-form-heading" className="mb-6 text-2xl font-bold text-neutral-900">
                Send us a message
              </h2>
              <ContactForm />
            </section>
          </div>

          <section aria-labelledby="contact-faq-heading" className="mt-20 max-w-3xl">
            <h2 id="contact-faq-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl">
              Before you write
            </h2>
            <dl className="mt-6 space-y-6">
              {FAQS.map(([q, a]) => (
                <div key={q}>
                  <dt className="font-semibold text-neutral-900">{q}</dt>
                  <dd className="mt-1 text-sm leading-6 text-neutral-600">{a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-neutral-600">
              Read our latest thinking on the{" "}
              <Link href="/blog" className="font-medium text-[#1569a9] underline underline-offset-4">
                agentic AI blog
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
