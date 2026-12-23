"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, Link } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/routing";

const navItems = [
  { href: "/", key: "home" },
  { href: "/projects", key: "projects" },
  { href: "/about", key: "about" },
  { href: "/hobbies", key: "hobbies" },
  { href: "/contact", key: "contact" },
] as const;

interface HeaderProps {
  name: string;
}

function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function transitionTypesFor(activeIndex: number, targetIndex: number): string[] | undefined {
  if (activeIndex === -1 || activeIndex === targetIndex) return undefined;
  return [targetIndex > activeIndex ? "nav-forward" : "nav-back"];
}

export function Header({ name }: HeaderProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const locale = useLocale() as Locale;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [firstName, ...rest] = name.split(" ");
  const activeIndex = navItems.findIndex((item) => isActivePath(pathname, item.href));

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || mobileOpen
          ? "border-b border-line/80 bg-bg/85 backdrop-blur-lg"
          : "border-b border-transparent",
      )}
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-display text-lg font-semibold text-ink"
        >
          <span
            aria-hidden
            className="animate-blob flex h-9 w-9 items-center justify-center bg-lavender-soft font-display text-base text-accent transition-transform group-hover:rotate-12"
          >
            {firstName.charAt(0)}
          </span>
          <span>
            {firstName}
            <span className="hidden text-ink-soft sm:inline"> {rest.join(" ")}</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 rounded-full border border-line bg-surface/70 p-1 shadow-soft backdrop-blur md:flex"
          aria-label="Main"
        >
          {navItems.map((item, index) => {
            const active = index === activeIndex;
            return (
              <Link
                key={item.key}
                href={item.href}
                transitionTypes={transitionTypesFor(activeIndex, index)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  active ? "text-ink" : "text-ink-soft hover:bg-surface-muted/70 hover:text-ink",
                )}
              >
                {active && (
                  <span
                    aria-hidden
                    style={{ viewTransitionName: "nav-pill" }}
                    className="absolute inset-0 rounded-full bg-lavender-soft"
                  />
                )}
                <span className="relative">{t(item.key)}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitcher currentLocale={locale} />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-muted md:hidden"
            aria-label={t("menu")}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="container-page pb-5 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-1 rounded-blob border border-line bg-surface p-2 shadow-soft">
            {navItems.map((item, index) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  transitionTypes={transitionTypesFor(activeIndex, index)}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block rounded-full px-4 py-3 text-base font-semibold transition-colors",
                    isActivePath(pathname, item.href)
                      ? "bg-lavender-soft text-ink"
                      : "text-ink-soft hover:bg-surface-muted hover:text-ink",
                  )}
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
