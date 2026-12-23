"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  as?: "div" | "section" | "li";
  className?: string;
}

/**
 * Content stays visible until hydration; only elements that start below the
 * fold are hidden and then revealed on scroll, so a slow or missing JS bundle
 * never leaves the page blank.
 */
export function Reveal({ children, delay = 0, as: Component = "div", className }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "visible">("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState((prev) => (prev === "idle" ? "idle" : "visible"));
          observer.disconnect();
        } else {
          setState((prev) => (prev === "idle" ? "hidden" : prev));
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref as never}
      data-reveal={state}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Component>
  );
}
