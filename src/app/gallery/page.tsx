import { PageHeader } from "@/components/shared/PageHeader";
import { GalleryGrid } from "@/components/gallery/GalleryLightbox";
import { getGalleryAlbums } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Gallery",
  description: "Photo albums and campus life gallery for Shri Renuka Vidya Peetha School & PU College.",
  path: "/gallery",
});

export default function GalleryPage() {
  const albums = getGalleryAlbums();

  return (
    <>
      <PageHeader
        eyebrow="Campus Life"
        title="Photo Gallery"
        description="Browse albums by category and click any album or photo to open the keyboard-accessible lightbox viewer."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <GalleryGrid albums={albums} />
        </div>
      </section>
    </>
  );
}
