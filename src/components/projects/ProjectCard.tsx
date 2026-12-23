import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/Badge";
import { cn, withBasePath } from "@/lib/utils";
import { categoryTone, toneStyles } from "@/lib/tones";
import type { ProjectCategory, ProjectStatus } from "@/types/project";

export interface ProjectCardData {
  slug: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  status: ProjectStatus;
  statusLabel: string;
}

interface ProjectCardProps {
  project: ProjectCardData;
  detailsLabel: string;
  size?: "default" | "large";
  priority?: boolean;
}

export function ProjectCard({
  project,
  detailsLabel,
  size = "default",
  priority = false,
}: ProjectCardProps) {
  const tone = categoryTone[project.category];
  const inProgress = project.status === "in-progress";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group flex h-full flex-col rounded-blob border border-line bg-surface p-3 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        toneStyles[tone].ring,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[1.75rem]",
          toneStyles[tone].soft,
          size === "large" ? "aspect-[16/10]" : "aspect-[16/11]",
        )}
      >
        <Image
          src={withBasePath(project.image)}
          alt={project.title}
          fill
          priority={priority}
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          sizes={size === "large" ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
        />
        <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-3 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur">
          {project.categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-3 pb-3 pt-5">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-soft">
          <span>{project.year}</span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                inProgress ? "animate-pulse bg-peach" : "bg-sage",
              )}
            />
            {project.statusLabel}
          </span>
        </div>
        <h3
          className={cn(
            "font-display font-semibold leading-snug text-ink",
            size === "large" ? "text-2xl md:text-3xl" : "text-xl",
          )}
        >
          {project.title}
        </h3>
        <p className="line-clamp-3 text-[15px] leading-relaxed text-ink-soft">
          {project.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <Badge key={tech} tone={tone}>
              {tech}
            </Badge>
          ))}
        </div>
        <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent">
          {detailsLabel}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
