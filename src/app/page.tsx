import { routing } from "@/i18n/routing";
import { withBasePath } from "@/lib/utils";

const defaultHref = withBasePath(`/${routing.defaultLocale}/`);
const englishHref = withBasePath("/en/");

const redirectScript = `
  var lang = (navigator.language || "").toLowerCase();
  location.replace(lang.indexOf("tr") === 0 ? ${JSON.stringify(defaultHref)} : ${JSON.stringify(englishHref)});
`;

export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${defaultHref}`} />
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <p className="container-page py-20 text-center text-ink-soft">
        <a href={defaultHref} className="font-semibold text-accent underline">
          kubradmrgc.github.io/portfolio
        </a>
      </p>
    </>
  );
}
