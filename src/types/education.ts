import type { LocalizedString } from "./project";

export interface Education {
  id: string;
  degree: LocalizedString;
  school: LocalizedString;
  period: LocalizedString;
  description?: LocalizedString;
  order: number;
}

export interface EducationData {
  education: Education[];
}
