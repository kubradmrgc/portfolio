import { getTranslations } from "next-intl/server";
import { getProjects, getSiteConfig } from "@/lib/content";
import { Mail } from "lucide-react";
import { Squiggle } from "@/components/ui/BlobDecor";
import { LiveStatusBar } from "@/components/layout/LiveStatusBar";

interface FooterProps {
  name: string;
}

export async function Footer({ name }: FooterProps) {
  const t = await getTranslations("footer");
  const siteConfig = getSiteConfig();
  const year = new Date().getFullYear();
  const projects = getProjects();
  const inProgressCount = projects.filter((project) => project.status === "in-progress").length;

  const links = [
    { href: siteConfig.social.github, label: "GitHub" },
    { href: siteConfig.social.linkedin, label: "LinkedIn" },
  ].filter((link): link is { href: string; label: string } => Boolean(link.href));

  return (
    <footer className="mt-24 border-t border-line">
      <LiveStatusBar projectCount={projects.length} inProgressCount={inProgressCount} />
      <div className="container-page flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <Squiggle tone="rose" className="h-4 w-16" />
          <p className="text-sm text-ink-soft">
            © {year} {name}. {t("rights")}
          </p>
          <p className="text-xs text-ink-soft/80">{t("madeWith")}</p>
        </div>

        <div className="flex items-center gap-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          {siteConfig.email && (
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-peach-soft text-ink transition-transform hover:-translate-y-0.5"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
