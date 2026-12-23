import type { ProjectCategory } from "@/types/project";

export type Tone = "lavender" | "peach" | "sage" | "rose" | "butter";

export const TONES: Tone[] = ["lavender", "peach", "sage", "rose", "butter"];

/** Full class strings so Tailwind can detect them statically. */
export const toneStyles: Record<
  Tone,
  { soft: string; solid: string; text: string; border: string; ring: string }
> = {
  lavender: {
    soft: "bg-lavender-soft",
    solid: "bg-lavender",
    text: "text-lavender",
    border: "border-lavender/50",
    ring: "hover:border-lavender",
  },
  peach: {
    soft: "bg-peach-soft",
    solid: "bg-peach",
    text: "text-peach",
    border: "border-peach/50",
    ring: "hover:border-peach",
  },
  sage: {
    soft: "bg-sage-soft",
    solid: "bg-sage",
    text: "text-sage",
    border: "border-sage/50",
    ring: "hover:border-sage",
  },
  rose: {
    soft: "bg-rose-soft",
    solid: "bg-rose",
    text: "text-rose",
    border: "border-rose/50",
    ring: "hover:border-rose",
  },
  butter: {
    soft: "bg-butter-soft",
    solid: "bg-butter",
    text: "text-butter",
    border: "border-butter/50",
    ring: "hover:border-butter",
  },
};

export const categoryTone: Record<ProjectCategory, Tone> = {
  "full-stack": "lavender",
  frontend: "rose",
  backend: "peach",
  "ai-data": "sage",
  desktop: "butter",
  research: "lavender",
  security: "rose",
};

export function toneAt(index: number): Tone {
  return TONES[index % TONES.length];
}
