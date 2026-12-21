"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { api, setToken } from "@/lib/api";
import { Eye, EyeOff, Lock, Mail, Phone, User, CheckCircle2 } from "lucide-react";

const perks = [
  "Access your enrolled courses anywhere",
  "Track your progress across programs",
  "Hands-on labs and AI-native curriculum",
];

function Field({ icon: Icon, label, right, ...props }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-neutral-700">{label}</span>
      <span className="relative block">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          {...props}
          className="h-11 w-full rounded-lg border border-neutral-300 bg-white pl-10 pr-10 text-sm outline-none transition focus:border-[#1569a9] focus:ring-2 focus:ring-[#1569a9]/25"
        />
        {right}
      </span>
    </label>
  );
}

export default function AuthForm({ mode }) {
  const register = mode === "register";
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const form = Object.fromEntries(new FormData(e.target));
    let res = register ? await api("/auth/register", { method: "POST", body: form, auth: false }) : null;
    // Register has no session of its own, so log in right after it succeeds.
    if (!register || res.ok) res = await api("/auth/login", { method: "POST", body: { email: form.email, password: form.password }, auth: false });
    if (res.ok && res.data?.accessToken) {
      setToken(res.data.accessToken);
      // Only same-site relative redirects; default is the homepage.
      router.push(next?.startsWith("/") && !next.startsWith("//") ? next : "/");
      router.refresh();
      return; // keep the button disabled while navigating
    }
    setBusy(false);
    setError(
      res.data?.requires2FA
        ? "This account uses two-factor login, which is not supported here yet."
        : res.error ?? "Something went wrong. Try again."
    );
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl items-center px-4 pb-16 pt-32">
      <div className="grid w-full overflow-hidden rounded-3xl border border-neutral-300/80 bg-white shadow-xl md:grid-cols-2">
        <aside className="hidden flex-col justify-between bg-gradient-to-br from-[#1569a9] to-[#0b3d66] p-10 text-white md:flex">
          <div>
            <h2 className="text-3xl font-semibold leading-tight">
              {register ? "Start your AI-native journey" : "Welcome back"}
            </h2>
            <p className="mt-3 text-white/80">
              {register ? "Create an account to unlock courses and programs." : "Log in to continue learning."}
            </p>
          </div>
          <ul className="space-y-3 text-sm">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" /> {p}
              </li>
            ))}
          </ul>
        </aside>

        <div className="p-6 sm:p-10">
          <h1 className="text-2xl font-semibold text-neutral-900">{register ? "Create your account" : "Log in"}</h1>
          <p className="mb-6 mt-1 text-sm text-neutral-600">
            {register ? "Takes less than a minute." : "Enter your email and password."}
          </p>

          <form onSubmit={onSubmit} className="space-y-4">
            {register && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field icon={User} label="First name" name="firstName" required autoComplete="given-name" placeholder="Jane" />
                <Field icon={User} label="Last name" name="lastName" required autoComplete="family-name" placeholder="Doe" />
              </div>
            )}
            <Field icon={Mail} label="Email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
            {register && (
              <Field icon={Phone} label="Phone (optional)" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" />
            )}
            <Field
              icon={Lock}
              label="Password"
              name="password"
              type={show ? "text" : "password"}
              required
              minLength={register ? 8 : undefined}
              autoComplete={register ? "new-password" : "current-password"}
              placeholder={register ? "At least 8 characters" : "Your password"}
              right={
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  aria-label={show ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}
            <button
              disabled={busy}
              className="h-11 w-full rounded-lg bg-[#1569a9] text-sm font-medium text-white transition hover:bg-[#115a91] disabled:opacity-60"
            >
              {busy ? "Please wait…" : register ? "Create account" : "Log in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-neutral-600">
            {register ? "Already have an account? " : "New here? "}
            <Link
              href={{ pathname: register ? "/login" : "/register", query: next ? { next } : {} }}
              className="font-medium text-[#1569a9] underline-offset-4 hover:underline"
            >
              {register ? "Log in" : "Create an account"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
