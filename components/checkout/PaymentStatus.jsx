"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock } from "lucide-react";
import { api, refresh } from "@/lib/api";

export default function PaymentStatus() {
  const orderId = useSearchParams().get("order_id");
  const [state, setState] = useState({ loading: true });

  const check = useCallback(() => {
    setState({ loading: true });
    api(`/payments/orders/${encodeURIComponent(orderId ?? "")}`).then(async (r) => {
      // Enrollment changes the user's company/batch, so fetch a token carrying the new claims.
      if (r.data?.status === "PAID") await refresh();
      setState({ ...r.data, error: r.ok ? undefined : r.error ?? "Could not check the payment." });
    });
  }, [orderId]);
  useEffect(check, [check]);

  // Paid but still PENDING: the webhook may be mid-enrollment, so ask again for ~20s before giving up.
  const retries = useRef(0);
  const pending = state.status === "PAID" && state.enrollmentStatus === "PENDING";
  useEffect(() => {
    if (!pending || retries.current >= 10) return;
    const t = setTimeout(() => {
      retries.current += 1;
      check();
    }, 2000);
    return () => clearTimeout(t);
  }, [pending, check]);

  const labUrl = process.env.NEXT_PUBLIC_LAB_URL;
  const enrolled = state.status === "PAID" && state.enrollmentStatus === "ENROLLED";
  // Send the buyer to the lab platform once enrolled; the button below is the fallback.
  useEffect(() => {
    if (!enrolled) return;
    const t = setTimeout(() => window.location.assign(labUrl), 3000);
    return () => clearTimeout(t);
  }, [enrolled, labUrl]);

  const paid = state.status === "PAID";
  return (
    <div className="mx-auto flex min-h-screen max-w-lg items-center px-4 pb-16 pt-32">
      <div className="w-full rounded-3xl border border-neutral-300/80 bg-white p-8 text-center shadow-xl">
        {state.loading ? (
          <p className="text-neutral-600">Confirming your payment…</p>
        ) : paid ? (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
            <h1 className="mt-4 text-2xl font-semibold">Payment successful</h1>
            <p className="mt-2 text-neutral-600">{enrolled ? "You are enrolled. Redirecting you to the lab platform…" : "Payment received."}</p>
            {enrolled ? (
              <a href={labUrl} className="mt-6 inline-block rounded-lg bg-[#1569a9] px-6 py-3 text-sm font-medium text-white">
                Open the lab platform
              </a>
            ) : (
              <p className="mt-4 text-sm text-amber-700">We are setting up your access. If the lab does not open soon, contact support.</p>
            )}
          </>
        ) : (
          <>
            <Clock className="mx-auto h-12 w-12 text-amber-500" />
            <h1 className="mt-4 text-2xl font-semibold">Payment not confirmed yet</h1>
            <p className="mt-2 text-neutral-600">{state.error ?? "If you were charged, it can take a minute to confirm."}</p>
            <div className="mt-6 flex justify-center gap-3">
              <button onClick={check} className="rounded-lg bg-[#1569a9] px-6 py-3 text-sm font-medium text-white">Check again</button>
              <Link href="/courses" className="rounded-lg border border-neutral-300 px-6 py-3 text-sm font-medium">Back to courses</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
