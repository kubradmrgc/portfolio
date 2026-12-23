import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";
import { fileURLToPath } from "url";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// GitHub Pages iş akışı "/portfolio" verir; Vercel ve yerel geliştirmede site kökte çalışır.
const basePath = process.env.PAGES_BASE_PATH ?? "";

// Vercel Next.js'i kendi çalışma zamanıyla sunar; statik export yalnızca GitHub Pages içindir.
const isVercel = Boolean(process.env.VERCEL);

const nextConfig: NextConfig = {
  ...(isVercel
    ? {
        async redirects() {
          return [{ source: "/", destination: "/tr/", permanent: false }];
        },
      }
    : { output: "export" as const }),
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: !isVercel,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
};

export default withNextIntl(nextConfig);
