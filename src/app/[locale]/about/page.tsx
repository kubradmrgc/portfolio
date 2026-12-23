import { setRequestLocale } from "next-intl/server";
import { AboutShell } from "@/components/shells/AboutShell";
import type { Locale } from "@/i18n/routing";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <AboutShell locale={locale} />;
}
