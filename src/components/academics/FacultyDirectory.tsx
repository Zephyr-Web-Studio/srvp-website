"use client";

import { useState } from "react";
import { SmartImage } from "@/components/shared/SmartImage";
import { EmptyState } from "@/components/shared/EmptyState";
import type { AcademicLevel, FacultyMember } from "@/types/content";

interface FacultyDirectoryProps {
  faculty: FacultyMember[];
  levels: AcademicLevel[];
}

export function FacultyDirectory({ faculty, levels }: FacultyDirectoryProps) {
  const [selectedLevel, setSelectedLevel] = useState<string>("all");

  const filtered =
    selectedLevel === "all"
      ? faculty
      : faculty.filter((member) => member.levelIds.includes(selectedLevel));

  const levelLabelMap = new Map(levels.map((level) => [level.id, level.shortTitle]));

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter faculty by academic level"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedLevel === "all"}
          onClick={() => setSelectedLevel("all")}
          className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-medium transition ${
            selectedLevel === "all"
              ? "bg-primary text-white"
              : "border border-border bg-white text-ink hover:bg-surface"
          }`}
        >
          All Levels
        </button>
        {levels.map((level) => (
          <button
            key={level.id}
            type="button"
            role="tab"
            aria-selected={selectedLevel === level.id}
            onClick={() => setSelectedLevel(level.id)}
            className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-medium transition ${
              selectedLevel === level.id
                ? "bg-primary text-white"
                : "border border-border bg-white text-ink hover:bg-surface"
            }`}
          >
            {level.shortTitle}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No faculty profiles in this category"
          description="Approved educator profiles for this academic stage have not been published yet."
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member) => (
            <article
              key={member.id}
              className="overflow-hidden rounded-xl border border-border bg-white shadow-sm"
            >
              <SmartImage
                asset={member.photo}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="aspect-square w-full bg-surface"
              />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-hover">
                  {member.department}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-primary">{member.name}</h3>
                <p className="text-sm font-medium text-ink">{member.role}</p>
                {member.qualification ? (
                  <p className="mt-1 text-xs text-muted">{member.qualification}</p>
                ) : null}
                <p className="mt-3 text-sm text-muted">{member.bio}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {member.levelIds.map((levelId) => (
                    <span
                      key={levelId}
                      className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-primary"
                    >
                      {levelLabelMap.get(levelId) ?? levelId}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
