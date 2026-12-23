import {
  BookOpen,
  Palette,
  PersonStanding,
  Scissors,
  Sparkles,
  Tent,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getHobbies, localize } from "@/lib/content";
import { toneAt, toneStyles } from "@/lib/tones";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/routing";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Sparkle } from "@/components/ui/BlobDecor";

interface HobbiesShellProps {
  locale: Locale;
}

const ICONS: Record<string, LucideIcon> = {
  "person-standing": PersonStanding,
  palette: Palette,
  scissors: Scissors,
  tent: Tent,
  "book-open": BookOpen,
};

const TILTS = ["md:-rotate-1", "md:rotate-1", "md:-rotate-[0.5deg]", "md:rotate-[1.5deg]", "md:-rotate-1"];

export async function HobbiesShell({ locale }: HobbiesShellProps) {
  const hobbies = getHobbies();
  const t = await getTranslations("hobbiesPage");
  const tSections = await getTranslations("sections");

  return (
    <div className="container-page">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={tSections("hobbies")}
        description={t("subtitle")}
        tone="butter"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {hobbies.map((hobby, index) => {
          const tone = toneAt(index);
          const Icon = (hobby.icon && ICONS[hobby.icon]) || Sparkles;
          const wide = index === 1;

          return (
            <Reveal key={hobby.id} delay={index * 80} className={cn(wide && "lg:col-span-2")}>
              <article
                className={cn(
                  "group relative isolate flex h-full min-h-56 flex-col overflow-hidden rounded-blob p-7 shadow-soft transition-all duration-300 hover:rotate-0 hover:shadow-lift",
                  toneStyles[tone].soft,
                  TILTS[index % TILTS.length],
                )}
              >
                <div
                  aria-hidden
                  className={cn(
                    "animate-blob absolute -right-10 -top-10 -z-10 h-40 w-40 opacity-40",
                    toneStyles[tone].solid,
                  )}
                />
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface/80 shadow-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="h-6 w-6 text-ink" aria-hidden />
                </div>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  {localize(hobby.title, locale)}
                </h2>
                <p className={cn("mt-3 leading-relaxed text-ink-soft", wide && "max-w-lg")}>
                  {localize(hobby.description, locale)}
                </p>
                <Sparkle
                  tone={toneAt(index + 2)}
                  className="absolute bottom-6 right-6 h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100"
                />
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
