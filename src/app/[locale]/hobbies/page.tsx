import { setRequestLocale } from "next-intl/server";
import { HobbiesShell } from "@/components/shells/HobbiesShell";
import type { Locale } from "@/i18n/routing";

export default async function HobbiesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HobbiesShell locale={locale} />;
}
