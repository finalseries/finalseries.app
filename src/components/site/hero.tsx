"use client";

import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import type { Content } from "@/content/types";
import type { Release } from "@/lib/release";
import { Actions } from "./actions";
import { Keycap } from "./keycap";
import { Launcher } from "./launcher";
import { EASE, Headline } from "./motion";
import { Wallpaper } from "./wallpaper";

const FOLLOW = { stiffness: 90, damping: 18 };

export function Hero({ content, release }: { content: Content; release: Release }) {
  const still = useReducedMotion();
  const [pressed, setPressed] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, FOLLOW);
  const y = useSpring(my, FOLLOW);
  const rotateY = useTransform(x, [-1, 1], [-9, 1]);
  const rotateX = useTransform(y, [-1, 1], [5, -3]);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 md:pt-32 lg:min-h-[min(100svh,58rem)] lg:pb-24"
      onPointerMove={(e) => {
        if (still || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - box.left) / box.width) * 2 - 1);
        my.set(((e.clientY - box.top) / box.height) * 2 - 1);
      }}
    >
      <div className="mx-auto grid max-w-[84rem] items-center gap-14 px-4 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-6">
        <div className="relative z-10 lg:py-14">
          <Headline
            as="h1"
            lines={content.hero.title}
            className="text-[clamp(2.7rem,11.5vw,4.6rem)] lg:text-[clamp(3.6rem,5.9vw,5.6rem)] lg:whitespace-nowrap lg:lang-zh:text-[clamp(3.2rem,5vw,4.7rem)]"
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.35 }}
          >
            <p className="mt-7 max-w-[30rem] text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl md:leading-relaxed">
              {content.hero.lead}
            </p>
            <Actions content={content} release={release} className="mt-9" />
          </motion.div>
        </div>

        <motion.div
          className="relative min-w-0 perspective-[1400px]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.1 }}
        >
          <div className="relative h-[34rem] overflow-hidden rounded-[2rem] sm:h-[36rem] lg:mr-[calc(50%-50vw)] lg:h-[41rem] lg:min-w-[38rem] lg:rounded-r-none xl:mr-[calc((84rem-100vw)/2-2rem)]">
            <Wallpaper />
          </div>
          <motion.div
            className="absolute inset-x-3 top-10 sm:inset-x-10 lg:top-24 lg:right-6 lg:-left-10"
            style={{ rotateX, rotateY }}
          >
            <Launcher content={content} onSummon={setPressed} />
          </motion.div>
          <div className="absolute inset-x-0 bottom-8 flex justify-center gap-3 sm:gap-4 lg:right-10 lg:bottom-10">
            <Floating x={x} y={y} depth={14}>
              <Keycap label="Alt" pressed={pressed} className="h-18 min-w-22 text-xl sm:h-20 sm:min-w-24" />
            </Floating>
            <Floating x={x} y={y} depth={24}>
              <Keycap label="Space" pressed={pressed} className="h-18 min-w-52 text-xl sm:h-20 sm:min-w-64" />
            </Floating>
          </div>
        </motion.div>
      </div>
      <p className="mx-auto mt-8 max-w-[84rem] px-4 text-xs text-muted-foreground md:px-8 lg:mt-4 lg:text-right">
        {content.hero.note}
      </p>
    </section>
  );
}

function Floating({
  x,
  y,
  depth,
  children,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  depth: number;
  children: React.ReactNode;
}) {
  const tx = useTransform(x, (v) => -v * depth);
  const ty = useTransform(y, (v) => -v * depth * 0.6);
  return <motion.div style={{ x: tx, y: ty }}>{children}</motion.div>;
}
