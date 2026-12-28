import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SmartImage } from "@/components/shared/SmartImage";
import { AdmissionsCtaBand } from "@/components/shared/Callouts";
import { getFacilities } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Facilities",
  description: "Campus learning spaces and facilities at Shri Renuka Vidya Peetha School & PU College.",
  path: "/facilities",
});

export default function FacilitiesPage() {
  const facilities = getFacilities();

  return (
    <>
      <PageHeader
        eyebrow="Campus Infrastructure"
        title="Facilities & Learning Resources"
        description="Shared campus infrastructure serving both school students and Pre-University learners. Only confirmed facilities will remain published at launch."
        breadcrumbs={[{ label: "Facilities" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page space-y-10">
          {facilities.map((facility, idx) => (
            <article
              key={facility.id}
              className="grid items-center gap-8 overflow-hidden rounded-2xl border border-border bg-white shadow-sm lg:grid-cols-12"
            >
              <div className={idx % 2 === 1 ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
                <SmartImage
                  asset={facility.image}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[3/2] w-full"
                />
              </div>
              <div className="p-6 sm:p-8 lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-hover">
                  {facility.category}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-primary sm:text-3xl">
                  {facility.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {facility.description}
                </p>
                {facility.highlights.length > 0 ? (
                  <ul className="mt-5 space-y-2.5 text-sm text-ink">
                    {facility.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-hover"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <AdmissionsCtaBand />
    </>
  );
}
