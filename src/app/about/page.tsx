import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Eye, Shield } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AdmissionsCtaBand } from "@/components/shared/Callouts";
import { getInstitution, getNavigationAvailability } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Overview, history, vision, mission, values, and leadership links for Shri Renuka Vidya Peetha School & PU College.",
  path: "/about",
});

export default function AboutPage() {
  const institution = getInstitution();
  const availability = getNavigationAvailability();

  return (
    <>
      <PageHeader
        eyebrow="About the Institution"
        title="Tradition, Clarity & Unified Education"
        description={institution.introduction}
        breadcrumbs={[{ label: "About" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <SectionHeading eyebrow="Our Story" title="Institutional History" />
            {institution.history.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-5 w-5 shrink-0 text-accent-hover" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-semibold text-primary">
                    Boards &amp; Statutory Disclosures
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {institution.affiliationsNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 text-primary">
                <Compass className="h-5 w-5 text-accent-hover" aria-hidden="true" />
                <h2 className="text-xl font-semibold">Our Mission</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{institution.mission}</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 text-primary">
                <Eye className="h-5 w-5 text-accent-hover" aria-hidden="true" />
                <h2 className="text-xl font-semibold">Our Vision</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{institution.vision}</p>
            </div>
            {(availability.hasManagement || availability.hasPrincipalMessage) ? (
              <div className="rounded-xl border border-primary/15 bg-primary p-6 text-white">
                <h3 className="text-lg font-semibold text-white">Leadership &amp; Governance</h3>
                <div className="mt-4 flex flex-col gap-2.5">
                  {availability.hasPrincipalMessage ? (
                    <Link
                      href="/about/principal-message"
                      className="inline-flex min-h-[44px] items-center justify-between rounded-md bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
                    >
                      Principal&apos;s Message
                      <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                    </Link>
                  ) : null}
                  {availability.hasManagement ? (
                    <Link
                      href="/about/management"
                      className="inline-flex min-h-[44px] items-center justify-between rounded-md bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
                    >
                      Management &amp; Leadership
                      <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Core Values"
            title="Foundations of Our Campus Culture"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {institution.values.map((val) => (
              <div
                key={val.title}
                className="flex gap-4 rounded-xl border border-border bg-white p-6 shadow-sm"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-hover" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-semibold text-primary">{val.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{val.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsCtaBand />
    </>
  );
}
