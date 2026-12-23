import { ViewTransition, type ReactNode } from "react";

/** Menüdeki sıraya göre sağa/sola kayar; yön bilgisi olmayan geçişlerde hafifçe yukarı süzülür. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "page-in" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "page-out" }}
      default="none"
    >
      <div>{children}</div>
    </ViewTransition>
  );
}
