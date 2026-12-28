import { Clock, ExternalLink, Info, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { getContact } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Official admissions office address, hours, phone, email, and directions for Shri Renuka Vidya Peetha School & PU College.",
  path: "/contact",
});

export default function ContactPage() {
  const contact = getContact();
  const verifiedSocials = contact.socialLinks.filter((s) => s.verified && s.url);

  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact the Institution"
        description="Official contact channels for School and Pre-University (1st & 2nd PUC) admissions and general enquiries."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-semibold text-primary">{contact.officeName}</h2>

              <dl className="mt-6 space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
                    <MapPin className="h-5 w-5 text-accent-hover" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-semibold text-primary">Campus Address</dt>
                    <dd className="mt-1 space-y-0.5 text-muted">
                      {contact.addressLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
                    <Phone className="h-5 w-5 text-accent-hover" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-semibold text-primary">Telephone</dt>
                    <dd className="mt-1">
                      {contact.phoneVerified && contact.phone ? (
                        <a
                          href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                          className="font-medium text-primary underline underline-offset-4 hover:text-accent-hover"
                        >
                          {contact.phone}
                        </a>
                      ) : (
                        <p className="text-muted">Official telephone number pending verification.</p>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
                    <Mail className="h-5 w-5 text-accent-hover" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-semibold text-primary">Official Email</dt>
                    <dd className="mt-1">
                      {contact.emailVerified && contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="font-medium text-primary underline underline-offset-4 hover:text-accent-hover"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        <p className="text-muted">Official email address pending verification.</p>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
                    <Clock className="h-5 w-5 text-accent-hover" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-semibold text-primary">Office Timings</dt>
                    <dd className="mt-1 space-y-0.5 text-muted">
                      {contact.officeHours.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>

              {verifiedSocials.length > 0 ? (
                <div className="mt-8 border-t border-border pt-6">
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">
                    Verified Channels
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {verifiedSocials.map((social) => (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-border px-4 py-2 text-sm font-medium text-primary hover:bg-surface"
                      >
                        {social.platform}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-primary">Directions &amp; Map</h2>
              <p className="mt-2 text-sm text-muted">
                No third-party map iframe is embedded without explicit approval (privacy &amp; performance default). Once the official Google Maps pin is verified, a direct directions link will appear below.
              </p>
              {contact.mapsVerified && contact.mapsUrl ? (
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-light"
                >
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-border bg-white p-6 text-center text-xs text-muted">
                  Map pin pending official verification
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-accent/40 bg-accent-soft/45 p-6">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-hover" aria-hidden="true" />
                <div className="text-sm text-primary">
                  <p className="font-semibold">Enquiry Form Not Enabled</p>
                  <p className="mt-1 text-muted">
                    Per current scope decisions, admissions enquiries are contact-only. No personal information is collected or submitted through this website.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
