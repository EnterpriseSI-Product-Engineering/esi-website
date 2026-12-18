"use client";

import { useEffect, useSyncExternalStore } from "react";
import { track } from "@/lib/analytics";

// Consent banner and CTA tracking. The tag itself is in GoogleTagManager.jsx.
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
    // gtag-style consent commands must be pushed as an `arguments` object
    (function () {
      window.dataLayer?.push(arguments);
    })("consent", "update", { analytics_storage: value });
    window.dispatchEvent(new Event(KEY));
  };

  return (
    <>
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
