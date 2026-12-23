import type { ReactNode } from "react";
import { Fraunces, JetBrains_Mono, Nunito } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  variable: "--font-nunito",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains",
  display: "swap",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      suppressHydrationWarning
      className={`${fraunces.variable} ${nunito.variable} ${jetbrains.variable} h-full`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip bg-bg pt-20 font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
