import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { getSiteConfig, siteUrl } from "@/lib/content";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { LocaleHtmlAttr } from "@/components/layout/LocaleHtmlAttr";
import { CursorSparkles } from "@/components/layout/CursorSparkles";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`../../../messages/${locale}.json`)).default;

  return {
    metadataBase: new URL(siteUrl),
    title: messages.metadata.title,
    description: messages.metadata.description,
    openGraph: {
      title: messages.metadata.title,
      description: messages.metadata.description,
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_US",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const siteConfig = getSiteConfig();

  return (
    <>
      <LocaleHtmlAttr locale={locale} />
      <NextIntlClientProvider messages={messages}>
        <ThemeProvider>
          <Header name={siteConfig.name} />
          <main className="flex-1">{children}</main>
          <Footer name={siteConfig.name} />
          <CursorSparkles />
        </ThemeProvider>
      </NextIntlClientProvider>
    </>
  );
}
