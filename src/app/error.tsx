"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FaExclamationTriangle, FaHome, FaRedoAlt, FaWhatsapp } from "react-icons/fa";

import { siteConfig } from "@/data/site";

/**
 * Shown when a page fails to render (for example, the backend is down or a
 * component throws). The navbar and footer stay visible around it, and the
 * visitor can retry without a full reload.
 */
export default function ErrorPage({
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
    <div className="bg-cream-50">
      <section className="container-x grid min-h-[70vh] place-items-center py-16">
        <div className="w-full max-w-xl rounded-lg border border-primary-100 bg-white p-8 text-center shadow-warm sm:p-10">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-lg bg-primary-50 text-secondary">
            <FaExclamationTriangle className="h-6 w-6" />
          </span>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-primary-950 sm:text-4xl">
            Something went wrong
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink-muted sm:text-base">
            This page could not load right now. Please try again in a moment.
            You can still reach us directly for retail or wholesale enquiries.
          </p>

          {error.digest && (
            <p className="mt-3 text-xs text-ink-muted">Reference: {error.digest}</p>
          )}

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-secondary"
            >
              <FaRedoAlt className="h-3.5 w-3.5" />
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-200 bg-white px-6 py-3 text-sm font-bold text-primary-900 transition hover:border-secondary hover:text-secondary"
            >
              <FaHome className="h-4 w-4" />
              Back to Home
            </Link>
            <a
              href={siteConfig.socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-secondary px-6 py-3 text-sm font-bold text-white transition hover:bg-secondary-dark"
            >
              <FaWhatsapp className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
