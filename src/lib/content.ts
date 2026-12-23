import siteConfigData from "../../content/site-config.json";
import projectsData from "../../content/projects.json";
import hobbiesData from "../../content/hobbies.json";
import experienceData from "../../content/experience.json";
import educationData from "../../content/education.json";
import type { SiteConfig } from "@/types/site-config";
import type { Project, ProjectsData } from "@/types/project";
import type { Hobby, HobbiesData } from "@/types/hobby";
import type { Experience, ExperienceData, ExperienceType } from "@/types/experience";
import type { Education, EducationData } from "@/types/education";
import type { Locale } from "@/i18n/routing";
import type { LocalizedString } from "@/types/project";

export function getSiteConfig(): SiteConfig {
  return siteConfigData as SiteConfig;
}

export function getProjects(): Project[] {
  const data = projectsData as ProjectsData;
  return [...data.projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getProjectsBySlugs(slugs: string[]): Project[] {
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is Project => Boolean(project));
}

export function getAdjacentProjects(slug: string): {
  previous?: Project;
  next?: Project;
} {
  const projects = getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return {};
  return {
    previous: projects[index - 1],
    next: projects[index + 1],
  };
}

export function getHobbies(): Hobby[] {
  const data = hobbiesData as HobbiesData;
  return data.hobbies;
}

export function getExperience(): Experience[] {
  const data = experienceData as ExperienceData;
  return [...data.experience].sort((a, b) => a.order - b.order);
}

export function getExperienceByType(...types: ExperienceType[]): Experience[] {
  return getExperience().filter((item) => types.includes(item.type));
}

export function getEducation(): Education[] {
  const data = educationData as EducationData;
  return [...data.education].sort((a, b) => a.order - b.order);
}

export function localize(text: LocalizedString, locale: Locale): string {
  return text[locale];
}

export function localizeMaybe(text: string | LocalizedString, locale: Locale): string {
  return typeof text === "string" ? text : text[locale];
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://kubradmrgc.github.io/portfolio");
