import { notFound } from "next/navigation";
import { Award, Calendar } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { AdmissionsCtaBand } from "@/components/shared/Callouts";
import { getAchievements } from "@/lib/content";
import { formatInstitutionDate } from "@/lib/dates";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Achievements",
  description: "Verified institutional and student achievements at Shri Renuka Vidya Peetha School & PU College.",
  path: "/achievements",
});

export default function AchievementsPage() {
  const achievements = getAchievements();
  if (achievements.length === 0) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow="Recognition"
        title="Achievements"
        description="Verified academic, sports, cultural, and institutional milestones."
        breadcrumbs={[{ label: "Achievements" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {achievements.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wide text-accent-hover">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatInstitutionDate(item.date)}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-primary sm:text-2xl">
                {item.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-ink">{item.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <AdmissionsCtaBand />
    </>
  );
}
