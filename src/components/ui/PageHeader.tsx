import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/tones";
import { BlobDecor, Squiggle } from "@/components/ui/BlobDecor";
import { BrushUnderline } from "@/components/ui/BrushUnderline";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  tone = "lavender",
  align = "left",
  className,
}: PageHeaderProps) {
  const centered = align === "center";

  return (
    <header
      className={cn(
        "relative isolate mb-14 pt-10 md:mb-20 md:pt-16",
        centered && "flex flex-col items-center text-center",
        className,
      )}
    >
      <BlobDecor tone={tone} className={cn("top-0 h-56 w-56", centered ? "left-1/2 -translate-x-1/2" : "-left-16")} />
      {eyebrow && (
        <div className={cn("mb-4 flex items-center gap-3", centered && "justify-center")}>
          <Squiggle tone={tone} className="h-4 w-14" />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
            {eyebrow}
          </span>
        </div>
      )}
      <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-6xl">
        <BrushUnderline tone={tone}>{title}</BrushUnderline>
      </h1>
      {description && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{description}</p>
      )}
    </header>
  );
}
