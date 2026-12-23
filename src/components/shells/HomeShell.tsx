import Image from "next/image";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  getFeaturedProjects,
  getProjectsBySlugs,
  getSiteConfig,
  localize,
  localizeMaybe,
} from "@/lib/content";
import { toProjectCardData } from "@/lib/project-card";
import { categoryTone, toneAt, toneStyles } from "@/lib/tones";
import { cn, withBasePath } from "@/lib/utils";
import type { Locale } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { BlobDecor, Sparkle, Squiggle } from "@/components/ui/BlobDecor";
import { BrushUnderline } from "@/components/ui/BrushUnderline";
import { TechMarquee } from "@/components/ui/TechMarquee";
import { CommunityCard } from "@/components/ui/CommunityCard";
import { ProjectCard } from "@/components/projects/ProjectCard";

interface HomeShellProps {
  locale: Locale;
}

const FLOATING_TAGS = [
  { label: "FastAPI", className: "-left-4 top-10 -rotate-6", tone: "sage" },
  { label: "C# / .NET", className: "-right-2 top-1/3 rotate-6", tone: "peach" },
  { label: "Next.js", className: "bottom-8 left-2 rotate-3", tone: "rose" },
] as const;

export async function HomeShell({ locale }: HomeShellProps) {
  const siteConfig = getSiteConfig();
  const featured = getFeaturedProjects().slice(0, 3);
  const focus = getProjectsBySlugs(siteConfig.currentFocus);

  const tHero = await getTranslations("hero");
  const tHome = await getTranslations("home");
  const tSections = await getTranslations("sections");
  const tProject = await getTranslations("project");
  const tCategories = await getTranslations("categories");
  const tStatus = await getTranslations("status");

  const marqueeItems = siteConfig.skills
    .filter((group) => group.id !== "spoken")
    .flatMap((group) => group.items.map((item) => localizeMaybe(item, locale)));

  const [firstName, ...lastNames] = siteConfig.name.split(" ");
  const initials = siteConfig.name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("");

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-x-clip pb-20 pt-10 md:pb-28 md:pt-16">
        <BlobDecor tone="lavender" className="-right-24 top-0 h-80 w-80" />
        <BlobDecor tone="peach" className="-left-24 bottom-0 h-72 w-72 opacity-40" />

        <div className="container-page grid grid-cols-1 items-center gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <p className="flex items-center gap-2 font-display text-xl italic text-ink-soft">
                <Sparkle tone="butter" className="h-5 w-5" />
                {tHero("greeting")}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-3 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
                <BrushUnderline tone="peach">{firstName}</BrushUnderline>{" "}
                <span className="text-ink-soft">{lastNames.join(" ")}</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 font-mono text-sm uppercase tracking-[0.18em] text-accent">
                {localize(siteConfig.title, locale)}
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                {localize(siteConfig.bio, locale)}
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-9 flex flex-wrap gap-3">
              <Button href="/projects" size="lg">
                {tHero("ctaProjects")}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/contact" variant="soft" tone="lavender" size="lg">
                {tHero("ctaContact")}
                <Mail className="h-4 w-4" />
              </Button>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-line bg-surface/80 px-4 py-2 shadow-soft">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sage" />
                </span>
                <span className="text-sm font-semibold text-ink-soft">{tHero("available")}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="md:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-sm">
              <div className="animate-blob absolute inset-0 bg-gradient-to-br from-lavender-soft via-rose-soft to-peach-soft shadow-lift" />
              <div className="animate-blob absolute inset-5 overflow-hidden border-4 border-surface bg-surface-muted [animation-delay:-4s]">
                {siteConfig.avatar ? (
                  <Image
                    src={withBasePath(siteConfig.avatar)}
                    alt={siteConfig.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 80vw, 384px"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-lavender-soft to-sage-soft">
                    <span className="font-display text-8xl font-semibold italic text-accent/80">
                      {initials}
                    </span>
                  </div>
                )}
              </div>
              {FLOATING_TAGS.map((tag, index) => (
                <span
                  key={tag.label}
                  className={cn(
                    "animate-float-soft absolute rounded-2xl px-4 py-2 font-mono text-xs font-semibold text-ink shadow-soft",
                    toneStyles[tag.tone].soft,
                    tag.className,
                  )}
                  style={{ animationDelay: `${index * -3}s` }}
                >
                  {tag.label}
                </span>
              ))}
              <Sparkle tone="butter" className="absolute -top-2 right-10 h-8 w-8" />
              <Sparkle tone="lavender" className="absolute bottom-0 right-4 h-5 w-5" />
            </div>
          </Reveal>
        </div>
      </section>

      <TechMarquee items={marqueeItems} label={tHome("marqueeLabel")} />

      {/* Currently building */}
      {focus.length > 0 && (
        <section className="container-page">
          <Reveal>
            <div className="rounded-blob border border-line bg-surface/80 p-6 shadow-soft md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <Squiggle tone="sage" className="h-4 w-12" />
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">
                  {tHero("currentlyBuilding")}
                </h2>
              </div>
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {focus.map((project) => {
                  const tone = categoryTone[project.category];
                  return (
                    <li key={project.slug}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className={cn(
                          "group flex h-full items-start justify-between gap-3 rounded-3xl p-4 transition-all hover:-translate-y-0.5",
                          toneStyles[tone].soft,
                        )}
                      >
                        <div>
                          <p className="font-display text-lg font-semibold leading-snug text-ink">
                            {localize(project.title, locale)}
                          </p>
                          <p className="mt-1 font-mono text-xs text-ink-soft">
                            {project.technologies.slice(0, 3).join(" · ")}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </section>
      )}

      {/* Featured projects */}
      <section className="container-page py-24 md:py-32">
        <Reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold text-ink md:text-5xl">
              <BrushUnderline tone="lavender">{tSections("featuredProjects")}</BrushUnderline>
            </h2>
            <p className="mt-4 text-lg text-ink-soft">{tHome("featuredSubtitle")}</p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-semibold text-accent"
          >
            {tHero("viewAllProjects")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 100}>
              <ProjectCard
                project={toProjectCardData(project, locale, tCategories, tStatus)}
                detailsLabel={tProject("details")}
                priority={index === 0}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="container-page">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-ink md:text-5xl">
            <BrushUnderline tone="sage">{tHome("skillsTitle")}</BrushUnderline>
          </h2>
          <p className="mt-4 text-lg text-ink-soft">{tHome("skillsSubtitle")}</p>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.skills.map((group, index) => (
            <Reveal key={group.id} delay={index * 70}>
              <Card variant="tinted" tone={toneAt(index)} className="h-full p-6">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {localize(group.title, locale)}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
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

      {siteConfig.community && (
        <section className="container-page pt-24 md:pt-32">
          <Reveal>
            <CommunityCard community={siteConfig.community} />
          </Reveal>
        </section>
      )}

      {/* CTA */}
      <section className="container-page pt-24 md:pt-32">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[3rem] bg-peach-soft px-8 py-14 text-center md:px-16 md:py-20">
            <BlobDecor tone="rose" className="-left-10 -top-10 h-52 w-52" />
            <BlobDecor tone="butter" className="-bottom-12 -right-6 h-56 w-56" />
            <Sparkle tone="lavender" className="mx-auto mb-5 h-8 w-8" />
            <h2 className="font-display text-3xl font-semibold text-ink md:text-5xl">
              {tHome("ctaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">{tHome("ctaSubtitle")}</p>
            <div className="mt-8 flex justify-center">
              <Button href="/contact" size="lg">
                {tHome("ctaButton")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
