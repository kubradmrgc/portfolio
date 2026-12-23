import type { LocalizedString } from "./project";

export interface Hobby {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  image?: string;
  icon?: string;
}

export interface HobbiesData {
  hobbies: Hobby[];
}
