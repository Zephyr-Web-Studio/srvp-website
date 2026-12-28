export type PublicationStatus = "draft" | "published" | "archived";

export interface MediaAsset {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  isPreview?: boolean;
}

export interface InstitutionInfo {
  name: string;
  shortName: string;
  tagline: string;
  establishedNote: string;
  introduction: string;
  history: string[];
  mission: string;
  vision: string;
  values: Array<{ title: string; description: string }>;
  affiliationsNote: string;
  logo: MediaAsset;
  heroImage: MediaAsset;
  isPreview: boolean;
}

export interface CourseCombination {
  id: string;
  code: string;
  name: string;
  subjects: string[];
  eligibility: string;
  description: string;
  isPreview?: boolean;
}

export interface AcademicLevel {
  id: string;
  slug: string;
  sortOrder: number;
  enabled: boolean;
  isPreUniversity?: boolean;
  gradeRange: string;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string[];
  curriculumHighlights: string[];
  activities: string[];
  image: MediaAsset;
  combinations?: CourseCombination[];
  isPreview?: boolean;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  department?: string;
  bio: string[];
  messageTitle?: string;
  isPrincipal?: boolean;
  photo: MediaAsset;
  status: PublicationStatus;
  displayOrder: number;
  isPreview?: boolean;
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  department: string;
  levelIds: string[];
  qualification?: string;
  bio: string;
  photo: MediaAsset;
  status: PublicationStatus;
  displayOrder: number;
  isPreview?: boolean;
}

export interface FacilityItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  highlights: string[];
  image: MediaAsset;
  status: PublicationStatus;
  displayOrder: number;
  isPreview?: boolean;
}

export type GalleryCategory = "Campus" | "Academics" | "Sports" | "Cultural";

export interface GalleryAlbum {
  id: string;
  slug: string;
  title: string;
  category: GalleryCategory;
  date: string; // ISO 8601 with offset
  description: string;
  coverImage: MediaAsset;
  images: MediaAsset[];
  status: PublicationStatus;
  isPreview?: boolean;
}

export type NoticeType = "notice" | "news" | "event";

export interface AttachmentItem {
  label: string;
  url: string;
  fileType: string;
  language?: string;
}

export interface NoticeEvent {
  id: string;
  slug: string;
  type: NoticeType;
  category: string;
  title: string;
  summary: string;
  body: string[];
  featured: boolean;
  status: PublicationStatus;
  publishedAt: string; // ISO 8601 with offset
  eventDate?: string; // ISO 8601 with offset
  expiresAt?: string; // ISO 8601 with offset
  location?: string;
  coverImage?: MediaAsset;
  attachments: AttachmentItem[];
  isPreview?: boolean;
}

export type AchievementCategory = "Academic" | "Sports" | "Cultural" | "Institutional";

export interface AchievementItem {
  id: string;
  title: string;
  category: AchievementCategory;
  date: string; // ISO 8601 with offset
  summary: string;
  description: string;
  image?: MediaAsset;
  status: PublicationStatus;
  isPreview?: boolean;
}

export interface AdmissionsInfo {
  cycleLabel: string;
  bannerNote: string;
  overview: string;
  steps: Array<{ stepNumber: number; title: string; description: string }>;
  requiredDocuments: string[];
  importantDates: Array<{ label: string; value: string; note?: string }>;
  eligibilityByLevel: Array<{
    levelId: string;
    levelTitle: string;
    criteria: string;
    notes?: string;
  }>;
  prospectusUrl?: string;
  prospectusLabel?: string;
  faqs: Array<{ question: string; answer: string }>;
  isPreview?: boolean;
}

export interface ContactInfo {
  officeName: string;
  addressLines: string[];
  addressVerified: boolean;
  phone?: string;
  phoneVerified: boolean;
  email?: string;
  emailVerified: boolean;
  officeHours: string[];
  officeHoursVerified: boolean;
  mapsUrl?: string;
  mapsVerified: boolean;
  whatsappUrl?: string;
  whatsappVerified: boolean;
  socialLinks: Array<{ platform: string; url: string; verified: boolean }>;
  isPreview?: boolean;
}
