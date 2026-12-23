import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getProjectBySlug, getProjects, localize, siteUrl } from "@/lib/content";
import { ProjectDetailShell } from "@/components/shells/ProjectDetailShell";

type Params = Promise<{ locale: Locale; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = `${localize(project.title, locale)} | Kübra Demirgüç`;
  const description = localize(project.description, locale);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: [{ url: `${siteUrl}${project.image}` }],
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <ProjectDetailShell project={project} locale={locale} />;
}
