import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneStyles, type Tone } from "@/lib/tones";

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  variant?: "soft" | "outline";
  className?: string;
}

export function Badge({
  children,
  tone = "lavender",
  variant = "soft",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium text-ink",
        variant === "soft"
          ? toneStyles[tone].soft
          : cn("border bg-transparent", toneStyles[tone].border),
        className,
      )}
    >
      {children}
    </span>
  );
}
