"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { Calendar, Expand, Images } from "lucide-react";
import { SmartImage } from "@/components/shared/SmartImage";
import { EmptyState } from "@/components/shared/EmptyState";
import { formatInstitutionDateShort } from "@/lib/dates";
import type { GalleryAlbum, GalleryCategory, MediaAsset } from "@/types/content";

interface GalleryGridProps {
  albums: GalleryAlbum[];
}

const CATEGORIES: Array<"All" | GalleryCategory> = [
  "All",
  "Campus",
  "Academics",
  "Sports",
  "Cultural",
];

export function GalleryGrid({ albums }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);
  const [activeSlides, setActiveSlides] = useState<Array<{ src: string; alt: string; title?: string }>>([]);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleCategories = CATEGORIES.filter(
    (category) => category === "All" || albums.some((album) => album.category === category)
  );

  const filtered =
    selectedCategory === "All"
      ? albums
      : albums.filter((album) => album.category === selectedCategory);

  const openAlbumPreview = (album: GalleryAlbum, trigger: HTMLButtonElement | null) => {
    lastTriggerRef.current = trigger;
    setActiveSlides(
      album.images.map((img) => ({
        src: img.src,
        alt: img.alt,
        title: img.caption ?? album.title,
      }))
    );
    setLightboxIndex(0);
  };

  const closeLightbox = () => {
    setLightboxIndex(-1);
    setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter gallery albums by category"
        className="flex flex-wrap gap-2"
      >
        {visibleCategories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
            className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-medium transition ${
              selectedCategory === category
                ? "bg-primary text-white"
                : "border border-border bg-white text-ink hover:bg-surface"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No albums match this category"
          description="Approved photos for this category will appear here once uploaded."
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((album) => (
            <article
              key={album.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition hover:shadow-md"
            >
              <button
                type="button"
                onClick={(e) => openAlbumPreview(album, e.currentTarget)}
                className="relative block w-full overflow-hidden text-left focus-visible:outline-accent"
                aria-label={`Open lightbox for ${album.title}`}
              >
                <SmartImage
                  asset={album.coverImage}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="aspect-[3/2] w-full"
                  imgClassName="transition duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-white">
                  <Expand className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {album.images.length} {album.images.length === 1 ? "photo" : "photos"}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-muted">
                  <span className="font-semibold uppercase tracking-[0.14em] text-accent-hover">
                    {album.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatInstitutionDateShort(album.date)}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-primary">
                  <Link
                    href={`/gallery/${album.slug}`}
                    className="transition hover:text-accent-hover"
                  >
                    {album.title}
                  </Link>
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-muted">{album.description}</p>
                <Link
                  href={`/gallery/${album.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent-hover"
                >
                  <Images className="h-4 w-4" aria-hidden="true" />
                  View album
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      <Lightbox
        open={lightboxIndex >= 0}
        close={closeLightbox}
        index={Math.max(0, lightboxIndex)}
        slides={activeSlides}
        plugins={[Captions]}
        on={{ view: ({ index }) => setLightboxIndex(index) }}
      />
    </div>
  );
}

interface AlbumPhotoGridProps {
  albumTitle: string;
  images: MediaAsset[];
}

export function AlbumPhotoGrid({ albumTitle, images }: AlbumPhotoGridProps) {
  const [index, setIndex] = useState(-1);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const slides = images.map((img) => ({
    src: img.src,
    alt: img.alt,
    title: img.caption ?? albumTitle,
  }));

  const handleClose = () => {
    const returnIdx = index;
    setIndex(-1);
    setTimeout(() => {
      if (returnIdx >= 0) {
        triggerRefs.current[returnIdx]?.focus();
      }
    }, 0);
  };

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, i) => (
          <figure
            key={`${image.src}-${i}`}
            className="overflow-hidden rounded-xl border border-border bg-white shadow-sm"
          >
            <button
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full focus-visible:outline-accent"
              aria-label={`Enlarge image: ${image.alt}`}
            >
              <SmartImage
                asset={image}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="aspect-[3/2] w-full"
                imgClassName="transition duration-300 group-hover:scale-105"
              />
              <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/90 text-white opacity-90 transition group-hover:bg-primary">
                <Expand className="h-4 w-4 text-accent" aria-hidden="true" />
              </span>
            </button>
            {image.caption ? (
              <figcaption className="px-4 py-3 text-xs text-muted">{image.caption}</figcaption>
            ) : null}
          </figure>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        close={handleClose}
        index={Math.max(0, index)}
        slides={slides}
        plugins={[Captions]}
        on={{ view: ({ index: nextIdx }) => setIndex(nextIdx) }}
      />
    </>
  );
}
