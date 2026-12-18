"use client";

import { useEffect } from "react";

/**
 * Last-resort error page, used only when the root layout itself fails.
 * It replaces the whole document, so it carries its own <html>, <body> and
 * inline styles (the site's CSS and fonts may not have loaded).
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#fdf8f3",
          color: "#2b0a12",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          padding: "24px",
        }}
      >
        <main style={{ maxWidth: 480, textAlign: "center" }}>
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#8b1e3f" }}>
            Thangavel Textile
          </p>
          <h1 style={{ fontSize: 32, margin: "12px 0" }}>Something went wrong</h1>
          <p style={{ lineHeight: 1.6, color: "#5c4a4f" }}>
            The website could not load. Please try again, or contact us on
            WhatsApp for retail and wholesale enquiries.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{ padding: "12px 22px", borderRadius: 8, border: 0, background: "#6f1325", color: "#fff", fontWeight: 700, cursor: "pointer" }}
            >
              Try again
            </button>
            <a
              href="/"
              style={{ padding: "12px 22px", borderRadius: 8, border: "1px solid #e8cfd5", color: "#6f1325", fontWeight: 700, textDecoration: "none", background: "#fff" }}
            >
              Back to Home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
