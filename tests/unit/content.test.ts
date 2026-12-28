import { describe, expect, it } from "vitest";
import {
  getAcademicLevels,
  getActiveNotices,
  getContact,
  getFacilities,
  getGalleryAlbums,
  getNoticeBySlug,
  getPublishedNoticeSlugs,
} from "@/lib/content";

describe("content layer integrity", () => {
  it("exposes enabled academic levels including unified Pre-University (PUC)", () => {
    const levels = getAcademicLevels();
    expect(levels.length).toBeGreaterThan(0);
    expect(levels.some((l) => l.isPreUniversity)).toBe(true);
    expect(levels.every((l) => l.enabled)).toBe(true);
  });

  it("never exposes draft notices in active feed or published slugs", () => {
    const slugs = getPublishedNoticeSlugs();
    expect(slugs).not.toContain("draft-notice-hidden");
    expect(getNoticeBySlug("draft-notice-hidden")).toBeUndefined();

    const active = getActiveNotices(new Date("2026-12-27T12:00:00+05:30"));
    expect(active.every((n) => n.status === "published")).toBe(true);
    expect(active.some((n) => n.slug === "archived-notice-sample")).toBe(false);
  });

  it("exposes valid local image paths for facilities and gallery", () => {
    const facilities = getFacilities();
    const albums = getGalleryAlbums();
    expect(facilities.every((f) => f.image.src.startsWith("/images/"))).toBe(true);
    expect(albums.every((a) => a.coverImage.src.startsWith("/images/"))).toBe(true);
    expect(albums.every((a) => a.images.length > 0)).toBe(true);
  });

  it("does not expose unverified live phone/email/map values", () => {
    const contact = getContact();
    if (!contact.phoneVerified) {
      expect(contact.phone).toBeUndefined();
    }
    if (!contact.emailVerified) {
      expect(contact.email).toBeUndefined();
    }
    if (!contact.mapsVerified) {
      expect(contact.mapsUrl).toBeUndefined();
    }
  });
});
