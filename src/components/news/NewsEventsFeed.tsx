"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Pin } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { formatInstitutionDateShort } from "@/lib/dates";
import type { NoticeEvent, NoticeType } from "@/types/content";

interface NewsEventsFeedProps {
  activeItems: NoticeEvent[];
  archivedItems: NoticeEvent[];
}

const TYPE_FILTERS: Array<"all" | NoticeType> = ["all", "notice", "news", "event"];

export function NewsEventsFeed({ activeItems, archivedItems }: NewsEventsFeedProps) {
  const [view, setView] = useState<"active" | "archive">("active");
  const [typeFilter, setTypeFilter] = useState<"all" | NoticeType>("all");

  const sourceList = view === "active" ? activeItems : archivedItems;
  const filtered =
    typeFilter === "all"
      ? sourceList
      : sourceList.filter((item) => item.type === typeFilter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter active or archived entries" className="flex gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={view === "active"}
            onClick={() => setView("active")}
            className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-semibold transition ${
              view === "active"
                ? "bg-primary text-white"
                : "border border-border bg-white text-ink hover:bg-surface"
            }`}
          >
            Active ({activeItems.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "archive"}
            onClick={() => setView("archive")}
            className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-semibold transition ${
              view === "archive"
                ? "bg-primary text-white"
                : "border border-border bg-white text-ink hover:bg-surface"
            }`}
          >
            Archive ({archivedItems.length})
          </button>
        </div>

        <div className="flex flex-wrap gap-2" aria-label="Filter by category type">
          {TYPE_FILTERS.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTypeFilter(type)}
              className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                typeFilter === type
                  ? "bg-accent text-primary"
                  : "bg-surface text-primary hover:bg-surface-alt"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={`No ${view === "archive" ? "archived" : "active"} items found`}
          description="Try switching between Active and Archive or choosing another category filter."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className={`rounded-xl border bg-white p-6 shadow-sm transition hover:border-accent/60 ${
                item.featured && view === "active"
                  ? "border-accent/60 ring-1 ring-accent/20"
                  : "border-border"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted">
                {item.featured && view === "active" ? (
                  <span className="inline-flex items-center gap-1 rounded bg-accent px-2 py-0.5 font-semibold uppercase tracking-wide text-primary">
                    <Pin className="h-3 w-3" aria-hidden="true" />
                    Pinned
                  </span>
                ) : null}
                <span className="rounded bg-primary/10 px-2 py-0.5 font-semibold uppercase tracking-wide text-primary">
                  {item.type}
                </span>
                <span className="font-medium text-accent-hover">{item.category}</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Published {formatInstitutionDateShort(item.publishedAt)}
                </span>
                {item.eventDate ? (
                  <span className="font-medium text-primary">
                    Event: {formatInstitutionDateShort(item.eventDate)}
                  </span>
                ) : null}
              </div>

              <h2 className="mt-3 text-xl font-semibold text-primary sm:text-2xl">
                <Link
                  href={`/news-events/${item.slug}`}
                  className="transition hover:text-accent-hover"
                >
                  {item.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
              {item.location ? (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent-hover" aria-hidden="true" />
                  {item.location}
                </p>
              ) : null}
              <div className="mt-4">
                <Link
                  href={`/news-events/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent-hover"
                >
                  Read details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
