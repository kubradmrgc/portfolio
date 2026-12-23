import { ArrowRight, Handshake } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getProjects } from "@/lib/content";
import { categoryMessageKey, toProjectCardData } from "@/lib/project-card";
import type { Locale } from "@/i18n/routing";
import type { ProjectCategory } from "@/types/project";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectsGridClient } from "@/components/shells/ProjectsGridClient";

interface ProjectsShellProps {
  locale: Locale;
}

export async function ProjectsShell({ locale }: ProjectsShellProps) {
  const projects = getProjects();
  const t = await getTranslations("projectsPage");
  const tSections = await getTranslations("sections");
  const tProject = await getTranslations("project");
  const tCategories = await getTranslations("categories");
  const tStatus = await getTranslations("status");

  const cards = projects.map((project) =>
    toProjectCardData(project, locale, tCategories, tStatus),
  );

  const usedCategories = Array.from(new Set(projects.map((p) => p.category)));
  const filters: { key: "all" | ProjectCategory; label: string }[] = [
    { key: "all", label: tCategories("all") },
    ...usedCategories.map((category) => ({
      key: category,
      label: tCategories(categoryMessageKey[category]),
    })),
  ];

  return (
    <div className="container-page">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={tSections("allProjects")}
        description={t("subtitle")}
        tone="lavender"
      />

      <ProjectsGridClient
        projects={cards}
        filters={filters}
        detailsLabel={tProject("details")}
        emptyLabel={t("empty")}
      />

      <Reveal className="mt-16">
        <div className="flex flex-col items-center justify-between gap-6 rounded-blob border border-line bg-surface p-8 shadow-soft md:flex-row">
          <div className="flex items-center gap-5">
            <div className="animate-blob flex h-16 w-16 shrink-0 items-center justify-center bg-sage-soft">
              <Handshake className="h-7 w-7 text-ink" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">{t("cta.title")}</h2>
              <p className="text-ink-soft">{t("cta.subtitle")}</p>
            </div>
          </div>
          <Button href="/contact">
            {t("cta.button")}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
