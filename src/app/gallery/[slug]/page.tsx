import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { AlbumPhotoGrid } from "@/components/gallery/GalleryLightbox";
import { getGalleryAlbumBySlug, getGalleryAlbums } from "@/lib/content";
import { formatInstitutionDate } from "@/lib/dates";
import { buildPageMetadata } from "@/lib/seo";

interface AlbumPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getGalleryAlbums().map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({ params }: AlbumPageProps): Promise<Metadata> {
  const { slug } = await params;
  const album = getGalleryAlbumBySlug(slug);
  if (!album) {
    return buildPageMetadata({
      title: "Album Not Found",
      description: "Requested gallery album could not be found.",
      path: `/gallery/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: album.title,
    description: album.description,
    path: `/gallery/${album.slug}`,
  });
}

export default async function GalleryAlbumPage({ params }: AlbumPageProps) {
  const { slug } = await params;
  const album = getGalleryAlbumBySlug(slug);
  if (!album) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow={album.category}
        title={album.title}
        description={album.description}
        breadcrumbs={[
          { label: "Gallery", href: "/gallery" },
          { label: album.title },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-accent-hover" aria-hidden="true" />
              {formatInstitutionDate(album.date)}
            </span>
            <span>
              {album.images.length} {album.images.length === 1 ? "item" : "items"}
            </span>
          </div>

          <AlbumPhotoGrid albumTitle={album.title} images={album.images} />

          <div className="pt-4">
            <Link
              href="/gallery"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-primary hover:text-accent-hover"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all albums
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
