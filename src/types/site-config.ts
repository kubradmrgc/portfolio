import type { LocalizedString } from "./project";

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export interface CommunityChannels {
  name: string;
  projectSlug?: string;
  telegram?: string;
  whatsapp?: string;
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
  community?: CommunityChannels;
  cvUrl?: string;
  avatar?: string;
  currentFocus: string[];
  skills: SkillGroup[];
}
