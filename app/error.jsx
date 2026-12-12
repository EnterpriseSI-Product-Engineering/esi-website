"use client";

import { useEffect } from "react";
import Link from "next/link";

// Route-level error boundary (unexpected runtime errors).
export default function Error({ error, retry }) {
  useEffect(() => {
    // `digest` matches the server log entry; swap for Sentry etc. when added.
    console.error("[route-error]", error?.digest ?? "", error);
  }, [error]);

  return (
    <>
      {/* hoisted to <head> by React: an error state must never be indexed */}
      <meta name="robots" content="noindex" />
      <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-semibold tracking-widest text-neutral-500">
        ERROR 500
      </p>
      <h1 className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-4 text-neutral-600">
        We hit an unexpected problem. Please try again.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          onClick={() => retry()}
          className="rounded-full bg-black px-5 py-2 text-sm text-white"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-neutral-300 px-5 py-2 text-sm"
        >
          Homepage
        </Link>
      </div>
      </main>
    </>
  );
}
