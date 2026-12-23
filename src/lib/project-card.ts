import type { Locale } from "@/i18n/routing";
import type { Project, ProjectCategory, ProjectStatus } from "@/types/project";
import type { ProjectCardData } from "@/components/projects/ProjectCard";
import { localize } from "@/lib/content";

export const categoryMessageKey: Record<ProjectCategory, string> = {
  "full-stack": "fullStack",
  frontend: "frontend",
  backend: "backend",
  "ai-data": "aiData",
  desktop: "desktop",
  research: "research",
  security: "security",
};

export const statusMessageKey: Record<ProjectStatus, string> = {
  completed: "completed",
  "in-progress": "inProgress",
};

type Translator = (key: string) => string;

export function toProjectCardData(
  project: Project,
  locale: Locale,
  tCategories: Translator,
  tStatus: Translator,
): ProjectCardData {
  return {
    slug: project.slug,
    title: localize(project.title, locale),
    description: localize(project.description, locale),
    image: project.image,
    technologies: project.technologies,
    category: project.category,
    categoryLabel: tCategories(categoryMessageKey[project.category]),
    year: project.year,
    status: project.status,
    statusLabel: tStatus(statusMessageKey[project.status]),
  };
}
