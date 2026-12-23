import { ArrowUpRight, Briefcase, Code2, Download, FileText, Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getSiteConfig } from "@/lib/content";
import { publicFileExists } from "@/lib/public-file";
import { cn, withBasePath } from "@/lib/utils";
import { toneStyles } from "@/lib/tones";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CopyEmailButton } from "@/components/shells/CopyEmailButton";

function socialHandle(url: string): string {
  try {
    const parsed = new URL(url);
    return decodeURIComponent(parsed.hostname.replace(/^www\./, "") + parsed.pathname).replace(/\/$/, "");
  } catch {
    return url;
  }
}

export async function ContactShell() {
  const siteConfig = getSiteConfig();
  const t = await getTranslations("contactPage");
  const tContact = await getTranslations("contact");
  const tSections = await getTranslations("sections");
  const tCv = await getTranslations("cv");

  const hasCv = publicFileExists(siteConfig.cvUrl);

  const socialLinks = [
    { key: "github", url: siteConfig.social.github, label: "GitHub", icon: Code2, tone: "lavender" as const },
    { key: "linkedin", url: siteConfig.social.linkedin, label: "LinkedIn", icon: Briefcase, tone: "sage" as const },
  ].filter((entry): entry is typeof entry & { url: string } => Boolean(entry.url));

  return (
    <div className="container-page">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={tSections("contact")}
        description={tContact("description")}
        tone="peach"
        align="center"
      />

      <div className="mx-auto grid grid-cols-1 max-w-5xl gap-6 md:grid-cols-2">
        {siteConfig.email && (
          <Reveal className="md:col-span-2">
            <div className="relative isolate overflow-hidden rounded-[3rem] bg-peach-soft p-8 md:p-12">
              <div aria-hidden className="animate-blob absolute -right-12 -top-12 -z-10 h-56 w-56 bg-rose opacity-30" />
              <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex w-full min-w-0 items-center gap-5 md:w-auto">
                  <div className="animate-blob flex h-14 w-14 shrink-0 items-center justify-center bg-surface/80 md:h-16 md:w-16">
                    <Mail className="h-7 w-7 text-ink" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
                      {tContact("email")}
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-1 block break-all font-display text-lg font-semibold text-ink hover:text-accent sm:text-2xl md:text-3xl"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <CopyEmailButton
                    email={siteConfig.email}
                    copyLabel={tContact("copy")}
                    copiedLabel={tContact("copied")}
                  />
                  <Button href={`mailto:${siteConfig.email}`} external>
                    <Mail className="h-4 w-4" />
                    {tContact("email")}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        <Reveal delay={100}>
          <Card className="h-full p-8">
            <h2 className="mb-6 font-display text-2xl font-semibold text-ink">{tContact("social")}</h2>
            {socialLinks.length > 0 ? (
              <ul className="space-y-3">
                {socialLinks.map(({ key, url, label, icon: Icon, tone }) => (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-3xl border border-line p-4 transition-all hover:-translate-y-0.5 hover:shadow-soft"
                    >
                      <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl", toneStyles[tone].soft)}>
                        <Icon className="h-5 w-5 text-ink" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-ink">{label}</span>
                        <span className="block truncate font-mono text-xs text-ink-soft">{socialHandle(url)}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-ink-soft">{tContact("noSocial")}</p>
            )}
          </Card>
        </Reveal>

        <Reveal delay={180}>
          <Card variant="tinted" tone="lavender" className="flex h-full flex-col p-8">
            <div className="animate-blob mb-6 flex h-14 w-14 items-center justify-center bg-surface/80">
              <FileText className="h-6 w-6 text-ink" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-ink">{t("cvTitle")}</h2>
            <p className="mt-2 text-ink-soft">{t("cvSubtitle")}</p>
            <div className="mt-auto pt-6">
              {hasCv ? (
                <Button href={withBasePath(siteConfig.cvUrl!)} external download>
                  <Download className="h-4 w-4" />
                  {tCv("download")}
                </Button>
              ) : (
                siteConfig.social.linkedin && (
                  <Button href={siteConfig.social.linkedin} external variant="outline">
                    LinkedIn
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                )
              )}
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
