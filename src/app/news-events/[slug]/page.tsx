import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Download, MapPin, Pin } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SmartImage } from "@/components/shared/SmartImage";
import { getNoticeBySlug, getPublishedNoticeSlugs } from "@/lib/content";
import { formatInstitutionDate, isNoticeExpired } from "@/lib/dates";
import { buildPageMetadata } from "@/lib/seo";

interface NoticeDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPublishedNoticeSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: NoticeDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getNoticeBySlug(slug);
  if (!item) {
    return buildPageMetadata({
      title: "Notice Not Found",
      description: "Requested notice or event could not be found.",
      path: `/news-events/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: item.title,
    description: item.summary,
    path: `/news-events/${item.slug}`,
  });
}

export default async function NoticeDetailPage({ params }: NoticeDetailPageProps) {
  const { slug } = await params;
  const item = getNoticeBySlug(slug);
  if (!item) {
    notFound();
  }

  const expired = item.status === "archived" || isNoticeExpired(item);

  return (
    <>
      <PageHeader
        eyebrow={`${item.type.toUpperCase()} · ${item.category}`}
        title={item.title}
        description={item.summary}
        breadcrumbs={[
          { label: "News & Events", href: "/news-events" },
          { label: item.title },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page mx-auto max-w-4xl space-y-8">
          <div className="flex flex-wrap items-center gap-4 border-b border-border pb-4 text-sm text-muted">
            {item.featured && !expired ? (
              <span className="inline-flex items-center gap-1 rounded bg-accent px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
                <Pin className="h-3 w-3" aria-hidden="true" />
                Pinned Notice
              </span>
            ) : null}
            {expired ? (
              <span className="rounded bg-surface-alt px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
                Archived / Expired
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-accent-hover" aria-hidden="true" />
              Published {formatInstitutionDate(item.publishedAt)} (IST)
            </span>
            {item.eventDate ? (
              <span className="font-medium text-primary">
                Event Date: {formatInstitutionDate(item.eventDate)}
              </span>
            ) : null}
            {item.location ? (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent-hover" aria-hidden="true" />
                {item.location}
              </span>
            ) : null}
          </div>

          {item.coverImage ? (
            <div className="overflow-hidden rounded-2xl border border-border">
              <SmartImage
                asset={item.coverImage}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="aspect-[16/9] w-full"
              />
            </div>
          ) : null}

          <article className="space-y-4 text-base leading-relaxed text-ink">
            {item.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </article>

          {item.attachments.length > 0 ? (
            <div className="rounded-xl border border-border bg-surface p-6">
              <h2 className="text-lg font-semibold text-primary">Attachments</h2>
              <ul className="mt-3 space-y-2">
                {item.attachments.map((file) => (
                  <li key={file.url}>
                    <a
                      href={file.url}
                      download
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4 hover:text-accent-hover"
                    >
                      <Download className="h-4 w-4 text-accent-hover" aria-hidden="true" />
                      <span>
                        {file.label} ({file.fileType}
                        {file.language ? ` · ${file.language}` : ""})
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="border-t border-border pt-6">
            <Link
              href="/news-events"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-primary hover:text-accent-hover"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to News, Events &amp; Notices
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
