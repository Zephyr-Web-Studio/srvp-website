import { z } from "zod";

export const publicationStatusSchema = z.enum(["draft", "published", "archived"]);

export const isoDateWithOffsetSchema = z
  .string()
  .refine(
    (value) =>
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/.test(value) &&
      !Number.isNaN(Date.parse(value)),
    { message: "Expected ISO 8601 timestamp with explicit timezone offset" }
  );

export const mediaAssetSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  caption: z.string().optional(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  isPreview: z.boolean().optional(),
});

export const courseCombinationSchema = z.object({
  id: z.string().min(1),
  code: z.string().min(1),
  name: z.string().min(1),
  subjects: z.array(z.string().min(1)).min(1),
  eligibility: z.string().min(1),
  description: z.string().min(1),
  isPreview: z.boolean().optional(),
});

export const academicLevelSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  sortOrder: z.number().int().nonnegative(),
  enabled: z.boolean(),
  isPreUniversity: z.boolean().optional(),
  gradeRange: z.string().min(1),
  title: z.string().min(1),
  shortTitle: z.string().min(1),
  summary: z.string().min(1),
  overview: z.array(z.string().min(1)).min(1),
  curriculumHighlights: z.array(z.string().min(1)),
  activities: z.array(z.string().min(1)),
  image: mediaAssetSchema,
  combinations: z.array(courseCombinationSchema).optional(),
  isPreview: z.boolean().optional(),
});

export const noticeEventSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  type: z.enum(["notice", "news", "event"]),
  category: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  body: z.array(z.string().min(1)).min(1),
  featured: z.boolean(),
  status: publicationStatusSchema,
  publishedAt: isoDateWithOffsetSchema,
  eventDate: isoDateWithOffsetSchema.optional(),
  expiresAt: isoDateWithOffsetSchema.optional(),
  location: z.string().optional(),
  coverImage: mediaAssetSchema.optional(),
  attachments: z.array(
    z.object({
      label: z.string().min(1),
      url: z.string().min(1),
      fileType: z.string().min(1),
      language: z.string().optional(),
    })
  ),
  isPreview: z.boolean().optional(),
});

export const galleryAlbumSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  category: z.enum(["Campus", "Academics", "Sports", "Cultural"]),
  date: isoDateWithOffsetSchema,
  description: z.string().min(1),
  coverImage: mediaAssetSchema,
  images: z.array(mediaAssetSchema).min(1),
  status: publicationStatusSchema,
  isPreview: z.boolean().optional(),
});

export const facilitySchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  category: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  highlights: z.array(z.string().min(1)),
  image: mediaAssetSchema,
  status: publicationStatusSchema,
  displayOrder: z.number().int().nonnegative(),
  isPreview: z.boolean().optional(),
});

export const facultySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: z.string().min(1),
  department: z.string().min(1),
  levelIds: z.array(z.string().min(1)).min(1),
  qualification: z.string().optional(),
  bio: z.string().min(1),
  photo: mediaAssetSchema,
  status: publicationStatusSchema,
  displayOrder: z.number().int().nonnegative(),
  isPreview: z.boolean().optional(),
});

export const leadershipSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: z.string().min(1),
  department: z.string().optional(),
  bio: z.array(z.string().min(1)).min(1),
  messageTitle: z.string().optional(),
  isPrincipal: z.boolean().optional(),
  photo: mediaAssetSchema,
  status: publicationStatusSchema,
  displayOrder: z.number().int().nonnegative(),
  isPreview: z.boolean().optional(),
});

export const achievementSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: z.enum(["Academic", "Sports", "Cultural", "Institutional"]),
  date: isoDateWithOffsetSchema,
  summary: z.string().min(1),
  description: z.string().min(1),
  image: mediaAssetSchema.optional(),
  status: publicationStatusSchema,
  isPreview: z.boolean().optional(),
});

export function validateUniqueSlugs<T extends { slug: string }>(items: T[], label: string): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.slug)) {
      throw new Error(`Duplicate slug "${item.slug}" found in ${label}`);
    }
    seen.add(item.slug);
  }
}

export function validateUniqueIds<T extends { id: string }>(items: T[], label: string): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) {
      throw new Error(`Duplicate id "${item.id}" found in ${label}`);
    }
    seen.add(item.id);
  }
}
