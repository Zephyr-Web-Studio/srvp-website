import { describe, expect, it } from "vitest";
import {
  formatInstitutionDate,
  isNoticeActive,
  isNoticeExpired,
  sortNotices,
} from "@/lib/dates";
import type { NoticeEvent } from "@/types/content";

function makeNotice(overrides: Partial<NoticeEvent>): NoticeEvent {
  return {
    id: "n1",
    slug: "n1",
    type: "notice",
    category: "General",
    title: "Test Notice",
    summary: "Summary",
    body: ["Body"],
    featured: false,
    status: "published",
    publishedAt: "2026-12-01T09:00:00+05:30",
    attachments: [],
    ...overrides,
  };
}

describe("dates & notice boundary logic", () => {
  const now = new Date("2026-12-27T12:00:00+05:30");

  it("formats dates in Asia/Kolkata timezone", () => {
    const formatted = formatInstitutionDate("2026-12-27T20:00:00Z");
    // 20:00 UTC is 01:30 AM on 28 Dec 2026 in IST (+05:30)
    expect(formatted).toContain("28");
    expect(formatted).toContain("2026");
  });

  it("excludes draft notices from active feed", () => {
    const item = makeNotice({ status: "draft" });
    expect(isNoticeActive(item, now)).toBe(false);
  });

  it("excludes future-dated notices from active feed", () => {
    const item = makeNotice({ publishedAt: "2027-01-01T09:00:00+05:30" });
    expect(isNoticeActive(item, now)).toBe(false);
  });

  it("excludes expired notices and flags them as expired", () => {
    const item = makeNotice({
      publishedAt: "2026-10-01T09:00:00+05:30",
      expiresAt: "2026-11-01T23:59:59+05:30",
    });
    expect(isNoticeActive(item, now)).toBe(false);
    expect(isNoticeExpired(item, now)).toBe(true);
  });

  it("includes published non-expired notices", () => {
    const item = makeNotice({
      publishedAt: "2026-12-01T09:00:00+05:30",
      expiresAt: "2027-01-31T23:59:59+05:30",
    });
    expect(isNoticeActive(item, now)).toBe(true);
    expect(isNoticeExpired(item, now)).toBe(false);
  });

  it("sorts featured notices before non-featured, then newest first", () => {
    const olderFeatured = makeNotice({
      id: "a",
      featured: true,
      publishedAt: "2026-11-01T09:00:00+05:30",
    });
    const newerRegular = makeNotice({
      id: "b",
      featured: false,
      publishedAt: "2026-12-20T09:00:00+05:30",
    });
    const olderRegular = makeNotice({
      id: "c",
      featured: false,
      publishedAt: "2026-12-10T09:00:00+05:30",
    });

    const sorted = sortNotices([olderRegular, newerRegular, olderFeatured]);
    expect(sorted.map((x) => x.id)).toEqual(["a", "b", "c"]);
  });
});
