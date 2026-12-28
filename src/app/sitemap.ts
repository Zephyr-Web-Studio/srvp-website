import type { MetadataRoute } from "next";
import {
  getAcademicLevels,
  getGalleryAlbums,
  getNavigationAvailability,
  getPublishedNoticeSlugs,
} from "@/lib/content";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const availability = getNavigationAvailability();
  const now = new Date();

  const staticPaths = [
    "",
    "/about",
    "/academics",
    "/admissions",
    "/facilities",
    "/gallery",
    "/news-events",
    "/contact",
    "/privacy-policy",
  ];

  if (availability.hasManagement) {
    staticPaths.push("/about/management");
  }
  if (availability.hasPrincipalMessage) {
    staticPaths.push("/about/principal-message");
  }
  if (availability.hasFaculty) {
    staticPaths.push("/faculty");
  }
  if (availability.hasAchievements) {
    staticPaths.push("/achievements");
  }

  const dynamicPaths = [
    ...getAcademicLevels().map((level) => `/academics/${level.slug}`),
    ...getGalleryAlbums().map((album) => `/gallery/${album.slug}`),
    ...getPublishedNoticeSlugs().map((slug) => `/news-events/${slug}`),
  ];

  return [...staticPaths, ...dynamicPaths].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/news-events" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : path === "/admissions" || path === "/academics" ? 0.9 : 0.7,
  }));
}
