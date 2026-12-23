import type { Metadata } from "next";
import { latin } from "./fonts";
import "./globals.css";
import { ButtonLink } from "@/components/site/button-link";
import { BASE } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found | FinalTools" };

export default function NotFound() {
  return (
    <html lang="en" className={`dark ${latin.variable}`}>
      <body className="grid min-h-svh place-items-center px-6">
        <main className="text-center">
          <h1 className="display text-5xl md:text-7xl">Nothing matches.</h1>
          <p className="mt-5 text-lg text-muted-foreground">This page doesn&apos;t exist.</p>
          {/* A plain link: the page has its own root layout, so this is a full page load. */}
          <ButtonLink href={BASE} className="mt-8 h-12 rounded-full px-6 text-base">
            Go to FinalTools
          </ButtonLink>
        </main>
      </body>
    </html>
  );
}
