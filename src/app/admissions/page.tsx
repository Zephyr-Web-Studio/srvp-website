import Link from "next/link";
import { Calendar, CheckCircle2, FileText, Info, Mail, Phone } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getAdmissions, getContact } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Admissions",
  description:
    "Unified admissions process, eligibility guidelines, required documents, FAQs, and office contact information for School and Pre-University (1st & 2nd PUC).",
  path: "/admissions",
});

interface AdmissionsPageProps {
  searchParams: Promise<{ level?: string }>;
}

export default async function AdmissionsPage({ searchParams }: AdmissionsPageProps) {
  const { level: highlightedLevel } = await searchParams;
  const admissions = getAdmissions();
  const contact = getContact();

  return (
    <>
      <PageHeader
        eyebrow={admissions.cycleLabel}
        title="Unified Admissions Information"
        description={admissions.overview}
        breadcrumbs={[{ label: "Admissions" }]}
      />

      <section className="border-b border-border bg-surface py-5">
        <div className="container-page flex items-start gap-3 text-sm text-primary">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-hover" aria-hidden="true" />
          <p>{admissions.bannerNote}</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page space-y-16">
          {/* Admission steps */}
          <div>
            <SectionHeading
              eyebrow="How It Works"
              title="Admission Process"
              description="One coordinated process for both School classes and Pre-University (1st & 2nd PUC)."
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {admissions.steps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="rounded-xl border border-border bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary font-serif text-lg font-semibold text-accent">
                    {step.stepNumber}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-primary">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Eligibility & Required Documents */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Eligibility" title="Criteria by Academic Level" />
              <div className="mt-6 space-y-4">
                {admissions.eligibilityByLevel.map((item) => {
                  const isHighlighted = highlightedLevel === item.levelId;
                  return (
                    <div
                      key={item.levelId}
                      className={`rounded-xl border p-5 transition ${
                        isHighlighted
                          ? "border-accent bg-accent-soft/40 ring-1 ring-accent"
                          : "border-border bg-white"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg font-semibold text-primary">{item.levelTitle}</h3>
                        {isHighlighted ? (
                          <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                            Selected stage
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 text-sm text-ink">{item.criteria}</p>
                      {item.notes ? (
                        <p className="mt-1.5 text-xs text-muted">{item.notes}</p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-primary">
                  <FileText className="h-5 w-5 text-accent-hover" aria-hidden="true" />
                  <h2 className="text-xl font-semibold">Required Documents</h2>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-ink">
                  {admissions.requiredDocuments.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-hover" aria-hidden="true" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
                {admissions.prospectusUrl ? (
                  <a
                    href={admissions.prospectusUrl}
                    download
                    className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-light"
                  >
                    {admissions.prospectusLabel ?? "Download Prospectus (PDF)"}
                  </a>
                ) : (
                  <p className="mt-6 rounded-lg border border-dashed border-border bg-white px-4 py-3 text-xs text-muted">
                    Downloadable prospectus PDF will appear here once supplied and approved.
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-border bg-primary p-6 text-white sm:p-8">
                <h3 className="text-xl font-semibold text-white">Reach the Admissions Desk</h3>
                <p className="mt-2 text-sm text-white/80">
                  Contact actions appear only after official phone and email details are verified.
                </p>
                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                    {contact.phoneVerified && contact.phone ? (
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                        className="font-semibold underline underline-offset-4 hover:text-accent"
                      >
                        {contact.phone}
                      </a>
                    ) : (
                      <span className="text-white/75">Phone pending verification</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    {contact.emailVerified && contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="font-semibold underline underline-offset-4 hover:text-accent"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <span className="text-white/75">Email pending verification</span>
                    )}
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-accent-hover"
                >
                  View Contact &amp; Office Hours
                </Link>
              </div>
            </div>
          </div>

          {/* Important Dates */}
          <div>
            <SectionHeading eyebrow="Schedule" title="Key Admissions Dates" />
            <div className="mt-6 overflow-hidden rounded-xl border border-border bg-white">
              <div className="divide-y divide-border">
                {admissions.importantDates.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 shrink-0 text-accent-hover" aria-hidden="true" />
                      <span className="text-sm font-semibold text-primary">{row.label}</span>
                    </div>
                    <div className="sm:text-right">
                      <p className="text-sm font-medium text-ink">{row.value}</p>
                      {row.note ? <p className="text-xs text-muted">{row.note}</p> : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div>
            <SectionHeading eyebrow="Questions" title="Frequently Asked Questions" />
            <div className="mt-6 divide-y divide-border rounded-xl border border-border bg-white">
              {admissions.faqs.map((faq) => (
                <details key={faq.question} className="group px-6 py-5">
                  <summary className="cursor-pointer list-none font-serif text-lg font-semibold text-primary marker:hidden focus-visible:outline-accent">
                    <span className="flex items-center justify-between gap-4">
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="text-accent-hover transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
