import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/PageHeader";
import { SmartImage } from "@/components/shared/SmartImage";
import { AdmissionsCtaBand } from "@/components/shared/Callouts";
import { getPrincipal } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Principal's Message",
  description: "Welcome message from the Principal of Shri Renuka Vidya Peetha School & PU College.",
  path: "/about/principal-message",
});

export default function PrincipalMessagePage() {
  const principal = getPrincipal();
  if (!principal) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow="Leadership Message"
        title={principal.messageTitle ?? "Principal's Message"}
        description="Official message to parents, students, and visitors — awaiting institution sign-off."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Principal's Message" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-border bg-surface p-6 text-center">
              <SmartImage
                asset={principal.photo}
                fill
                sizes="(max-width: 1024px) 100vw, 320px"
                className="mx-auto aspect-square max-w-[260px] rounded-xl border border-border bg-white"
              />
              <h2 className="mt-5 text-xl font-semibold text-primary">{principal.name}</h2>
              <p className="mt-1 text-sm text-muted">{principal.role}</p>
            </div>
          </div>

          <article className="space-y-5 text-base leading-relaxed text-ink lg:col-span-8">
            {principal.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <div className="border-t border-border pt-6">
              <p className="font-serif text-lg font-semibold text-primary">{principal.name}</p>
              <p className="text-sm text-muted">{principal.role}</p>
            </div>
          </article>
        </div>
      </section>

      <AdmissionsCtaBand />
    </>
  );
}
