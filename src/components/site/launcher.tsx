"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import type { Content, IconName, LauncherItem } from "@/content/types";
import { isCjk, match, tokens, type Token } from "@/lib/match";
import { cn } from "@/lib/utils";
import { ItemIcon } from "./glyphs";
import { SPRING } from "./motion";

type Row = {
  id: string;
  group: LauncherItem["group"] | "web";
  icon: IconName;
  parts: Token[];
  used: number[];
  sub: string;
};

const ROWS = 5;
const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const id = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(id);
      reject(signal.reason);
    });
  });

function search(t: Content["hero"], query: string): Row[] {
  const q = query.trim();
  const plain = (text: string): Token[] => [{ text, keys: "" }];
  if (!q) {
    return t.items.slice(0, ROWS).map((item) => ({
      ...item, id: item.name, parts: tokens(item.name), used: [],
    }));
  }
  const found: Row[] = [];
  for (const item of t.items) {
    const parts = tokens(item.name);
    const used =
      match(parts, q) ?? (item.alias?.some((a) => a.startsWith(q.toLowerCase())) ? [] : null);
    if (used) found.push({ ...item, id: item.name, parts, used });
  }
  const rows = found.slice(0, ROWS - 1);
  if (/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(q)) {
    rows.unshift({ id: "url", group: "web", icon: "web", parts: plain(q), used: [], sub: t.openUrl });
  }
  rows.push({ id: "web", group: "web", icon: "web", parts: plain(q), used: [], sub: t.searchWeb });
  return rows;
}

/** The input window. It types by itself until someone takes over. */
export function Launcher({
  content,
  onSummon,
}: {
  content: Content;
  onSummon: (pressed: boolean) => void;
}) {
  const t = content.hero;
  const still = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root);
  const [taken, setTaken] = useState(false);
  const [open, setOpen] = useState(true);
  const [query, setQuery] = useState(t.queries[0]);
  const [at, setAt] = useState(0);
  const [opened, setOpened] = useState(false);
  const rows = useMemo(() => search(t, query), [t, query]);
  const selected = Math.min(at, rows.length - 1);
  // The window is as tall as its lines: 48 each, 28 for each group's name, and the list's own margin.
  const height = rows.length * 48 + new Set(rows.map((r) => r.group)).size * 28 + 12;
  const playing = seen && !taken && !still;

  useEffect(() => {
    if (!playing) return;
    const stop = new AbortController();
    const { signal } = stop;
    (async () => {
      await wait(2200, signal);
      for (let i = 1; ; i++) {
        setOpen(false);
        await wait(650, signal);
        setQuery("");
        setAt(0);
        onSummon(true);
        await wait(150, signal);
        setOpen(true);
        await wait(170, signal);
        onSummon(false);
        await wait(550, signal);
        const next = t.queries[i % t.queries.length];
        for (let n = 1; n <= next.length; n++) {
          setQuery(next.slice(0, n));
          await wait(95 + (n % 3) * 35, signal);
        }
        await wait(2400, signal);
      }
    })().catch(() => {});
    return () => {
      stop.abort();
      onSummon(false);
      setOpen(true);
    };
  }, [playing, t, onSummon]);

  useEffect(() => {
    if (!opened) return;
    const id = setTimeout(() => setOpened(false), 2600);
    return () => clearTimeout(id);
  }, [opened]);

  const take = () => {
    if (taken) return;
    setTaken(true);
    setQuery("");
    setAt(0);
  };

  return (
    <div ref={root}>
      <motion.div
        className="glass origin-top overflow-hidden rounded-xl"
        initial={false}
        animate={open ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
        transition={open ? { type: "spring", stiffness: 520, damping: 34 } : { duration: 0.16 }}
      >
        <label className="flex h-16 cursor-text items-center gap-3.5 px-4 sm:px-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.png" alt="" width={34} height={34} />
          <span className="relative min-w-0 flex-1 text-xl sm:text-2xl">
            <input
              aria-label={t.inputLabel}
              value={query}
              placeholder={taken ? t.placeholder : ""}
              autoComplete="off"
              spellCheck={false}
              className={cn("w-full bg-transparent outline-none placeholder:text-white/45", !taken && "opacity-0")}
              onPointerDown={take}
              onFocus={take}
              onChange={(e) => {
                setQuery(e.target.value);
                setAt(0);
              }}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === "ArrowDown") setAt((selected + 1) % rows.length);
                else if (e.key === "ArrowUp") setAt((selected - 1 + rows.length) % rows.length);
                else if (e.key === "Enter") setOpened(true);
                else if (e.key === "Escape") setQuery("");
                else return;
                e.preventDefault();
              }}
            />
            {!taken && (
              <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center">
                {query}
                <span className="caret ml-0.5" />
              </span>
            )}
          </span>
          {!taken && (
            <span aria-hidden className="raised hidden shrink-0 rounded-full px-3 py-1 text-xs text-white/75 sm:block">
              {t.demo}
            </span>
          )}
        </label>
        <div className="mx-4 h-px bg-white/10 sm:mx-5" />
        <motion.ul className="overflow-hidden px-1.5 py-1.5" initial={false} animate={{ height }} transition={SPRING}>
          <AnimatePresence initial={false} mode="popLayout">
            {rows.map((row, i) => {
              const first = rows[i - 1]?.group !== row.group;
              return (
                <motion.li
                  key={row.id}
                  layout="position"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.08 } }}
                  transition={SPRING}
                >
                  {first && (
                    <p className="h-7 px-3 pt-2 text-xs font-semibold text-white/70">{t.groups[row.group]}</p>
                  )}
                  <button
                    type="button"
                    tabIndex={-1}
                    className={cn(
                      "relative flex h-12 w-full items-center gap-3.5 rounded-[9px] px-3 text-left",
                      i === selected ? "text-[#04121a]" : "hover:bg-white/5",
                    )}
                    onClick={() => {
                      setTaken(true);
                      setAt(i);
                      setOpened(true);
                    }}
                  >
                    {i === selected && (
                      <motion.span layoutId="launcher-pill" className="pill absolute inset-0 rounded-[9px]" transition={SPRING} />
                    )}
                    <ItemIcon name={row.icon} className="relative" />
                    <span className="relative min-w-0 flex-1 leading-tight">
                      <span className="block truncate text-[15px]">
                        <Marked parts={row.parts} used={row.used} selected={i === selected} />
                      </span>
                      <span className={cn("block truncate text-xs", i === selected ? "text-[#04121a]/80" : "text-white/65")}>
                        {row.sub}
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
        <div role="status">
          <AnimatePresence>
            {opened && (
              <motion.p
                className="absolute inset-x-2 bottom-2 rounded-lg border border-white/15 bg-[#23262d] px-4 py-2.5 text-center text-sm"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
              >
                {t.opened}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

function Marked({ parts, used, selected }: { parts: Token[]; used: number[]; selected: boolean }) {
  const cjk = parts.some((p) => isCjk(p.text));
  return parts.map((part, i) => {
    const n = used[i] ? (isCjk(part.text) ? part.text.length : used[i]) : 0;
    return (
      <span key={i}>
        {n > 0 && (
          <b className={cn("font-bold", !selected && "text-primary")}>{part.text.slice(0, n)}</b>
        )}
        {part.text.slice(n)}
        {!cjk && i < parts.length - 1 && " "}
      </span>
    );
  });
}
