import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { SmartImage } from "@/components/shared/SmartImage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AdmissionsCtaBand } from "@/components/shared/Callouts";
import {
  getAcademicLevels,
  getAchievements,
  getActiveNotices,
  getFacilities,
  getGalleryAlbums,
  getInstitution,
  getPrincipal,
} from "@/lib/content";
import { formatInstitutionDateShort } from "@/lib/dates";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Home",
  description:
    "Shri Renuka Vidya Peetha School & PU College — unified School and Pre-University (1st & 2nd PUC) institutional website preview.",
  path: "/",
});

const valueIcons = [BookOpen, ShieldCheck, Compass, Sparkles];

export default function HomePage() {
  const institution = getInstitution();
  const academicLevels = getAcademicLevels();
  const activeNotices = getActiveNotices();
  const pinnedNotices = activeNotices.filter((n) => n.featured).slice(0, 2);
  const latestFeed = activeNotices.slice(0, 3);
  const facilities = getFacilities().slice(0, 3);
  const principal = getPrincipal();
  const achievements = getAchievements().slice(0, 2);
  const galleryPreview = getGalleryAlbums().slice(0, 3);

  return (
    <>
      {/* 1. Hero section — static campus visual, calm academic authority */}
      <section className="relative overflow-hidden bg-primary text-white">
        <div className="absolute inset-0">
          <SmartImage
            asset={institution.heroImage}
            fill
            priority
            sizes="100vw"
            className="h-full w-full"
            imgClassName="opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary/85 to-primary/55"
          />
        </div>

        <div className="container-page relative py-20 sm:py-24 lg:py-32">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-primary-dark/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Unified School &amp; Pre-University (1st &amp; 2nd PUC)
            </p>
            <h1 className="mt-6 text-3xl font-semibold leading-[1.15] text-white sm:text-5xl lg:text-[3.4rem]">
              {institution.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {institution.tagline}. One cohesive academic pathway from foundational schooling through Pre-University (Classes 11 &amp; 12).
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/admissions"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-primary transition hover:bg-accent-hover"
              >
                Admissions Information
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/academics"
                className="inline-flex min-h-[48px] items-center rounded-md border border-white/35 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
              >
                Explore Academics
              </Link>
            </div>
            {institution.heroImage.isPreview ? (
              <p className="mt-6 text-xs text-white/70">
                Architectural preview illustration shown — awaiting approved campus photograph.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {/* 2. Important notices strip (hidden when no active featured notices exist) */}
      {pinnedNotices.length > 0 ? (
        <section aria-label="Important announcements" className="border-b border-border bg-surface">
          <div className="container-page flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-accent">
                <Bell className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                {pinnedNotices.map((notice) => (
                  <p key={notice.id} className="text-sm font-medium text-primary">
                    <span className="mr-2 rounded bg-accent-soft px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">
                      {notice.category}
                    </span>
                    <Link
                      href={`/news-events/${notice.slug}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {notice.title}
                    </Link>
                  </p>
                ))}
              </div>
            </div>
            <Link
              href="/news-events"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-accent-hover"
            >
              View all notices
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : null}

      {/* 3. Institutional introduction */}
      <section aria-labelledby="intro-heading" className="py-16 sm:py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              headingId="intro-heading"
              eyebrow="Welcome"
              title="One Institution, A Continuous Pathway to Higher Learning"
              description={institution.introduction}
            />
            <p className="mt-4 text-sm text-muted">{institution.establishedNote}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-light"
              >
                About Our Institution
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center rounded-md border border-border bg-white px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-surface"
              >
                Reach the Office
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-hover">
                Unified Structure
              </p>
              <h3 className="mt-2 text-xl font-semibold text-primary">
                School &amp; Pre-University Together
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm text-ink">
                <li className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-hover" aria-hidden="true" />
                  <span>Single official brand, domain, and campus leadership.</span>
                </li>
                <li className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-accent-hover" aria-hidden="true" />
                  <span>1st PUC and 2nd PUC correspond to Classes 11 and 12 under one academic umbrella.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="mt-0.5 h-5 w-5 shrink-0 text-accent-hover" aria-hidden="true" />
                  <span>Shared facilities, cultural calendar, gallery, notices, and admissions office.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Academic journey cards */}
      <section aria-labelledby="academics-heading" className="bg-surface py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              headingId="academics-heading"
              eyebrow="Academic Journey"
              title="From Foundational Schooling to 2nd PUC"
              description="Configured academic stages presented under one unified curriculum structure. Exact classes and PUC combinations will reflect institution-approved records."
            />
            <Link
              href="/academics"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-accent-hover"
            >
              View full overview
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {academicLevels.map((level) => (
              <article
                key={level.id}
                className={`group flex flex-col rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md ${
                  level.isPreUniversity ? "border-accent/60 ring-1 ring-accent/20" : "border-border"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-hover">
                    {level.isPreUniversity ? "Classes 11–12" : "School Stage"}
                  </span>
                  {level.isPreUniversity ? (
                    <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                      PUC
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-3 text-xl font-semibold text-primary">{level.title}</h3>
                <p className="mt-1 text-xs font-medium text-muted">{level.gradeRange}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{level.summary}</p>
                <Link
                  href={`/academics/${level.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition group-hover:text-accent-hover"
                >
                  Explore stage
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Core values (no fabricated numeric counters) */}
      <section aria-labelledby="values-heading" className="py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            headingId="values-heading"
            eyebrow="Institutional Values"
            title="Principles That Guide Everyday Learning"
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {institution.values.map((val, index) => {
              const Icon = valueIcons[index % valueIcons.length] ?? BookOpen;
              return (
                <div
                  key={val.title}
                  className="rounded-xl border border-border bg-white p-6 text-center shadow-sm"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface text-primary">
                    <Icon className="h-6 w-6 text-accent-hover" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-primary">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Facilities preview */}
      {facilities.length > 0 ? (
        <section aria-labelledby="facilities-heading" className="bg-surface py-16 sm:py-20">
          <div className="container-page">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                headingId="facilities-heading"
                eyebrow="Campus Environment"
                title="Shared Facilities & Learning Spaces"
                description="Resources planned to serve both school students and Pre-University learners on one campus. Only confirmed facilities will remain published at launch."
              />
              <Link
                href="/facilities"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-accent-hover"
              >
                All facilities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {facilities.map((facility) => (
                <article
                  key={facility.id}
                  className="overflow-hidden rounded-xl border border-border bg-white shadow-sm"
                >
                  <SmartImage
                    asset={facility.image}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="aspect-[3/2] w-full"
                  />
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-hover">
                      {facility.category}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-primary">{facility.title}</h3>
                    <p className="mt-2 text-sm text-muted">{facility.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 7. Principal's message preview */}
      {principal ? (
        <section aria-labelledby="principal-heading" className="py-16 sm:py-20">
          <div className="container-page">
            <div className="grid items-center gap-10 overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SmartImage
                  asset={principal.photo}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="mx-auto aspect-square max-w-xs rounded-xl border border-border"
                />
              </div>
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-hover">
                  Leadership Note
                </p>
                <h2
                  id="principal-heading"
                  className="mt-2 text-2xl font-semibold text-primary sm:text-3xl"
                >
                  {principal.messageTitle ?? "Principal's Message"}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">{principal.bio[0]}</p>
                <p className="mt-4 text-sm font-semibold text-primary">{principal.name}</p>
                <p className="text-xs text-muted">{principal.role}</p>
                <Link
                  href="/about/principal-message"
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md border border-primary/20 px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-surface"
                >
                  Read full message
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* 8. Latest news/events & achievements */}
      <section aria-labelledby="updates-heading" className="bg-surface py-16 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4">
              <SectionHeading
                headingId="updates-heading"
                eyebrow="Announcements"
                title="Latest News, Notices & Events"
              />
              <Link
                href="/news-events"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:text-accent-hover"
              >
                View all
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6 space-y-4">
              {latestFeed.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-border bg-white p-5 shadow-sm transition hover:border-accent/60"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="rounded bg-primary/10 px-2 py-0.5 font-semibold uppercase tracking-wide text-primary">
                      {item.type}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {formatInstitutionDateShort(item.publishedAt)}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-primary">
                    <Link
                      href={`/news-events/${item.slug}`}
                      className="transition hover:text-accent-hover"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{item.summary}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-end justify-between gap-4">
              <SectionHeading eyebrow="Highlights" title="Achievements" />
              {achievements.length > 0 ? (
                <Link
                  href="/achievements"
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:text-accent-hover"
                >
                  See all
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
            <div className="mt-6 space-y-4">
              {achievements.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-border bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-hover">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>{item.category}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-primary">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Gallery preview */}
      {galleryPreview.length > 0 ? (
        <section aria-labelledby="gallery-heading" className="py-16 sm:py-20">
          <div className="container-page">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                headingId="gallery-heading"
                eyebrow="Campus Life"
                title="Photo Gallery Preview"
                description="Albums are organized by category with lightbox viewing. Identifiable student photos will only be published with institutional consent."
              />
              <Link
                href="/gallery"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent-hover"
              >
                Explore gallery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {galleryPreview.map((album) => (
                <Link
                  key={album.id}
                  href={`/gallery/${album.slug}`}
                  className="group overflow-hidden rounded-xl border border-border bg-white shadow-sm transition hover:shadow-md"
                >
                  <SmartImage
                    asset={album.coverImage}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="aspect-[3/2] w-full"
                    imgClassName="transition duration-300 group-hover:scale-105"
                  />
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-hover">
                      {album.category}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-primary group-hover:text-accent-hover">
                      {album.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <AdmissionsCtaBand />
    </>
  );
}
