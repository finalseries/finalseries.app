"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Content } from "@/content/types";
import { PLUGINS_REPO } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "./button-link";
import { Headline, Reveal, SPRING } from "./motion";
import { Wallpaper } from "./wallpaper";

export function Plugins({ content }: { content: Content }) {
  const t = content.plugins;
  return (
    <section id="plugins" className="mx-auto max-w-[84rem] px-4 py-28 md:px-8 md:py-44">
      <Headline lines={t.title} className="text-[clamp(2.6rem,7.4vw,6.2rem)]" />
      <Reveal className="mt-7">
        <p className="max-w-[38rem] text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl md:leading-relaxed">{t.lead}</p>
      </Reveal>
      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <Sandbox t={t.panel} />
        </Reveal>
        <div>
          <ul>
            {t.list.map((plugin, i) => (
              <li key={plugin.name} className="border-t border-white/10 py-8 first:border-t-0 first:pt-0">
                <Reveal delay={i * 0.08}>
                  <h3 className="text-2xl font-semibold tracking-tight">{plugin.name}</h3>
                  <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">{plugin.body}</p>
                  <dl className="mt-5 grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-3 text-sm">
                    <dt className="text-muted-foreground">{t.files}</dt>
                    <dd>{t.filesValue}</dd>
                    <dt className="text-muted-foreground">{t.hosts}</dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {plugin.hosts.map((host) => (
                        <Badge key={host} variant="secondary" className="h-6 px-2.5 font-mono text-xs font-normal">
                          {host}
                        </Badge>
                      ))}
                    </dd>
                  </dl>
                </Reveal>
              </li>
            ))}
          </ul>
          <ButtonLink href={PLUGINS_REPO} variant="outline" className="h-11 rounded-full px-5">
            {t.store}
            <ArrowRight />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

type Stage = "idle" | "over" | "working" | "done";

/** A panel with one picture to hand over: drag it into the box, or press it. */
function Sandbox({ t }: { t: Content["plugins"]["panel"] }) {
  const zone = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const [stage, setStage] = useState<Stage>("idle");
  const handed = stage === "working" || stage === "done";

  useEffect(() => {
    if (stage !== "working") return;
    const id = setTimeout(() => setStage("done"), 1500);
    return () => clearTimeout(id);
  }, [stage]);

  const inside = (event: MouseEvent | TouchEvent | PointerEvent) => {
    const box = zone.current?.getBoundingClientRect();
    const at = "clientX" in event ? event : event.changedTouches[0];
    return !!box && !!at && at.clientX > box.left && at.clientX < box.right && at.clientY > box.top && at.clientY < box.bottom;
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] px-4 pt-8 pb-8 sm:px-12 sm:pt-12">
      <Wallpaper />
      <div className="glass relative rounded-xl">
        <div className="flex h-15 items-center gap-3 border-b border-white/10 px-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.png" alt="" width={30} height={30} />
          <span className="raised rounded-full px-3 py-1 text-sm">{t.name}</span>
        </div>
        <div className="p-5">
          <p className="text-lg font-semibold">{t.heading}</p>
          <div
            ref={zone}
            className={cn(
              "raised mt-3 grid h-36 place-items-center rounded-xl border-dashed! border-white/45! text-white/80 transition-colors",
              stage === "over" && "border-primary! bg-primary/15 text-white",
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {handed ? (
                <motion.div
                  key="picture"
                  className="relative size-24 overflow-hidden rounded-xl"
                  initial={{ scale: 1.25, opacity: 0 }}
                  animate={{ scale: stage === "done" ? 0.72 : 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={SPRING}
                >
                  <Wallpaper />
                </motion.div>
              ) : (
                <motion.span key={stage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
                  {stage === "over" ? t.dropActive : t.drop}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15">
            <motion.div
              className="h-full origin-left rounded-full bg-primary"
              initial={false}
              animate={{ scaleX: handed ? 1 : 0 }}
              transition={{ duration: stage === "working" ? 1.4 : 0.2, ease: "easeInOut" }}
            />
          </div>
          <div className="mt-4 flex h-9 items-center justify-between gap-3 text-sm" role="status">
            {stage === "working" && <span className="text-white/80">{t.working}</span>}
            {stage === "done" && (
              <>
                <span className="flex min-w-0 items-center gap-2">
                  <Check aria-hidden className="size-4 shrink-0 text-primary" />
                  <span className="truncate">
                    photo.min.png <span className="text-white/70">{t.done}</span>
                  </span>
                </span>
                <Button variant="outline" size="lg" className="rounded-full px-3.5" onClick={() => setStage("idle")}>
                  <RotateCcw />
                  {t.again}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="relative mt-7 flex h-24 items-center gap-5">
        {!handed && (
          <motion.button
            type="button"
            drag
            dragSnapToOrigin
            whileHover={{ scale: 1.05, rotate: 0 }}
            whileDrag={{ scale: 1.1, rotate: 4, zIndex: 20 }}
            initial={{ rotate: -5, opacity: 0, scale: 0.8 }}
            animate={{ rotate: -5, opacity: 1, scale: 1 }}
            transition={SPRING}
            aria-label={t.hint}
            className="relative size-24 shrink-0 cursor-grab touch-none overflow-hidden rounded-xl border-3 border-white shadow-xl outline-none focus-visible:ring-4 focus-visible:ring-primary active:cursor-grabbing"
            onPointerDown={() => {
              dragged.current = false;
            }}
            onDragStart={() => {
              dragged.current = true;
            }}
            onDrag={(e) => setStage(inside(e) ? "over" : "idle")}
            onDragEnd={(e) => setStage(inside(e) ? "working" : "idle")}
            onClick={() => {
              if (!dragged.current) setStage("working");
              dragged.current = false;
            }}
          >
            <Wallpaper />
          </motion.button>
        )}
        {!handed && (
          <span className="rounded-full bg-[#101114]/85 px-4 py-2 text-sm">{t.hint}</span>
        )}
      </div>
    </div>
  );
}
