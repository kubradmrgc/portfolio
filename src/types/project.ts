export interface LocalizedString {
  tr: string;
  en: string;
}

export interface LocalizedList {
  tr: string[];
  en: string[];
}

export type ProjectCategory =
  | "full-stack"
  | "frontend"
  | "backend"
  | "ai-data"
  | "desktop"
  | "research"
  | "security";

export type ProjectStatus = "completed" | "in-progress";

export interface SubProject {
  title: string;
  description: LocalizedString;
  githubUrl: string;
}

export interface Project {
  id: string;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  longDescription?: LocalizedString;
  technologies: string[];
  image: string;
  gallery?: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  order: number;
  category: ProjectCategory;
  year: string;
  status: ProjectStatus;
  role?: LocalizedString;
  team?: LocalizedString;
  highlights?: LocalizedList;
  note?: LocalizedString;
  subprojects?: SubProject[];
}

export interface ProjectsData {
  projects: Project[];
}
