"use client";

import { useEffect } from "react";

// Last-resort boundary for errors in the root layout. Replaces the layout,
// so it must render its own <html> and <body>.
export default function GlobalError({ error, retry }) {
  useEffect(() => {
    console.error("[global-error]", error?.digest ?? "", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          background: "#f9f7ef",
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          margin: 0,
        }}
      >
        <div>
          <title>Something went wrong | EnterpriseSI</title>
          <meta name="robots" content="noindex" />
          <h1>Something went wrong</h1>
          <p>Please try again in a moment.</p>
          <button onClick={() => retry()}>Try again</button>
        </div>
      </body>
    </html>
  );
}
