import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneStyles, type Tone } from "@/lib/tones";

interface CardProps {
  children: ReactNode;
  tone?: Tone;
  variant?: "surface" | "tinted";
  interactive?: boolean;
  as?: "article" | "div" | "section";
  className?: string;
}

export function Card({
  children,
  tone = "lavender",
  variant = "surface",
  interactive = false,
  as: Component = "div",
  className,
}: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-blob border shadow-soft transition-all duration-300",
        variant === "surface"
          ? "border-line bg-surface"
          : cn("border-transparent", toneStyles[tone].soft),
        interactive && cn("hover:-translate-y-1.5 hover:shadow-lift", toneStyles[tone].ring),
        className,
      )}
    >
      {children}
    </Component>
  );
}
