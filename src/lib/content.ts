import { institutionData } from "@/content/institution";
import { academicLevelsData } from "@/content/academics";
import { leadershipData, facultyData } from "@/content/people";
import { facilitiesData } from "@/content/facilities";
import { galleryAlbumsData } from "@/content/gallery";
import { noticesEventsData } from "@/content/newsEvents";
import { achievementsData, admissionsData, contactData } from "@/content/records";
import {
  academicLevelSchema,
  achievementSchema,
  facilitySchema,
  facultySchema,
  galleryAlbumSchema,
  leadershipSchema,
  noticeEventSchema,
  validateUniqueIds,
  validateUniqueSlugs,
} from "@/lib/schemas";
import { isNoticeActive, isNoticeExpired, sortNotices } from "@/lib/dates";
import type {
  AcademicLevel,
  AchievementItem,
  AdmissionsInfo,
  ContactInfo,
  FacilityItem,
  FacultyMember,
  GalleryAlbum,
  InstitutionInfo,
  LeadershipMember,
  NoticeEvent,
} from "@/types/content";

// Validate collections once at module load so invalid records fail fast in CI / tests / build.
function validateAllContent(): void {
  academicLevelsData.forEach((item) => academicLevelSchema.parse(item));
  validateUniqueIds(academicLevelsData, "academicLevels");
  validateUniqueSlugs(academicLevelsData, "academicLevels");

  noticesEventsData.forEach((item) => noticeEventSchema.parse(item));
  validateUniqueIds(noticesEventsData, "noticesEvents");
  validateUniqueSlugs(noticesEventsData, "noticesEvents");

  galleryAlbumsData.forEach((item) => galleryAlbumSchema.parse(item));
  validateUniqueIds(galleryAlbumsData, "galleryAlbums");
  validateUniqueSlugs(galleryAlbumsData, "galleryAlbums");

  facilitiesData.forEach((item) => facilitySchema.parse(item));
  validateUniqueIds(facilitiesData, "facilities");
  validateUniqueSlugs(facilitiesData, "facilities");

  facultyData.forEach((item) => facultySchema.parse(item));
  validateUniqueIds(facultyData, "faculty");

  leadershipData.forEach((item) => leadershipSchema.parse(item));
  validateUniqueIds(leadershipData, "leadership");

  achievementsData.forEach((item) => achievementSchema.parse(item));
  validateUniqueIds(achievementsData, "achievements");
}

validateAllContent();

export function getInstitution(): InstitutionInfo {
  return institutionData;
}

export function getAcademicLevels(): AcademicLevel[] {
  return academicLevelsData
    .filter((level) => level.enabled)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getAcademicLevelBySlug(slug: string): AcademicLevel | undefined {
  return getAcademicLevels().find((level) => level.slug === slug);
}

export function getLeadership(): LeadershipMember[] {
  return leadershipData
    .filter((member) => member.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getPrincipal(): LeadershipMember | undefined {
  return getLeadership().find((member) => member.isPrincipal);
}

export function getFaculty(): FacultyMember[] {
  return facultyData
    .filter((member) => member.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getFacilities(): FacilityItem[] {
  return facilitiesData
    .filter((item) => item.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getGalleryAlbums(): GalleryAlbum[] {
  return galleryAlbumsData
    .filter((album) => album.status === "published")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getGalleryAlbumBySlug(slug: string): GalleryAlbum | undefined {
  return getGalleryAlbums().find((album) => album.slug === slug);
}

export function getActiveNotices(now: Date = new Date()): NoticeEvent[] {
  return sortNotices(noticesEventsData.filter((item) => isNoticeActive(item, now)));
}

export function getArchivedNotices(now: Date = new Date()): NoticeEvent[] {
  return sortNotices(
    noticesEventsData.filter(
      (item) =>
        item.status === "archived" ||
        (item.status === "published" && isNoticeExpired(item, now))
    )
  );
}

export function getPublishedNoticeSlugs(): string[] {
  return noticesEventsData
    .filter((item) => item.status !== "draft")
    .map((item) => item.slug);
}

export function getNoticeBySlug(slug: string): NoticeEvent | undefined {
  return noticesEventsData.find((item) => item.slug === slug && item.status !== "draft");
}

export function getAchievements(): AchievementItem[] {
  return achievementsData
    .filter((item) => item.status === "published")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAdmissions(): AdmissionsInfo {
  return admissionsData;
}

export function getContact(): ContactInfo {
  return contactData;
}

export function getNavigationAvailability() {
  return {
    hasManagement: getLeadership().length > 0,
    hasPrincipalMessage: Boolean(getPrincipal()),
    hasFaculty: getFaculty().length > 0,
    hasAchievements: getAchievements().length > 0,
    academicLevels: getAcademicLevels(),
  };
}
