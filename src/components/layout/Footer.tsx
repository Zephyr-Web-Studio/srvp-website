import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { isSvgPath } from "@/lib/utils";
import type { AcademicLevel, ContactInfo, InstitutionInfo } from "@/types/content";

interface FooterProps {
  institution: InstitutionInfo;
  contact: ContactInfo;
  academicLevels: AcademicLevel[];
  availability: {
    hasManagement: boolean;
    hasPrincipalMessage: boolean;
    hasFaculty: boolean;
    hasAchievements: boolean;
  };
}

export function Footer({
  institution,
  contact,
  academicLevels,
  availability,
}: FooterProps) {
  const verifiedSocials = contact.socialLinks.filter((s) => s.verified && s.url);

  return (
    <footer className="bg-primary-dark text-white/85">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src={institution.logo.src}
                alt={institution.logo.alt}
                width={48}
                height={48}
                unoptimized={isSvgPath(institution.logo.src)}
                className="h-12 w-12 shrink-0"
              />
              <div>
                <p className="font-serif text-lg font-semibold leading-snug text-white">
                  Shri Renuka Vidya Peetha
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  School &amp; PU College
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/75">
              One unified institution offering continuous education from foundational schooling through Pre-University (1st &amp; 2nd PUC, Classes 11–12).
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Institution
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="transition hover:text-accent">
                  About Us
                </Link>
              </li>
              {availability.hasPrincipalMessage ? (
                <li>
                  <Link href="/about/principal-message" className="transition hover:text-accent">
                    Principal&apos;s Message
                  </Link>
                </li>
              ) : null}
              {availability.hasManagement ? (
                <li>
                  <Link href="/about/management" className="transition hover:text-accent">
                    Management &amp; Leadership
                  </Link>
                </li>
              ) : null}
              <li>
                <Link href="/facilities" className="transition hover:text-accent">
                  Facilities
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition hover:text-accent">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/news-events" className="transition hover:text-accent">
                  News &amp; Events
                </Link>
              </li>
              {availability.hasAchievements ? (
                <li>
                  <Link href="/achievements" className="transition hover:text-accent">
                    Achievements
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Academics &amp; Admissions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/academics" className="transition hover:text-accent">
                  All Academic Levels
                </Link>
              </li>
              {academicLevels.map((level) => (
                <li key={level.id}>
                  <Link
                    href={`/academics/${level.slug}`}
                    className="transition hover:text-accent"
                  >
                    {level.title}
                  </Link>
                </li>
              ))}
              {availability.hasFaculty ? (
                <li>
                  <Link href="/faculty" className="transition hover:text-accent">
                    Faculty Directory
                  </Link>
                </li>
              ) : null}
              <li>
                <Link href="/admissions" className="font-semibold text-white transition hover:text-accent">
                  Admissions Information
                </Link>
              </li>
            </ul>
          </div>

          {/* Office contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Admissions Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {contact.addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {contact.phoneVerified && contact.phone ? (
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="transition hover:text-accent"
                  >
                    {contact.phone}
                  </a>
                ) : (
                  <span className="text-white/65">Phone number pending verification</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {contact.emailVerified && contact.email ? (
                  <a href={`mailto:${contact.email}`} className="transition hover:text-accent">
                    {contact.email}
                  </a>
                ) : (
                  <span className="text-white/65">Email pending verification</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{contact.officeHours[0]}</span>
              </li>
            </ul>

            {verifiedSocials.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {verifiedSocials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-white/20 px-3 py-1.5 text-xs font-medium transition hover:border-accent hover:text-accent"
                  >
                    {social.platform}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {institution.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="transition hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition hover:text-accent">
              Contact
            </Link>
            <span>Developed by MLI Global</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
