import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[65vh] flex-col items-center justify-center py-24 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
        <Compass className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        Error 404
      </span>
      <h1 className="mt-6 text-4xl font-semibold text-primary sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-lg text-base text-muted">
        The page you requested may have been moved, archived, or is not published yet. Explore the main sections of Shri Renuka Vidya Peetha School &amp; PU College below.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-light"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-md border border-primary/20 bg-white px-6 py-2.5 text-sm font-semibold text-primary transition hover:bg-surface"
        >
          Contact Office
        </Link>
      </div>
    </section>
  );
}
