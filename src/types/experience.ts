import type { LocalizedString } from "./project";

export type ExperienceType = "work" | "internship" | "bootcamp" | "certificate";

export interface Experience {
  id: string;
  type: ExperienceType;
  role: LocalizedString;
  company: LocalizedString;
  period: LocalizedString;
  description: LocalizedString;
  order: number;
}

export interface ExperienceData {
  experience: Experience[];
}
