import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SmartImage } from "@/components/shared/SmartImage";
import { AdmissionsCtaBand } from "@/components/shared/Callouts";
import { getAcademicLevels, getFaculty } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Academics",
  description:
    "Unified academic stages from School classes through Pre-University (1st & 2nd PUC, Classes 11–12) at Shri Renuka Vidya Peetha.",
  path: "/academics",
});

export default function AcademicsPage() {
  const levels = getAcademicLevels();
  const hasFaculty = getFaculty().length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="Unified School & Pre-University Education"
        description="Explore each configured stage along our single institutional pathway — including 1st PUC and 2nd PUC (Classes 11–12) as part of Shri Renuka Vidya Peetha."
        breadcrumbs={[{ label: "Academics" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page space-y-10">
          {levels.map((level) => (
            <article
              key={level.id}
              className={`grid items-center gap-8 overflow-hidden rounded-2xl border bg-white shadow-sm lg:grid-cols-12 ${
                level.isPreUniversity ? "border-accent/60 ring-1 ring-accent/20" : "border-border"
              }`}
            >
              <div className="lg:col-span-5">
                <SmartImage
                  asset={level.image}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="aspect-[3/2] w-full"
                />
              </div>
              <div className="p-6 sm:p-8 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-hover">
                    {level.gradeRange}
                  </span>
                  {level.isPreUniversity ? (
                    <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                      Unified PUC Wing
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-2 text-2xl font-semibold text-primary sm:text-3xl">
                  {level.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{level.summary}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/academics/${level.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-light"
                  >
                    View details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/admissions?level=${level.id}`}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-surface"
                  >
                    Admission info
                  </Link>
                </div>
              </div>
            </article>
          ))}

          {hasFaculty ? (
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-accent">
                  <Users className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-primary">Faculty Directory</h2>
                  <p className="mt-1 text-sm text-muted">
                    Meet educators organized across academic stages and departments (preview slots pending verification).
                  </p>
                </div>
              </div>
              <Link
                href="/faculty"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-light"
              >
                View faculty
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <AdmissionsCtaBand />
    </>
  );
}
