import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneStyles, type Tone } from "@/lib/tones";

interface BrushUnderlineProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

export function BrushUnderline({ children, tone = "peach", className }: BrushUnderlineProps) {
  return (
    <span className={cn("relative inline-block", className)}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 300 24"
        preserveAspectRatio="none"
        className={cn(
          "absolute -bottom-1 left-[-2%] z-0 h-[0.55em] w-[104%] opacity-70",
          toneStyles[tone].text,
        )}
      >
        <path
          d="M4 16 C 60 6, 120 20, 180 11 S 270 8, 296 14 L 294 20 C 240 16, 180 24, 120 21 S 30 22, 6 22 Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
