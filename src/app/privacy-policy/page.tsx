import { PageHeader } from "@/components/shared/PageHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Privacy notice preview for Shri Renuka Vidya Peetha School & PU College website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="Draft privacy statement for the public informational website of Shri Renuka Vidya Peetha School & PU College."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page mx-auto max-w-3xl space-y-8 text-base leading-relaxed text-ink">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-primary">1. Scope of This Website</h2>
            <p className="text-muted">
              This website provides general institutional information regarding academics, admissions procedures, facilities, gallery, and notices. It does not offer student/parent logins, online fee payments, document uploads, or online admission application submission.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-primary">2. Personal Information Collection</h2>
            <p className="text-muted">
              In the current release, no enquiry forms, user accounts, or analytics trackers are enabled. The site does not intentionally collect, store, or process personal data submitted by visitors.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-primary">3. External Links &amp; Future Integrations</h2>
            <p className="text-muted">
              If third-party services (such as a drop-in language translation script, verified map link, or approved email enquiry form) are enabled later, this policy will be updated prior to activation to explain any cookies, processing, and retention terms.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-primary">4. Student Photography &amp; Consent</h2>
            <p className="text-muted">
              Identifiable photographs of students will only be published after appropriate permission is confirmed by the institution. Requests to review or remove published content may be sent to the official admissions office once verified contact channels are published.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
