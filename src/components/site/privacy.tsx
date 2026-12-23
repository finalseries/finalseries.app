"use client";

import { useState } from "react";
import { Blocks, Download, Monitor, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import type { Content } from "@/content/types";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Headline, Reveal } from "./motion";

export function Privacy({ content }: { content: Content }) {
  const t = content.privacy;
  const [updates, setUpdates] = useState(true);
  const [store, setStore] = useState(true);
  const off = !updates && !store;
  return (
    <section className="mx-auto grid max-w-[84rem] gap-14 px-4 py-24 md:px-8 md:py-36 lg:grid-cols-2 lg:items-center lg:gap-20">
      <div>
        <div aria-live="polite">
          <Headline key={String(off)} lines={off ? t.titleOff : t.title} className="text-[clamp(2.6rem,6vw,5rem)]" />
        </div>
        <Reveal className="mt-7">
          <p className="max-w-[32rem] text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl md:leading-relaxed">{t.lead}</p>
          <p className="mt-5 max-w-[32rem] leading-relaxed text-muted-foreground">{t.note}</p>
        </Reveal>
      </div>
      <Reveal className="grid grid-cols-[5.5rem_minmax(2.5rem,1fr)_minmax(0,15rem)] items-center sm:grid-cols-[7rem_1fr_17rem]">
        <div className="text-center">
          <span className="mx-auto grid size-20 place-items-center rounded-3xl border border-white/12 bg-card sm:size-24">
            <Monitor aria-hidden className="size-9 text-[#d9cbb8]" strokeWidth={1.5} />
          </span>
          <p className="mt-3 text-sm">{t.you}</p>
        </div>
        <svg viewBox="0 0 100 240" preserveAspectRatio="none" aria-hidden className="h-60 w-full overflow-visible">
          <Wire d="M0 108 C55 108 45 56 100 56" on={updates} />
          <Wire d="M0 108 C55 108 45 184 100 184" on={store} />
        </svg>
        <div className="flex h-60 flex-col justify-between py-1.5">
          <Endpoint icon={Download} {...t.updates} on={updates} onChange={setUpdates} />
          <Endpoint icon={Blocks} {...t.storeLink} on={store} onChange={setStore} />
        </div>
      </Reveal>
    </section>
  );
}

function Wire({ d, on }: { d: string; on: boolean }) {
  return (
    <g fill="none" vectorEffect="non-scaling-stroke">
      <path d={d} stroke="#fff" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" />
      <motion.path
        d={d}
        stroke="#60cdff"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        initial={false}
        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />
    </g>
  );
}

function Endpoint({
  icon: Icon,
  name,
  when,
  on,
  onChange,
}: {
  icon: LucideIcon;
  name: string;
  when: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <label
      className={cn(
        "flex min-h-24 cursor-pointer items-center gap-3 rounded-2xl border bg-card p-4 transition-colors duration-500",
        on ? "border-primary/50" : "border-white/10",
      )}
    >
      <Icon aria-hidden className={cn("size-5 shrink-0 transition-colors max-sm:hidden", on ? "text-primary" : "text-muted-foreground")} />
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{name}</span>
        <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{when}</span>
      </span>
      <Switch checked={on} onCheckedChange={onChange} />
    </label>
  );
}
