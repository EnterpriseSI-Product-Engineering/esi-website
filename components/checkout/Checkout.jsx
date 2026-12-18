"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ShieldCheck } from "lucide-react";

export default function Checkout({ slug, title, price }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Not logged in (and refresh failed) -> login, then come straight back here.
  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => (d?.user ? setUser(d.user) : router.replace(`/login?next=${encodeURIComponent(`/checkout/${slug}`)}`)))
      .catch(() => setError("Could not check your login. Refresh the page."));
  }, [slug, router]);

  async function pay(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course: slug, phone: new FormData(e.target).get("phone") }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      window.location.href = data.url; // Cashfree's hosted payment page; it returns to /checkout/status
      return;
    } catch (err) {
      setError(err.message || "Something went wrong. Try again.");
    }
    setBusy(false);
  }

  const available = price > 0;

  return (
    <div className="mx-auto flex min-h-screen max-w-lg items-center px-4 pb-16 pt-32">
      <div className="w-full rounded-3xl border border-neutral-300/80 bg-white p-6 shadow-xl sm:p-10">
        <h1 className="text-2xl font-semibold text-neutral-900">Complete your enrollment</h1>
        {!user ? (
          <p className="mt-6 text-sm text-neutral-600">{error || "Checking your account…"}</p>
        ) : (
          <form onSubmit={pay} className="mt-6 space-y-5">
            <div className="rounded-xl bg-[#f9f7ef] p-4">
              <p className="text-sm text-neutral-600">Course</p>
              <p className="font-medium text-neutral-900">{title}</p>
              <p className="mt-3 flex items-baseline justify-between border-t border-neutral-300/70 pt-3">
                <span className="text-sm text-neutral-600">Total</span>
                <span className="text-2xl font-semibold text-[#1569a9]">
                  {available ? `₹${price.toLocaleString("en-IN")}` : "Not priced yet"}
                </span>
              </p>
            </div>
            <p className="text-sm text-neutral-600">
              Enrolling as <span className="font-medium text-neutral-900">{user.name}</span> ({user.email})
            </p>
            {!user.phone && (
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-neutral-700">Mobile number (required by the payment gateway)</span>
                <input
                  name="phone" type="tel" required pattern="[+\d\s-]{10,15}" autoComplete="tel" placeholder="98765 43210"
                  className="h-11 w-full rounded-lg border border-neutral-300 px-3 text-sm outline-none focus:border-[#1569a9] focus:ring-2 focus:ring-[#1569a9]/25"
                />
              </label>
            )}
            {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            <button
              disabled={busy || !available}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1569a9] font-medium text-white transition hover:bg-[#115a91] disabled:opacity-60"
            >
              <Lock className="h-4 w-4" /> {busy ? "Redirecting…" : "Continue to payment"}
            </button>
            <p className="flex items-center justify-center gap-1.5 text-xs text-neutral-500">
              <ShieldCheck className="h-3.5 w-3.5" /> Payments are processed by Cashfree. We never see your card details.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
