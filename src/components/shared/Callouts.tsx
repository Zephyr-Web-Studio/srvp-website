import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AdmissionsCtaBand() {
  return (
    <section
      aria-labelledby="admissions-cta-heading"
      className="relative overflow-hidden bg-primary py-14 text-white sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="container-page relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Unified Admissions
          </p>
          <h2
            id="admissions-cta-heading"
            className="mt-2 text-2xl font-semibold leading-tight text-white sm:text-3xl"
          >
            Planning admission for School or Pre-University (1st &amp; 2nd PUC)?
          </h2>
          <p className="mt-3 text-base text-white/85">
            Explore eligibility guidelines, required documents, and official office contact channels — all under one admissions journey.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admissions"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-primary transition hover:bg-accent-hover"
          >
            Admissions Information
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
          >
            Contact Office
          </Link>
        </div>
      </div>
    </section>
  );
}
