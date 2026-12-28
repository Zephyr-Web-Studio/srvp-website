import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AdmissionsCtaBand } from "@/components/shared/Callouts";
import { getAcademicLevelBySlug, getAcademicLevels } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

interface LevelPageProps {
  params: Promise<{ level: string }>;
}

export function generateStaticParams() {
  return getAcademicLevels().map((level) => ({ level: level.slug }));
}

export async function generateMetadata({ params }: LevelPageProps): Promise<Metadata> {
  const { level: slug } = await params;
  const level = getAcademicLevelBySlug(slug);
  if (!level) {
    return buildPageMetadata({
      title: "Academic Level Not Found",
      description: "Requested academic level could not be found.",
      path: `/academics/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: level.title,
    description: level.summary,
    path: `/academics/${level.slug}`,
  });
}

export default async function AcademicLevelPage({ params }: LevelPageProps) {
  const { level: slug } = await params;
  const level = getAcademicLevelBySlug(slug);
  if (!level) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow={level.gradeRange}
        title={level.title}
        description={level.summary}
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: level.shortTitle },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page space-y-14">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-muted lg:col-span-7">
              <h2 className="text-2xl font-semibold text-primary">Program Overview</h2>
              {level.overview.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6 lg:col-span-5">
              <h3 className="text-lg font-semibold text-primary">Quick Stage Summary</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-border pb-2.5">
                  <dt className="text-muted">Stage</dt>
                  <dd className="font-semibold text-primary">{level.title}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-border pb-2.5">
                  <dt className="text-muted">Range</dt>
                  <dd className="text-right font-medium text-ink">{level.gradeRange}</dd>
                </div>
                <div className="flex justify-between gap-4 pb-1">
                  <dt className="text-muted">Admissions</dt>
                  <dd className="font-medium text-primary">Unified Office</dd>
                </div>
              </dl>
              <Link
                href={`/admissions?level=${level.id}`}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-accent-hover"
              >
                Admissions for {level.shortTitle}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-primary">Curriculum Approach</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {level.curriculumHighlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-hover" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-primary">Co-Curricular Activities</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {level.activities.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent-hover" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* PUC combinations section (only shown when defined) */}
          {level.combinations && level.combinations.length > 0 ? (
            <div>
              <SectionHeading
                eyebrow="Pre-University Combinations"
                title="Stream & Subject Combinations"
                description="Placeholder combination slots only — no Science, Commerce, or Arts stream is claimed until formally confirmed by the institution."
              />
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {level.combinations.map((combo) => (
                  <article
                    key={combo.id}
                    className="rounded-xl border border-accent/40 bg-surface p-6"
                  >
                    <span className="inline-block rounded bg-primary px-2.5 py-0.5 text-xs font-semibold text-accent">
                      {combo.code}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold text-primary">{combo.name}</h3>
                    <p className="mt-2 text-sm text-muted">{combo.description}</p>
                    <h4 className="mt-4 font-sans text-xs font-semibold uppercase tracking-wider text-primary">
                      Subjects
                    </h4>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-ink">
                      {combo.subjects.map((subject, i) => (
                        <li key={i}>{subject}</li>
                      ))}
                    </ul>
                    <p className="mt-4 text-xs text-muted">
                      <strong className="text-primary">Eligibility:</strong> {combo.eligibility}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          <div>
            <Link
              href="/academics"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-primary hover:text-accent-hover"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Academics overview
            </Link>
          </div>
        </div>
      </section>

      <AdmissionsCtaBand />
    </>
  );
}
