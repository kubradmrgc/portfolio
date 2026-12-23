"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const TIME_ZONE = "Europe/Istanbul";
const IDEA_INTERVAL_SECONDS = 6;

function subscribeClock(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

const getEpochSecond = () => Math.floor(Date.now() / 1000);

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

function getScrollPercent() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 100;
}

type Mode = "morning" | "focus" | "evening" | "night" | "sleep";

function modeForHour(hour: number): Mode {
  if (hour >= 6 && hour < 11) return "morning";
  if (hour >= 11 && hour < 17) return "focus";
  if (hour >= 17 && hour < 22) return "evening";
  if (hour >= 22 || hour < 2) return "night";
  return "sleep";
}

interface LiveStatusBarProps {
  projectCount: number;
  inProgressCount: number;
}

export function LiveStatusBar({ projectCount, inProgressCount }: LiveStatusBarProps) {
  const t = useTranslations("statusBar");
  const ideas = t.raw("ideas") as string[];

  const epochSecond = useSyncExternalStore(subscribeClock, getEpochSecond, () => null);
  const scroll = useSyncExternalStore(subscribeScroll, getScrollPercent, () => 0);

  const now = epochSecond === null ? null : new Date(epochSecond * 1000);
  const time = now
    ? new Intl.DateTimeFormat("tr-TR", {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      }).format(now)
    : "--:--:--";
  const hour = now
    ? Number(new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, hour: "2-digit", hourCycle: "h23" }).format(now))
    : null;
  const ideaIndex = epochSecond === null ? 0 : Math.floor(epochSecond / IDEA_INTERVAL_SECONDS) % ideas.length;

  const items = [
    { key: "time", label: `${t("time")} · ${t("country")}`, value: time, dot: "bg-lavender" },
    {
      key: "projects",
      label: t("projects"),
      value: `${projectCount} · ${t("inProgress", { count: inProgressCount })}`,
      dot: "bg-peach",
    },
    { key: "scroll", label: t("scroll"), value: `${scroll}%`, dot: "bg-butter" },
    { key: "mode", label: t("mode"), value: hour === null ? "…" : t(`modes.${modeForHour(hour)}`), dot: "bg-rose" },
  ];

  return (
    <div className="border-b border-line bg-surface/50">
      <div
        className="container-page flex flex-wrap items-center gap-x-8 gap-y-3 py-4 font-mono text-[11px] uppercase tracking-[0.14em]"
        role="group"
        aria-label={t("label")}
      >
        {items.map((item) => (
          <p key={item.key} className="flex items-center gap-2 whitespace-nowrap">
            <span className={cn("h-1.5 w-1.5 rounded-full", item.dot)} aria-hidden />
            <span className="text-ink-soft/70">{item.label}</span>
            <span className="font-semibold tabular-nums text-ink">{item.value}</span>
          </p>
        ))}

        <p className="flex min-w-0 flex-1 basis-full items-center gap-2 sm:basis-auto">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden />
          <span className="shrink-0 text-ink-soft/70">{t("idea")}</span>
          <span key={ideaIndex} className="animate-fade-up min-w-0 font-semibold text-ink sm:truncate">
            {ideas[ideaIndex]}
          </span>
        </p>

        <p className="flex items-center gap-2 whitespace-nowrap">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
          </span>
          <span className="text-ink-soft/70">{t("status")}</span>
          <span className="font-semibold text-ink">{t("statusValue")}</span>
        </p>
      </div>
    </div>
  );
}
