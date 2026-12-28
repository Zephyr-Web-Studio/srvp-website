import { PageHeader } from "@/components/shared/PageHeader";
import { NewsEventsFeed } from "@/components/news/NewsEventsFeed";
import { getActiveNotices, getArchivedNotices } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "News, Events & Notices",
  description:
    "Unified announcements, notices, upcoming events, and archive for Shri Renuka Vidya Peetha School & PU College.",
  path: "/news-events",
});

export default function NewsEventsPage() {
  const activeItems = getActiveNotices();
  const archivedItems = getArchivedNotices();

  return (
    <>
      <PageHeader
        eyebrow="Announcements"
        title="News, Events & Notices"
        description="Unified feed displaying pinned active notices first, formatted in India Standard Time (Asia/Kolkata). Draft and future notices remain excluded."
        breadcrumbs={[{ label: "News & Events" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <NewsEventsFeed activeItems={activeItems} archivedItems={archivedItems} />
        </div>
      </section>
    </>
  );
}
