import { existsSync } from "node:fs";
import path from "node:path";

export function publicFileExists(urlPath: string | undefined): urlPath is string {
  if (!urlPath || !urlPath.startsWith("/")) return false;
  return existsSync(path.join(process.cwd(), "public", urlPath));
}
