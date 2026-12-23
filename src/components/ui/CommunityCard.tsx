import { ArrowUpRight, Send } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { CommunityChannels } from "@/types/site-config";
import { Button } from "@/components/ui/Button";
import { BlobDecor, Sparkle } from "@/components/ui/BlobDecor";
import { cn } from "@/lib/utils";

interface CommunityCardProps {
  community: CommunityChannels;
  className?: string;
}

export async function CommunityCard({ community, className }: CommunityCardProps) {
  const t = await getTranslations("community");
  if (!community.telegram && !community.whatsapp) return null;

  const previews = [
    { tone: "bg-lavender-soft", label: t("previewNewsLabel"), text: t("previewNews") },
    { tone: "bg-butter-soft", label: t("previewQuizLabel"), text: t("previewQuiz") },
  ];

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[3rem] border border-line bg-sage-soft/70 px-8 py-12 md:px-14 md:py-16",
        className,
      )}
    >
      <BlobDecor tone="sage" className="-right-12 -top-16 h-64 w-64" />
      <BlobDecor tone="lavender" className="-bottom-20 -left-10 h-56 w-56" />

      <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-surface/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-soft">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
            </span>
            {t("eyebrow", { name: community.name })}
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold text-ink md:text-4xl">{t("title")}</h2>
          <p className="mt-4 max-w-lg text-lg text-ink-soft">{t("subtitle", { name: community.name })}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {(t.raw("perks") as string[]).map((perk) => (
              <li
                key={perk}
                className="rounded-full bg-surface/80 px-3 py-1 font-mono text-xs font-medium text-ink"
              >
                {perk}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {community.whatsapp && (
              <Button href={community.whatsapp} external size="lg">
                {t("whatsapp")}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            )}
            {community.telegram && (
              <Button href={community.telegram} external variant="soft" tone="lavender" size="lg">
                <Send className="h-4 w-4" />
                {t("telegram")}
              </Button>
            )}
          </div>
        </div>

        <div aria-hidden className="relative mx-auto w-full max-w-sm">
          <Sparkle tone="butter" className="absolute -right-2 -top-6 h-7 w-7" />
          <div className="rounded-[2rem] border border-line bg-surface p-5 shadow-soft">
            <div className="flex items-center gap-3 border-b border-line pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-bg">
                BH
              </span>
              <div>
                <p className="font-semibold text-ink">{community.name}</p>
                <p className="font-mono text-[11px] text-ink-soft">{t("schedule")}</p>
              </div>
            </div>
            <ul className="mt-4 space-y-3">
              {previews.map((preview) => (
                <li key={preview.label} className={cn("rounded-2xl rounded-tl-md px-4 py-3", preview.tone)}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-soft">{preview.label}</p>
                  <p className="mt-1 text-sm text-ink">{preview.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
