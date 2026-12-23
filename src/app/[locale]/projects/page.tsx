import { setRequestLocale } from "next-intl/server";
import { ProjectsShell } from "@/components/shells/ProjectsShell";
import type { Locale } from "@/i18n/routing";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ProjectsShell locale={locale} />;
}
