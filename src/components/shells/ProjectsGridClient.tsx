"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types/project";
import { ProjectCard, type ProjectCardData } from "@/components/projects/ProjectCard";

type FilterKey = "all" | ProjectCategory;

interface ProjectsGridClientProps {
  projects: ProjectCardData[];
  filters: { key: FilterKey; label: string }[];
  detailsLabel: string;
  emptyLabel: string;
}

export function ProjectsGridClient({
  projects,
  filters,
  detailsLabel,
  emptyLabel,
}: ProjectsGridClientProps) {
  const [active, setActive] = useState<FilterKey>("all");

  const filtered = useMemo(
    () => (active === "all" ? projects : projects.filter((p) => p.category === active)),
    [projects, active],
  );

  const counts = useMemo(() => {
    const map = new Map<FilterKey, number>([["all", projects.length]]);
    for (const project of projects) {
      map.set(project.category, (map.get(project.category) ?? 0) + 1);
    }
    return map;
  }, [projects]);

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="group">
        {filters.map((filter) => (
          <button
            key={filter.key}
            type="button"
            onClick={() => setActive(filter.key)}
            aria-pressed={active === filter.key}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all active:scale-95",
              active === filter.key
                ? "border-ink bg-ink text-bg"
                : "border-line bg-surface text-ink-soft hover:border-ink/30 hover:text-ink",
            )}
          >
            {filter.label}
            <span
              className={cn(
                "rounded-full px-1.5 font-mono text-[11px]",
                active === filter.key ? "bg-bg/20" : "bg-surface-muted",
              )}
            >
              {counts.get(filter.key) ?? 0}
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-ink-soft">{emptyLabel}</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <div
              key={project.slug}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProjectCard project={project} detailsLabel={detailsLabel} priority={index < 3} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
