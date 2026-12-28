import type { NoticeEvent } from "@/types/content";

export const INSTITUTION_TIMEZONE = "Asia/Kolkata";

export function formatInstitutionDate(
  isoDate: string,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  }
): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: INSTITUTION_TIMEZONE,
    ...options,
  }).format(date);
}

export function formatInstitutionDateShort(isoDate: string): string {
  return formatInstitutionDate(isoDate, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function isNoticeActive(item: NoticeEvent, now: Date = new Date()): boolean {
  if (item.status !== "published") {
    return false;
  }
  const nowMs = now.getTime();
  const publishedMs = new Date(item.publishedAt).getTime();
  if (Number.isNaN(publishedMs) || publishedMs > nowMs) {
    return false;
  }
  if (item.expiresAt) {
    const expiresMs = new Date(item.expiresAt).getTime();
    if (!Number.isNaN(expiresMs) && expiresMs <= nowMs) {
      return false;
    }
  }
  return true;
}

export function isNoticeExpired(item: NoticeEvent, now: Date = new Date()): boolean {
  if (!item.expiresAt) {
    return false;
  }
  const expiresMs = new Date(item.expiresAt).getTime();
  return !Number.isNaN(expiresMs) && expiresMs <= now.getTime();
}

export function sortNotices(items: NoticeEvent[]): NoticeEvent[] {
  return [...items].sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });
}

export function isUpcomingEvent(item: NoticeEvent, now: Date = new Date()): boolean {
  if (item.type !== "event" || !item.eventDate) {
    return false;
  }
  const eventMs = new Date(item.eventDate).getTime();
  return !Number.isNaN(eventMs) && eventMs >= now.getTime();
}
