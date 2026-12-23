import { BookOpen, Briefcase, Download, GraduationCap } from "lucide-react";
import { getTranslations } from "next-intl/server";
import {
  getEducation,
  getExperienceByType,
  getSiteConfig,
  localize,
  localizeMaybe,
} from "@/lib/content";
import { toneAt, toneStyles, type Tone } from "@/lib/tones";
import { cn, withBasePath } from "@/lib/utils";
import { publicFileExists } from "@/lib/public-file";
import type { Locale } from "@/i18n/routing";
import type { Experience, ExperienceType } from "@/types/experience";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { BrushUnderline } from "@/components/ui/BrushUnderline";

interface AboutShellProps {
  locale: Locale;
}

const TYPE_TONE: Record<ExperienceType, Tone> = {
  work: "lavender",
  internship: "sage",
  bootcamp: "peach",
  certificate: "butter",
};

function SectionTitle({
  icon: Icon,
  children,
  tone,
}: {
  icon: typeof Briefcase;
  children: string;
  tone: Tone;
}) {
  return (
    <h2 className="mb-8 flex items-center gap-3 font-display text-2xl font-semibold text-ink md:text-3xl">
      <span
        className={cn(
          "animate-blob flex h-11 w-11 items-center justify-center",
          toneStyles[tone].soft,
        )}
      >
        <Icon className="h-5 w-5" />
      </span>
      {children}
    </h2>
  );
}

function TimelineEntry({
  item,
  locale,
  typeLabel,
}: {
  item: Experience;
  locale: Locale;
  typeLabel: string;
}) {
  const tone = TYPE_TONE[item.type];
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute left-0 top-6 h-5 w-5 rounded-full border-4 border-bg",
          toneStyles[tone].solid,
        )}
      />
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge tone={tone}>{typeLabel}</Badge>
          <span className="font-mono text-xs text-ink-soft">{localize(item.period, locale)}</span>
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">
          {localize(item.role, locale)}
        </h3>
        <p className="mt-1 font-semibold text-accent">{localize(item.company, locale)}</p>
        <p className="mt-3 leading-relaxed text-ink-soft">{localize(item.description, locale)}</p>
      </Card>
    </>
  );
}

export async function AboutShell({ locale }: AboutShellProps) {
  const siteConfig = getSiteConfig();
  const education = getEducation();
  const work = getExperienceByType("work", "internship");
  const learning = getExperienceByType("bootcamp", "certificate");

  const t = await getTranslations("aboutPage");
  const tSections = await getTranslations("sections");
  const tTypes = await getTranslations("experienceTypes");
  const tCv = await getTranslations("cv");

  return (
    <div className="container-page">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={tSections("about")}
        description={localize(siteConfig.bio, locale)}
        tone="rose"
      />

      {publicFileExists(siteConfig.cvUrl) && (
        <Reveal className="-mt-6 mb-20">
          <Button href={withBasePath(siteConfig.cvUrl)} external variant="soft" tone="rose" download>
            <Download className="h-4 w-4" />
            {tCv("download")}
          </Button>
        </Reveal>
      )}

      {/* Skills */}
      <section className="mb-24">
        <Reveal>
          <h2 className="mb-8 font-display text-2xl font-semibold text-ink md:text-3xl">
            <BrushUnderline tone="sage">{tSections("skills")}</BrushUnderline>
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.skills.map((group, index) => (
            <Reveal key={group.id} delay={index * 60}>
              <Card variant="tinted" tone={toneAt(index)} className="h-full p-6">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {localize(group.title, locale)}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((raw) => localizeMaybe(raw, locale)).map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-surface/80 px-3 py-1 font-mono text-xs font-medium text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Work timeline */}
        <section className="lg:col-span-7">
          <Reveal>
            <SectionTitle icon={Briefcase} tone="lavender">
              {t("workTitle")}
            </SectionTitle>
          </Reveal>
          <ol className="relative space-y-6 before:absolute before:bottom-4 before:left-[9px] before:top-6 before:w-0.5 before:rounded-full before:bg-line">
            {work.map((item, index) => (
              <Reveal key={item.id} as="li" delay={index * 80} className="relative pl-10">
                <TimelineEntry item={item} locale={locale} typeLabel={tTypes(item.type)} />
              </Reveal>
            ))}
          </ol>
        </section>

        <div className="space-y-16 lg:col-span-5">
          {/* Education */}
          <section>
            <Reveal>
              <SectionTitle icon={GraduationCap} tone="sage">
                {t("educationTitle")}
              </SectionTitle>
            </Reveal>
            <div className="space-y-4">
              {education.map((item, index) => (
                <Reveal key={item.id} delay={index * 80}>
                  <Card variant="tinted" tone={index === 0 ? "sage" : "butter"} className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {localize(item.school, locale)}
                      </h3>
                      <span className="shrink-0 rounded-full bg-surface/80 px-3 py-1 font-mono text-xs text-ink">
                        {localize(item.period, locale)}
                      </span>
                    </div>
                    <p className="mt-1 font-semibold text-ink-soft">{localize(item.degree, locale)}</p>
                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {localize(item.description, locale)}
                      </p>
                    )}
                  </Card>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Bootcamps & certificates */}
          <section>
            <Reveal>
              <SectionTitle icon={BookOpen} tone="peach">
                {t("learningTitle")}
              </SectionTitle>
            </Reveal>
            <ul className="space-y-3">
              {learning.map((item, index) => (
                <Reveal key={item.id} as="li" delay={index * 60}>
                  <Card className="flex items-start gap-4 p-5">
                    <span
                      aria-hidden
                      className={cn("mt-1.5 h-3 w-3 shrink-0 rounded-full", toneStyles[TYPE_TONE[item.type]].solid)}
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-ink">
                        {localize(item.type === "bootcamp" ? item.role : item.company, locale)}
                      </p>
                      {item.type === "bootcamp" && (
                        <p className="text-sm text-accent">{localize(item.company, locale)}</p>
                      )}
                      <p className="mt-0.5 font-mono text-xs text-ink-soft">
                        {tTypes(item.type)} · {localize(item.period, locale)}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {localize(item.description, locale)}
                      </p>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
