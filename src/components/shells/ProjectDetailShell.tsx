import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Eye, Info } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getAdjacentProjects, getSiteConfig, localize } from "@/lib/content";
import { categoryMessageKey, statusMessageKey } from "@/lib/project-card";
import { categoryTone, toneStyles } from "@/lib/tones";
import { cn, withBasePath } from "@/lib/utils";
import type { Locale } from "@/i18n/routing";
import type { Project } from "@/types/project";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { BlobDecor, Sparkle } from "@/components/ui/BlobDecor";
import { BrushUnderline } from "@/components/ui/BrushUnderline";
import { CommunityCard } from "@/components/ui/CommunityCard";

interface ProjectDetailShellProps {
  project: Project;
  locale: Locale;
}

export async function ProjectDetailShell({ project, locale }: ProjectDetailShellProps) {
  const t = await getTranslations("project");
  const tCategories = await getTranslations("categories");
  const tStatus = await getTranslations("status");
  const { previous, next } = getAdjacentProjects(project.slug);

  const tone = categoryTone[project.category];
  const title = localize(project.title, locale);
  const gallery = project.gallery?.length ? project.gallery : [project.image];
  const highlights = project.highlights?.[locale] ?? [];
  const inProgress = project.status === "in-progress";
  const community = getSiteConfig().community;
  const showCommunity = community?.projectSlug === project.slug;

  const facts = [
    { label: t("year"), value: project.year },
    { label: t("status"), value: tStatus(statusMessageKey[project.status]) },
    project.role && { label: t("role"), value: localize(project.role, locale) },
    project.team && { label: t("team"), value: localize(project.team, locale) },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact));

  return (
    <article className="container-page">
      {/* Header */}
      <header className="relative isolate pb-12 pt-10 md:pt-14">
        <BlobDecor tone={tone} className="-left-16 top-6 h-60 w-60" />
        <Reveal>
          <Link
            href="/projects"
            transitionTypes={["nav-back"]}
            className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {t("back")}
          </Link>
        </Reveal>
        <Reveal delay={60} className="flex flex-wrap items-center gap-2">
          <Badge tone={tone}>{tCategories(categoryMessageKey[project.category])}</Badge>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink-soft">
            <span className={cn("h-2 w-2 rounded-full", inProgress ? "animate-pulse bg-peach" : "bg-sage")} />
            {tStatus(statusMessageKey[project.status])}
          </span>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-6xl">
            <BrushUnderline tone={tone}>{title}</BrushUnderline>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft md:text-xl">
            {localize(project.description, locale)}
          </p>
        </Reveal>
        <Reveal delay={180} className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <Button href={project.liveUrl} external>
              <Eye className="h-4 w-4" />
              {t("liveDemo")}
            </Button>
          )}
          {project.githubUrl && (
            <Button
              href={project.githubUrl}
              external
              variant={project.liveUrl ? "outline" : "primary"}
            >
              <Code2 className="h-4 w-4" />
              {t("sourceCode")}
            </Button>
          )}
        </Reveal>
      </header>

      {/* Cover */}
      <Reveal>
        <div className={cn("relative overflow-hidden rounded-[2.5rem] p-3 shadow-lift md:p-4", toneStyles[tone].soft)}>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-surface">
            <Image
              src={withBasePath(gallery[0])}
              alt={title}
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>
        </div>
      </Reveal>

      {/* Body */}
      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          {project.longDescription && (
            <Reveal>
              <p className="text-lg leading-relaxed text-ink md:text-xl md:leading-relaxed">
                {localize(project.longDescription, locale)}
              </p>
            </Reveal>
          )}

          {project.note && (
            <Reveal>
              <div className="flex gap-3 rounded-3xl bg-butter-soft p-5 text-ink">
                <Info className="mt-0.5 h-5 w-5 shrink-0" />
                <p className="text-sm leading-relaxed">{localize(project.note, locale)}</p>
              </div>
            </Reveal>
          )}

          {highlights.length > 0 && (
            <Reveal>
              <h2 className="mb-5 font-display text-2xl font-semibold text-ink">{t("highlights")}</h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li key={item} className="flex gap-3 rounded-3xl border border-line bg-surface p-5 shadow-soft">
                    <Sparkle tone={tone} className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="leading-relaxed text-ink-soft">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {project.subprojects && project.subprojects.length > 0 && (
            <Reveal>
              <h2 className="mb-5 font-display text-2xl font-semibold text-ink">{t("subprojects")}</h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.subprojects.map((sub) => (
                  <li key={sub.title}>
                    <a
                      href={sub.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
                    >
                      <span className="flex items-center justify-between font-display text-lg font-semibold text-ink">
                        {sub.title}
                        <ArrowUpRight className="h-4 w-4 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                      <span className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {localize(sub.description, locale)}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {gallery.length > 1 && (
            <Reveal>
              <h2 className="mb-5 font-display text-2xl font-semibold text-ink">{t("gallery")}</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {gallery.slice(1).map((src, index) => (
                  <a
                    key={src}
                    href={withBasePath(src)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${title} — ${index + 2}`}
                    className={cn(
                      "group relative block aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-surface shadow-soft",
                      gallery.length % 2 === 0 && index === gallery.length - 2 && "sm:col-span-2",
                    )}
                  >
                    <Image
                      src={withBasePath(src)}
                      alt={`${title} — ${index + 2}`}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  </a>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-5 lg:sticky lg:top-28">
            <Reveal>
              <Card className="p-6">
                <dl className="space-y-4">
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="font-mono text-xs uppercase tracking-[0.15em] text-ink-soft">{fact.label}</dt>
                      <dd className="mt-1 font-semibold text-ink">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </Reveal>
            <Reveal delay={80}>
              <Card variant="tinted" tone={tone} className="p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.15em] text-ink-soft">{t("technologies")}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="rounded-full bg-surface/80 px-3 py-1 font-mono text-xs font-medium text-ink">
                      {tech}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </aside>
      </div>

      {community && showCommunity && (
        <Reveal className="mt-20">
          <CommunityCard community={community} />
        </Reveal>
      )}

      {/* Prev / next */}
      <nav className="mt-20 grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-2" aria-label="Projects">
        {previous ? (
          <Link
            href={`/projects/${previous.slug}`}
            transitionTypes={["nav-back"]}
            className="group rounded-3xl border border-line bg-surface p-6 shadow-soft transition-all hover:-translate-y-1"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-soft">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              {t("previous")}
            </span>
            <span className="mt-2 block font-display text-xl font-semibold text-ink">
              {localize(previous.title, locale)}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/projects/${next.slug}`}
            transitionTypes={["nav-forward"]}
            className="group rounded-3xl border border-line bg-surface p-6 text-right shadow-soft transition-all hover:-translate-y-1"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-soft">
              {t("next")}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-2 block font-display text-xl font-semibold text-ink">
              {localize(next.title, locale)}
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
