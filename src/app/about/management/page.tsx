import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/PageHeader";
import { SmartImage } from "@/components/shared/SmartImage";
import { AdmissionsCtaBand } from "@/components/shared/Callouts";
import { getLeadership } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Management & Leadership",
  description: "Leadership and governance profiles for Shri Renuka Vidya Peetha School & PU College.",
  path: "/about/management",
});

export default function ManagementPage() {
  const leadership = getLeadership();
  if (leadership.length === 0) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow="Governance"
        title="Management & Leadership"
        description="Profiles of the leadership guiding both School education and Pre-University (1st & 2nd PUC) under one institution."
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Management" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page space-y-8">
          {leadership.map((member) => (
            <article
              key={member.id}
              className="grid items-start gap-8 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <SmartImage
                  asset={member.photo}
                  fill
                  sizes="(max-width: 1024px) 240px, 260px"
                  className="aspect-square w-full max-w-[240px] rounded-xl border border-border"
                />
              </div>
              <div className="lg:col-span-9">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-hover">
                  {member.role}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-primary">{member.name}</h2>
                <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
                  {member.bio.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AdmissionsCtaBand />
    </>
  );
}
