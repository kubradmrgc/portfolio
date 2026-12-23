import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";
import { fileURLToPath } from "url";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// GitHub Pages iş akışı "/portfolio" verir; Vercel ve yerel geliştirmede site kökte çalışır.
const basePath = process.env.PAGES_BASE_PATH ?? "";

// Statik export yalnızca GitHub Pages derlemesi içindir. Vercel kendi çalışma zamanını kullanır;
// `next dev` export modunda alt sayfaları 404 döndürdüğü için geliştirmede de kapalıdır.
const isStaticExport = !process.env.VERCEL && process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? { output: "export" as const }
    : {
        async redirects() {
          return [{ source: "/", destination: "/en/", permanent: false }];
        },
      }),
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: isStaticExport,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  experimental: {
    viewTransition: true,
  },
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
};

export default withNextIntl(nextConfig);
