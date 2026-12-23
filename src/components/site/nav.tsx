"use client";

import { useState } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import type { Content } from "@/content/types";
import { LOCALES, LOCALE_KEY, REPO } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GithubMark } from "./glyphs";

const link = cn(
  buttonVariants({ variant: "ghost" }),
  "h-10 rounded-full px-3.5 text-muted-foreground hover:text-foreground",
);

export function Nav({ content }: { content: Content }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  const t = content.nav;
  const here = LOCALES.find((l) => l.id === content.locale)!;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-300",
        scrolled && "border-white/8 bg-background/75 backdrop-blur-xl",
      )}
    >
      <nav aria-label={t.menu} className="mx-auto flex h-16 max-w-[84rem] items-center gap-1 px-4 md:px-8">
        <a href="#top" className="mr-auto flex items-center gap-2.5 rounded-full text-[17px] font-semibold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.png" alt="" width={32} height={32} />
          FinalTools
        </a>
        <a href="#features" className={cn(link, "hidden md:inline-flex")}>{t.features}</a>
        <a href="#plugins" className={cn(link, "hidden md:inline-flex")}>{t.plugins}</a>
        <a href="#faq" className={cn(link, "hidden md:inline-flex")}>{t.faq}</a>
        <DropdownMenu>
          <DropdownMenuTrigger aria-label={`${t.language}: ${here.label}`} className={link}>
            <Globe />
            <span className="hidden sm:inline">{here.label}</span>
            <ChevronDown className="size-3.5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40 rounded-xl p-1.5">
            {LOCALES.map((l) => (
              <DropdownMenuItem
                key={l.id}
                className={cn("rounded-lg px-3 py-2", l.id === here.id && "text-primary")}
                render={<a href={l.path} hrefLang={l.id} lang={l.id} />}
                onClick={() => {
                  try {
                    localStorage.setItem(LOCALE_KEY, l.id);
                  } catch {
                    // Without storage the choice lasts for this page only.
                  }
                }}
              >
                {l.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <a href={REPO} aria-label="GitHub" className={cn(link, "px-3")}>
          <GithubMark className="size-5" />
        </a>
      </nav>
    </header>
  );
}
