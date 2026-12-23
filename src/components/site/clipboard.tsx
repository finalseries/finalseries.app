"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { Clip, Content } from "@/content/types";
import { cn } from "@/lib/utils";
import { Keycap } from "./keycap";
import { Headline, Reveal, SPRING } from "./motion";
import { Wallpaper } from "./wallpaper";

const FILTERS = ["all", "text", "image", "file"] as const;

export function Clipboard({ content }: { content: Content }) {
  const t = content.clipboard;
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.45 });
  return (
    <section className="mx-auto max-w-[84rem] px-4 py-24 md:px-8 md:py-36">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
        <Headline lines={t.title} className="text-[clamp(2.6rem,7.4vw,6.2rem)]" />
        <Reveal>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl md:leading-relaxed">{t.lead}</p>
          <ul className="mt-5 space-y-2.5">
            {t.points.map((point) => (
              <li key={point} className="flex gap-3">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <Reveal className="mt-14 md:mt-20">
        <div ref={ref} className="relative overflow-hidden rounded-[2rem] px-3 pt-10 pb-32 sm:px-10 md:px-16 md:pt-16 md:pb-40">
          <Wallpaper />
          <History t={t} live={seen} />
          <div className="absolute inset-x-0 bottom-8 flex justify-center gap-2.5 md:bottom-12 md:gap-4">
            {["Alt", "Shift", "V"].map((key) => (
              <Keycap key={key} label={key} className="md:h-18 md:text-xl" />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function History({ t, live }: { t: Content["clipboard"]; live: boolean }) {
  // The oldest three are there from the start; the others are copied one by one once the window is in view.
  const [shown, setShown] = useState(3);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string>();

  useEffect(() => {
    if (!live || shown >= t.clips.length) return;
    const id = setTimeout(() => setShown((n) => n + 1), 850);
    return () => clearTimeout(id);
  }, [live, shown, t.clips.length]);

  const q = query.trim().toLowerCase();
  const clips = t.clips
    .slice(t.clips.length - shown)
    .filter((c) => (filter === "all" || c.kind === filter) && (!q || `${c.title}\n${c.body}`.toLowerCase().includes(q)));
  const current = clips.find((c) => c.id === picked) ?? clips[0];

  return (
    <div className="glass relative mx-auto max-w-[58rem] overflow-hidden rounded-xl">
      <div className="flex flex-col gap-2 border-b border-white/10 px-4 py-3 sm:flex-row sm:items-center sm:px-5">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={t.search}
          placeholder={t.search}
          spellCheck={false}
          className="h-10 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-white/65 sm:text-xl"
        />
        <div className="flex" role="group">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
              className={cn(
                "relative h-9 rounded-full px-3.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary",
                f === filter ? "text-[#04121a]" : "text-white/80 hover:text-white",
              )}
            >
              {f === filter && (
                <motion.span layoutId="clip-filter" className="pill absolute inset-0 rounded-full" transition={SPRING} />
              )}
              <span className="relative">{t.filters[f]}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-[1.15fr_1fr]">
        <ul className="h-[21.75rem] overflow-hidden p-2">
          <AnimatePresence initial={false} mode="popLayout">
            {clips.map((clip) => {
              const on = clip.id === current?.id;
              return (
                <motion.li
                  key={clip.id}
                  layout
                  initial={{ opacity: 0, y: -40, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12 } }}
                  transition={SPRING}
                >
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPicked(clip.id)}
                    className={cn(
                      "relative flex h-14 w-full items-center gap-3 rounded-[9px] px-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      on ? "text-[#04121a]" : "hover:bg-white/5",
                    )}
                  >
                    {on && (
                      <motion.span layoutId="clip-pill" className="pill absolute inset-0 rounded-[9px]" transition={SPRING} />
                    )}
                    <span className={cn("relative w-12 shrink-0 text-xs", on ? "text-[#04121a]/80" : "text-white/70")}>
                      {t.filters[clip.kind]}
                    </span>
                    <span className="relative min-w-0 leading-snug">
                      <span className="block truncate text-[15px]">{clip.title}</span>
                      <span className={cn("block truncate text-xs", on ? "text-[#04121a]/80" : "text-white/65")}>
                        {clip.from} · {clip.when}
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
          {!clips.length && <li className="p-6 text-center text-white/70">{t.empty}</li>}
        </ul>
        <div className="hidden p-2 pl-0 md:block">
          <div className="raised h-full overflow-hidden rounded-xl p-5">{current && <Preview clip={current} />}</div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 px-5 py-3 text-xs text-white/70">
        <span className="tabular-nums">
          {clips.length} {t.count}
        </span>
        <span className="hidden gap-5 sm:flex">
          {t.keys.map(([key, action]) => (
            <span key={key}>
              <span className="text-white">{key}</span> {action}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

function Preview({ clip }: { clip: Clip }) {
  return (
    <motion.div key={clip.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
      <p className="text-xs text-white/70">
        {clip.from} · {clip.when}
      </p>
      {clip.kind === "image" ? (
        <div className="relative mt-4 aspect-video overflow-hidden rounded-lg">
          <Wallpaper />
        </div>
      ) : (
        <p className="mt-3 text-[15px] leading-relaxed break-words whitespace-pre-line">{clip.body}</p>
      )}
      {/^#[0-9a-f]{6}$/i.test(clip.body) && (
        <div className="mt-4 h-20 rounded-lg" style={{ background: clip.body }} />
      )}
    </motion.div>
  );
}
