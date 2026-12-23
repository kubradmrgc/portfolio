"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  currentLocale: Locale;
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("language");

  function switchLocale(locale: Locale) {
    router.replace(pathname, { locale, scroll: false });
  }

  return (
    <div
      className="flex items-center rounded-full border border-line bg-surface/70 p-0.5"
      role="group"
      aria-label={t("switch")}
    >
      {routing.locales.map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => switchLocale(locale)}
          aria-pressed={currentLocale === locale}
          className={cn(
            "rounded-full px-2.5 py-1 font-mono text-xs font-semibold uppercase transition-colors",
            currentLocale === locale
              ? "bg-peach-soft text-ink"
              : "text-ink-soft hover:text-ink",
          )}
        >
          {locale}
        </button>
      ))}
    </div>
  );
}
