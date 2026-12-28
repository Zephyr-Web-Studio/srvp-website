"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ reset }: ErrorProps) {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-surface text-primary">
        <AlertTriangle className="h-7 w-7 text-accent" aria-hidden="true" />
      </div>
      <h1 className="text-3xl font-semibold text-primary sm:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-muted">
        We encountered an unexpected issue while loading this page. Please try again or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-light"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-md border border-border bg-white px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-surface"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
