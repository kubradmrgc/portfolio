import type { LocalizedString } from "./project";

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export interface SkillGroup {
  id: string;
  title: LocalizedString;
  items: (string | LocalizedString)[];
}

export interface SiteConfig {
  name: string;
  title: LocalizedString;
  bio: LocalizedString;
  email: string;
  social: SocialLinks;
  cvUrl?: string;
  avatar?: string;
  currentFocus: string[];
  skills: SkillGroup[];
}
