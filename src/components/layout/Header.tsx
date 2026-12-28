"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { LanguageScriptSlot } from "@/components/layout/LanguageScriptSlot";
import { cn, isSvgPath } from "@/lib/utils";
import type { AcademicLevel, ContactInfo, InstitutionInfo } from "@/types/content";

interface NavAvailability {
  hasManagement: boolean;
  hasPrincipalMessage: boolean;
  hasFaculty: boolean;
  hasAchievements: boolean;
  academicLevels: AcademicLevel[];
}

interface HeaderProps {
  institution: InstitutionInfo;
  contact: ContactInfo;
  availability: NavAvailability;
}

interface DropdownItem {
  label: string;
  href: string;
  description?: string;
}

export function Header({ institution, contact, availability }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasMobileOpen = useRef(false);

  const aboutItems: DropdownItem[] = [
    { label: "About the Institution", href: "/about", description: "History, mission, vision & values" },
    ...(availability.hasManagement
      ? [{ label: "Management & Leadership", href: "/about/management", description: "Institutional governance" }]
      : []),
    ...(availability.hasPrincipalMessage
      ? [{ label: "Principal's Message", href: "/about/principal-message", description: "Welcome note from the Principal" }]
      : []),
  ];

  const academicItems: DropdownItem[] = [
    { label: "Academics Overview", href: "/academics", description: "School & Pre-University pathway" },
    ...availability.academicLevels.map((level) => ({
      label: level.title,
      href: `/academics/${level.slug}`,
      description: level.gradeRange,
    })),
    ...(availability.hasFaculty
      ? [{ label: "Faculty", href: "/faculty", description: "Educators across departments" }]
      : []),
  ];

  const campusLifeItems: DropdownItem[] = [
    { label: "Facilities", href: "/facilities", description: "Campus learning resources" },
    { label: "Gallery", href: "/gallery", description: "Photo albums & highlights" },
    ...(availability.hasAchievements
      ? [{ label: "Achievements", href: "/achievements", description: "Verified milestones" }]
      : []),
    { label: "News & Events", href: "/news-events", description: "Notices, announcements & calendar" },
  ];

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      wasMobileOpen.current = true;
    } else {
      document.body.style.overflow = "";
      if (wasMobileOpen.current) {
        menuButtonRef.current?.focus();
        wasMobileOpen.current = false;
      }
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    function handlePointerDown(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const hasVerifiedPhone = Boolean(contact.phoneVerified && contact.phone);
  const hasVerifiedEmail = Boolean(contact.emailVerified && contact.email);

  const renderDesktopDropdown = (
    id: string,
    label: string,
    active: boolean,
    items: DropdownItem[]
  ) => {
    const isOpen = openDropdown === id;
    return (
      <div
        className="relative"
        onMouseEnter={() => setOpenDropdown(id)}
        onMouseLeave={() => setOpenDropdown((current) => (current === id ? null : current))}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={`menu-${id}`}
          onClick={() => setOpenDropdown(isOpen ? null : id)}
          className={cn(
            "inline-flex min-h-[44px] items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition",
            active
              ? "text-primary underline decoration-accent decoration-2 underline-offset-8"
              : "text-ink hover:text-primary"
          )}
        >
          <span>{label}</span>
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")}
            aria-hidden="true"
          />
        </button>

        {isOpen ? (
          <div
            id={`menu-${id}`}
            role="menu"
            className="absolute left-0 top-full z-50 w-72 pt-2"
          >
            <div className="rounded-xl border border-border bg-white p-2 shadow-lg">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  onClick={() => setOpenDropdown(null)}
                  className={cn(
                    "block rounded-lg px-3.5 py-2.5 transition",
                    pathname === item.href
                      ? "bg-surface text-primary"
                      : "hover:bg-surface"
                  )}
                >
                  <div className="text-sm font-semibold text-primary">{item.label}</div>
                  {item.description ? (
                    <div className="mt-0.5 text-xs text-muted">{item.description}</div>
                  ) : null}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Top utility strip */}
      <div className="bg-primary-dark text-white">
        <div className="container-page flex min-h-[38px] flex-wrap items-center justify-between gap-2 py-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white/85">
            {hasVerifiedPhone ? (
              <a
                href={`tel:${contact.phone?.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 transition hover:text-accent"
              >
                <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{contact.phone}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-white/75">
                <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Admissions desk details pending verification</span>
              </span>
            )}
            {hasVerifiedEmail ? (
              <a
                href={`mailto:${contact.email}`}
                className="hidden items-center gap-1.5 transition hover:text-accent sm:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
            ) : null}
          </div>

          <LanguageScriptSlot variant="header" />
        </div>
      </div>

      {/* Main header bar */}
      <div className="border-b border-border bg-white">
        <div className="container-page flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3 rounded-md py-1 focus-visible:outline-accent"
          >
            <Image
              src={institution.logo.src}
              alt={institution.logo.alt}
              width={48}
              height={48}
              unoptimized={isSvgPath(institution.logo.src)}
              className="h-11 w-11 shrink-0 sm:h-12 sm:w-12"
              priority
            />
            <div className="min-w-0">
              <span className="block truncate font-serif text-base font-bold leading-tight text-primary sm:text-lg">
                Shri Renuka Vidya Peetha
              </span>
              <span className="block truncate text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-hover sm:text-xs">
                School &amp; PU College
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className={cn(
                "inline-flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium transition",
                isActive("/")
                  ? "text-primary underline decoration-accent decoration-2 underline-offset-8"
                  : "text-ink hover:text-primary"
              )}
            >
              Home
            </Link>

            {renderDesktopDropdown("about", "About", isActive("/about"), aboutItems)}

            {renderDesktopDropdown(
              "academics",
              "Academics",
              isActive("/academics") || isActive("/faculty"),
              academicItems
            )}

            <Link
              href="/admissions"
              className={cn(
                "inline-flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium transition",
                isActive("/admissions")
                  ? "text-primary underline decoration-accent decoration-2 underline-offset-8"
                  : "text-ink hover:text-primary"
              )}
            >
              Admissions
            </Link>

            {renderDesktopDropdown(
              "campus-life",
              "Campus Life",
              isActive("/facilities") ||
                isActive("/gallery") ||
                isActive("/achievements") ||
                isActive("/news-events"),
              campusLifeItems
            )}

            <Link
              href="/contact"
              className={cn(
                "inline-flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium transition",
                isActive("/contact")
                  ? "text-primary underline decoration-accent decoration-2 underline-offset-8"
                  : "text-ink hover:text-primary"
              )}
            >
              Contact
            </Link>

            <Link
              href="/admissions"
              className="ml-3 inline-flex min-h-[44px] items-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-light"
            >
              Admissions Open Info
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border text-primary transition hover:bg-surface lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-x-0 top-[118px] bottom-0 z-50 overflow-y-auto bg-white pb-10 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="container-page space-y-6 py-6">
            <LanguageScriptSlot variant="mobile" />

            <nav aria-label="Mobile links" className="space-y-5">
              <div>
                <Link
                  href="/"
                  className={cn(
                    "flex min-h-[44px] items-center rounded-md px-3 text-base font-semibold",
                    isActive("/") ? "bg-surface text-primary" : "text-ink"
                  )}
                >
                  Home
                </Link>
              </div>

              <div className="space-y-1 border-t border-border pt-4">
                <p className="px-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  About
                </p>
                {aboutItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-primary hover:bg-surface"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="space-y-1 border-t border-border pt-4">
                <p className="px-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Academics (School &amp; PUC)
                </p>
                {academicItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-primary hover:bg-surface"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="space-y-1 border-t border-border pt-4">
                <p className="px-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Campus Life
                </p>
                {campusLifeItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-primary hover:bg-surface"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-3 border-t border-border pt-5">
                <Link
                  href="/admissions"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-accent px-5 py-3 text-sm font-semibold text-primary"
                >
                  Admissions Information
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-primary/20 bg-white px-5 py-3 text-sm font-semibold text-primary"
                >
                  Contact Office
                </Link>
              </div>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
