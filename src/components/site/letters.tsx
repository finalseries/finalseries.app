"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import type { Content } from "@/content/types";
import { isCjk, tokens, type Token } from "@/lib/match";
import { Headline, Reveal } from "./motion";

/** The few letters typed, growing into the name they find as the page scrolls. */
export function Letters({ content }: { content: Content }) {
  const t = content.letters;
  return (
    <section id="features" className="mx-auto max-w-[84rem] px-4 py-28 md:px-8 md:py-44">
      <Headline lines={t.title} indent className="text-[clamp(2.6rem,8vw,6.8rem)]" />
      <Reveal className="mt-7">
        <p className="max-w-[36rem] text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl md:leading-relaxed">{t.lead}</p>
      </Reveal>
      <ul className="mt-16 md:mt-28">
        {t.rows.map((row) => (
          <Row key={row.name} {...row} />
        ))}
      </ul>
    </section>
  );
}

function Row({ name, label }: { name: string; label: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "center 0.5"] });
  const p = useSpring(useTransform(scrollYProgress, [0.25, 0.95], [0, 1]), { stiffness: 160, damping: 30 });
  const parts = tokens(name);
  const spoken = parts.map((x) => x.text).join(isCjk(name) ? "" : " ");
  return (
    <li
      ref={ref}
      className="flex flex-col gap-3 border-t border-white/10 py-8 last:border-b md:flex-row md:items-center md:gap-8 md:py-10"
    >
      <p className="shrink-0 text-base text-muted-foreground md:w-44">{label}</p>
      <p className="sr-only">{spoken}</p>
      <div aria-hidden className="flex text-[clamp(2rem,7.6vw,6.4rem)] leading-none font-semibold tracking-[-0.05em]">
        {parts.map((part, i) =>
          isCjk(part.text) ? (
            <Character key={i} part={part} p={p} at={i * 0.1} />
          ) : (
            <Word key={i} part={part} p={p} last={i === parts.length - 1} />
          ),
        )}
      </div>
    </li>
  );
}

/** `v` … `Visual`: the rest of the word opens up beside its first letter. */
function Word({ part, p, last }: { part: Token; p: MotionValue<number>; last: boolean }) {
  const columns = useTransform(p, (v) => `${v}fr`);
  const opacity = useTransform(p, [0.2, 1], [0, 1]);
  const gap = useTransform(p, (v) => (last ? "0em" : `${0.05 + v * 0.17}em`));
  return (
    <motion.span className="flex" style={{ marginRight: gap }}>
      <span className="text-primary">{part.text[0]}</span>
      <motion.span className="grid" style={{ gridTemplateColumns: columns, opacity }}>
        <span className="-mb-[0.25em] min-w-0 overflow-hidden pr-[0.04em] pb-[0.25em]">{part.text.slice(1)}</span>
      </motion.span>
    </motion.span>
  );
}

/** `j` … `记`: the letter lifts to where a reading is written, and its character takes the place. */
function Character({ part, p, at }: { part: Token; p: MotionValue<number>; at: number }) {
  const q = useTransform(p, [at, at + 0.6], [0, 1]);
  const letterY = useTransform(q, [0, 1], ["0em", "-0.78em"]);
  const letterScale = useTransform(q, [0, 1], [1, 0.3]);
  const charOpacity = useTransform(q, [0.3, 0.9], [0, 1]);
  const charY = useTransform(q, [0.2, 1], ["0.35em", "0em"]);
  const width = useTransform(q, [0, 1], ["0.6em", "1.04em"]);
  return (
    <motion.span className="relative block h-[1.1em] tracking-normal" style={{ width }}>
      <motion.span
        className="absolute inset-0 grid place-items-center text-primary"
        style={{ y: letterY, scale: letterScale }}
      >
        {part.keys[0]}
      </motion.span>
      <motion.span className="absolute inset-0 grid place-items-center" style={{ opacity: charOpacity, y: charY }}>
        {part.text}
      </motion.span>
    </motion.span>
  );
}
