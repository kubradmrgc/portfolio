import { cn } from "@/lib/utils";
import { toneStyles, type Tone } from "@/lib/tones";

interface BlobDecorProps {
  tone?: Tone;
  className?: string;
  animated?: boolean;
}

export function BlobDecor({ tone = "lavender", className, animated = true }: BlobDecorProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute -z-10 rounded-[58%_42%_55%_45%/48%_55%_45%_52%] opacity-60 blur-2xl",
        toneStyles[tone].solid,
        animated && "animate-blob",
        className,
      )}
    />
  );
}

/** Small hand-drawn squiggle used as a decorative accent. */
export function Squiggle({ tone = "lavender", className }: { tone?: Tone; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 24"
      fill="none"
      className={cn("h-6 w-28", toneStyles[tone].text, className)}
    >
      <path
        d="M2 12 C 12 2, 22 2, 32 12 S 52 22, 62 12 S 82 2, 92 12 S 112 22, 118 12"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Sparkle star, a nod to painting and handicrafts. */
export function Sparkle({ tone = "butter", className }: { tone?: Tone; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("h-6 w-6", toneStyles[tone].text, className)}>
      <path
        d="M12 1 C13 8 16 11 23 12 C16 13 13 16 12 23 C11 16 8 13 1 12 C8 11 11 8 12 1 Z"
        fill="currentColor"
      />
    </svg>
  );
}
