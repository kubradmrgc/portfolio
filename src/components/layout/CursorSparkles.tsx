"use client";

import { useEffect, useRef } from "react";

const HEART =
  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>';

const CACTUS =
  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 4.5a2 2 0 0 1 4 0V12h1.5V8.5a1.75 1.75 0 0 1 3.5 0V12a3 3 0 0 1-3 3H14v5h-4v-3H8a3 3 0 0 1-3-3v-2.5a1.75 1.75 0 0 1 3.5 0V14H10z"/></svg>';

const GLITTER =
  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>';

const SHAPES = [
  { svg: HEART, color: "var(--rose)", size: [15, 22] },
  { svg: CACTUS, color: "var(--sage)", size: [17, 24] },
  { svg: GLITTER, color: "var(--butter)", size: [9, 13] },
  { svg: HEART, color: "var(--rose)", size: [11, 15] },
  { svg: CACTUS, color: "var(--sage)", size: [12, 16] },
  { svg: GLITTER, color: "var(--lavender)", size: [8, 11] },
] as const;

const MIN_DISTANCE = 18;
const MAX_PARTICLES = 40;

function random(min: number, max: number) {
  return min + Math.random() * (max - min);
}

/** İmleç ucundan saçılan kalp, kaktüs ve yaldızlar. Dokunmatik cihazlarda ve azaltılmış hareket tercihinde kapalı. */
export function CursorSparkles() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let lastX = -1000;
    let lastY = -1000;
    let shapeIndex = 0;

    function spawn(x: number, y: number, dirX: number, dirY: number) {
      if (!layer || layer.childElementCount >= MAX_PARTICLES) return;
      const shape = SHAPES[shapeIndex++ % SHAPES.length];
      const size = random(shape.size[0], shape.size[1]);
      const particle = document.createElement("span");
      particle.className = "cursor-sparkle";
      particle.innerHTML = shape.svg;
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.color = shape.color;
      particle.style.setProperty("--dx", `${-dirX * random(10, 26) + random(-14, 14)}px`);
      particle.style.setProperty("--dy", `${-dirY * random(6, 16) + random(-34, -14)}px`);
      particle.style.setProperty("--rot", `${random(-70, 70)}deg`);
      particle.style.animationDuration = `${random(700, 1100)}ms`;
      particle.addEventListener("animationend", () => particle.remove(), { once: true });
      layer.appendChild(particle);
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      const distance = Math.hypot(dx, dy);
      if (distance < MIN_DISTANCE) return;
      lastX = event.clientX;
      lastY = event.clientY;
      if (distance > 400) return;
      spawn(event.clientX, event.clientY, dx / distance, dy / distance);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <div ref={layerRef} aria-hidden className="pointer-events-none fixed inset-0 z-[200] overflow-hidden" />;
}
