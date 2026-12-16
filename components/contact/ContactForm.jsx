"use client";

import { useState } from "react";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";
import { track } from "@/lib/analytics";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL } from "@/lib/site";

const TOPICS = [
  "Enterprise AI training",
  "Agentic AI platform",
  "Individual courses",
  "Pricing and plans",
  "Partnerships",
  "Something else",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELD =
  "bg-[#f9f7ef] border-neutral-300 focus:border-[#1569a9] h-11";

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 20)
    e.message = "Please tell us a little more (at least 20 characters).";
  return e;
}

function FieldError({ id, text }) {
  if (!text) return null;
  return (
    <p id={id} className="text-xs font-medium text-red-700">
      {text}
    </p>
  );
}

export default function ContactForm({ defaultTopic = TOPICS[0], source = "Contact" }) {
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | failed

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(data.entries());

    // Honeypot: bots fill the hidden field. Pretend success, send nothing.
    if (values._honey) {
      setState("sent");
      return;
    }

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector("[aria-invalid='true']")?.focus();
      return;
    }

    setState("sending");
    data.append("_subject", `New ${source} Message (${values.topic}) - EnterpriseSI`);
    data.append("_template", "table");
    data.append("_captcha", "false");
    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/abhiroop@enterprisesi.co",
        { method: "POST", body: data, headers: { Accept: "application/json" } },
      );
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) === "false") throw new Error("failed");
      track("generate_lead", { form: source.toLowerCase().replace(/ /g, "_") });
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="py-12 px-4 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-[#1569a9]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="text-2xl font-bold text-neutral-900">Message sent</h3>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-neutral-600">
          Thank you for contacting EnterpriseSI. We reply within 1-2 business days.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-2 cursor-pointer rounded-xl border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 hover:bg-[#f2efe4]"
        >
          Send another message
        </button>
      </div>
    );
  }

  const invalid = (k) => (errors[k] ? "true" : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby="contact-privacy">
      {state === "failed" && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            We could not send your message. Please try again, or email us at{" "}
            <a className="font-semibold underline" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            .
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name" className="text-sm font-semibold text-neutral-700">
            Full name *
          </Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            aria-invalid={invalid("name")}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={FIELD}
          />
          <FieldError id="contact-name-error" text={errors.name} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email" className="text-sm font-semibold text-neutral-700">
            Work email *
          </Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="name@company.com"
            aria-invalid={invalid("email")}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={FIELD}
          />
          <FieldError id="contact-email-error" text={errors.email} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-company" className="text-sm font-semibold text-neutral-700">
            Company (optional)
          </Label>
          <Input
            id="contact-company"
            name="company"
            autoComplete="organization"
            className={FIELD}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-topic" className="text-sm font-semibold text-neutral-700">
            What is this about? *
          </Label>
          <select
            id="contact-topic"
            name="topic"
            required
            defaultValue={defaultTopic}
            className="h-11 w-full rounded-md border border-neutral-300 bg-[#f9f7ef] px-3 text-sm focus:border-[#1569a9] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message" className="text-sm font-semibold text-neutral-700">
          Message *
        </Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your team, goals or question."
          aria-invalid={invalid("message")}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="bg-[#f9f7ef] border-neutral-300 focus:border-[#1569a9] resize-none"
        />
        <FieldError id="contact-message-error" text={errors.message} />
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={state === "sending"}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1569a9] px-6 py-4 text-base font-semibold text-white shadow-md shadow-[#1569a9]/25 transition-all hover:bg-[#0d5a8f] disabled:opacity-60"
      >
        {state === "sending" ? (
          "Sending..."
        ) : (
          <>
            <span>Send message</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
      <p id="contact-privacy" className="text-xs text-neutral-500">
        We use your details only to reply to this message.
      </p>
    </form>
  );
}
