"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import { track } from "@/lib/analytics";

// GA4 is off unless NEXT_PUBLIC_GA_ID is set, and loads only after consent.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "analytics-consent"; // "granted" | "denied"

const subscribe = (cb) => {
  window.addEventListener(KEY, cb);
  return () => window.removeEventListener(KEY, cb);
};
const read = () => localStorage.getItem(KEY) ?? "ask";
const readOnServer = () => null;

export default function Analytics() {
  const consent = useSyncExternalStore(subscribe, read, readOnServer);

  useEffect(() => {
    if (!GA_ID) return;
    // One delegated listener for the calls to action.
    const onClick = (e) => {
      const href = e.target.closest?.("a[href]")?.getAttribute("href");
      if (href && /^(\/demo|\/contact|#inquiry|#updates|mailto:)/.test(href))
        track("cta_click", { destination: href.split(":")[0], page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const choose = (value) => {
    localStorage.setItem(KEY, value);
    window.dispatchEvent(new Event(KEY));
  };

  if (!GA_ID) return null;

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {consent === "ask" && (
        <div
          role="region"
          aria-label="Analytics consent"
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-xl rounded-2xl border border-neutral-300 bg-white p-4 shadow-xl"
        >
          <p className="text-sm text-neutral-700">
            May we use analytics cookies to see which pages are useful? The site works either way.
          </p>
          <div className="mt-3 flex gap-3">
            <button type="button" onClick={() => choose("granted")} className="rounded-lg bg-[#1569a9] px-4 py-2 text-sm font-semibold text-white">
              Accept
            </button>
            <button type="button" onClick={() => choose("denied")} className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800">
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
