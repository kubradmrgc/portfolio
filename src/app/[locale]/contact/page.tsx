import { setRequestLocale } from "next-intl/server";
import { ContactShell } from "@/components/shells/ContactShell";
import type { Locale } from "@/i18n/routing";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ContactShell />;
}
