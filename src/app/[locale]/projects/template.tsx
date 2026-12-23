import type { ReactNode } from "react";
import { PageTransition } from "@/components/layout/PageTransition";

export default function ProjectsTemplate({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
