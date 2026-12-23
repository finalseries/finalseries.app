"use client";

import { useId, useRef, useState } from "react";
import {
  ArrowUpRight, Circle, Droplets, Grid3x3, Hash, Minus, Pencil, Pin, Redo2, Save, ScanText, Square, Trash2, Type, Undo2,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import type { Content } from "@/content/types";
import { cn } from "@/lib/utils";
import { EASE, Headline, SPRING } from "./motion";

type Box = { x: number; y: number; width: number; height: number };
const BUTTON: Box = { x: 506, y: 276, width: 86, height: 34 };
const CARD: Box = { x: 190, y: 150, width: 420, height: 176 };
/** Which caption each scene belongs to: the first two scenes show the box growing from the button to its card. */
const CAPTION = [0, 0, 1, 2, 3];
const CURSOR = [
  { x: 548, y: 292 },
  { x: 470, y: 300 },
  { x: 392, y: 216 },
  { x: 458, y: 258 },
  { x: 560, y: 150 },
];

/** A capture from start to end, one scene for each stretch of scrolling. */
export function Shot({ content }: { content: Content }) {
  const t = content.shot;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [scene, setScene] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setScene(Math.min(4, Math.max(0, Math.floor(v * 5)))));
  const caption = CAPTION[scene];

  return (
    <section className="pt-24 md:pt-36">
      <div className="mx-auto max-w-[84rem] px-4 md:px-8">
        <Headline lines={t.title} indent className="text-[clamp(2.6rem,8vw,6.8rem)]" />
        <p className="mt-7 text-lg text-muted-foreground md:text-xl">{t.lead}</p>
      </div>
      <div ref={ref} className="relative h-[430svh]">
        <div className="sticky top-0 flex h-svh items-center">
          <div className="mx-auto grid w-full max-w-[84rem] gap-7 px-4 md:px-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:items-center lg:gap-12">
            <ol className="grid lg:block lg:space-y-8">
              {t.steps.map((step, i) => (
                <li
                  key={step.title}
                  aria-current={i === caption ? "step" : undefined}
                  className={cn(
                    "transition-opacity duration-500 max-lg:[grid-area:1/1]",
                    i === caption ? "opacity-100" : "opacity-0 lg:opacity-40",
                  )}
                >
                  <h3 className="text-2xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 md:rounded-[2rem]">
              <Scene t={t} scene={scene} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Scene({ t, scene }: { t: Content["shot"]; scene: number }) {
  const id = useId();
  const box = scene === 0 ? BUTTON : CARD;
  const capturing = scene < 4;
  return (
    <svg
      viewBox="0 0 800 520"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={t.alt}
      className="block aspect-[51/52] max-h-[58svh] w-full lg:aspect-auto lg:max-h-[74svh]"
      style={{ fontFamily: "var(--font-latin), var(--font-han, 'Segoe UI'), sans-serif" }}
    >
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#1b3a8f" />
          <stop offset="1" stopColor="#e79cc4" />
        </linearGradient>
        <linearGradient id={`${id}sea`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#35d0ba" />
          <stop offset="1" stopColor="#1557c0" />
        </linearGradient>
        <linearGradient id={`${id}sun`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffb347" />
          <stop offset="1" stopColor="#e8436e" />
        </linearGradient>
        <linearGradient id={`${id}accent`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#8adbff" />
          <stop offset="1" stopColor="#60cdff" />
        </linearGradient>
        <filter id={`${id}drop`} x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="16" stdDeviation="18" floodOpacity="0.5" />
        </filter>
        <mask id={`${id}hole`}>
          <rect width="800" height="520" fill="white" />
          <motion.rect fill="black" initial={false} animate={box} transition={SPRING} />
        </mask>
      </defs>

      <rect width="800" height="520" fill={`url(#${id}sky)`} />
      <circle cx="60" cy="70" r="210" fill={`url(#${id}sea)`} />
      <circle cx="700" cy="170" r="190" fill={`url(#${id}sun)`} />
      <circle cx="330" cy="560" r="230" fill="#6f5bff" />

      <g filter={`url(#${id}drop)`}>
        <rect x="160" y="64" width="480" height="330" rx="12" fill="#eceef2" />
      </g>
      <text x="184" y="95" fontSize="14" fontWeight="600" fill="#20242c">{t.window.bar}</text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={574 + i * 21} cy="90" r="5" fill="#c3c8d1" />
      ))}
      <text x="190" y="134" fontSize="12" fill="#5b6270">{t.window.lines}</text>
      <rect x="190" y="346" width="260" height="9" rx="4.5" fill="#d3d7de" />
      <rect x="190" y="365" width="180" height="9" rx="4.5" fill="#d3d7de" />
      <Card t={t} />

      <motion.g initial={false} animate={{ opacity: capturing ? 1 : 0 }} transition={{ duration: 0.35 }}>
        <rect width="800" height="520" fill="#05070b" fillOpacity="0.62" mask={`url(#${id}hole)`} />
      </motion.g>

      {/* What is drawn stays with the picture when it is pinned. */}
      <motion.g
        initial={false}
        animate={capturing ? { x: 0, y: 0, scale: 1, rotate: 0 } : { x: 66, y: -92, scale: 0.72, rotate: 2 }}
        transition={{ type: "spring", stiffness: 170, damping: 21 }}
        filter={capturing ? undefined : `url(#${id}drop)`}
      >
        {!capturing && <Card t={t} />}
        <Marks scene={scene} />
        <motion.rect
          fill="none"
          stroke="#60cdff"
          initial={false}
          animate={{ ...box, strokeWidth: capturing ? 2 : 3 }}
          transition={SPRING}
          rx="2"
        />
        {capturing &&
          scene > 0 &&
          [0, 0.5, 1].flatMap((u) =>
            [0, 0.5, 1].map((v) =>
              u === 0.5 && v === 0.5 ? null : (
                <motion.circle
                  key={`${u}${v}`}
                  cx={CARD.x + CARD.width * u}
                  cy={CARD.y + CARD.height * v}
                  fill="#fff"
                  stroke="#60cdff"
                  strokeWidth="1.5"
                  initial={{ r: 0 }}
                  animate={{ r: 4 }}
                  transition={{ ...SPRING, delay: 0.12 }}
                />
              ),
            ),
          )}
      </motion.g>

      <AnimatePresence>
        {scene > 0 && capturing && (
          <motion.g
            key="bar"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14, transition: { duration: 0.18 } }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.14 }}
          >
            <Toolbar accent={`url(#${id}accent)`} scene={scene} />
          </motion.g>
        )}
        {!capturing && (
          <motion.g
            key="pinned"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.4 }}
          >
            <rect x="348" y="430" width="104" height="34" rx="17" fill="#101114" fillOpacity="0.9" />
            <Pin x="364" y="439" width="15" height="15" color="#60cdff" />
            <text x="386" y="452" fontSize="13" fill="#fff">{t.pinned}</text>
          </motion.g>
        )}
      </AnimatePresence>

      <motion.path
        d="M0 0v19l5-4.6 3.3 7.4 3.4-1.5-3.3-7.2 6.8-.5z"
        fill="#fff"
        stroke="#111"
        strokeWidth="1.2"
        strokeLinejoin="round"
        initial={false}
        animate={CURSOR[scene]}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      />
    </svg>
  );
}

function Card({ t }: { t: Content["shot"] }) {
  return (
    <g>
      <rect {...CARD} rx="10" fill="#fff" />
      <text x="214" y="184" fontSize="17" fontWeight="600" fill="#14171d">{t.window.card}</text>
      <text x="214" y="221" fontSize="13" fill="#5b6270">{t.window.address}</text>
      <text x="284" y="221" fontSize="13" fill="#14171d">10.0.0.12</text>
      <text x="214" y="251" fontSize="13" fill="#5b6270">{t.window.token}</text>
      <text x="284" y="251" fontSize="13" fill="#14171d">demo-4f9a-77c1-e02b</text>
      <rect {...BUTTON} rx="7" fill="#2f6fe4" />
      <text x="549" y="298" fontSize="13" fontWeight="600" fill="#fff" textAnchor="middle">{t.window.copy}</text>
    </g>
  );
}

const TILES = Array.from({ length: 36 }, (_, i) => ({
  x: 280 + (i % 12) * 12.5,
  y: 236 + Math.floor(i / 12) * 7.5,
  fill: ["#aeb4bf", "#d9dde3", "#7d8593", "#c4c9d2", "#939baa"][(i * 7 + Math.floor(i / 12) * 3) % 5],
}));

function Marks({ scene }: { scene: number }) {
  return (
    <AnimatePresence>
      {scene >= 2 && (
        <motion.g key="arrow" stroke="#ff4d5e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" exit={{ opacity: 0 }}>
          <motion.path
            d="M520 180 C480 170 420 178 366 212"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
          />
          <motion.path
            d="M374 194 L362 215 L386 214"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.48 }}
          />
        </motion.g>
      )}
      {scene >= 3 && (
        <motion.g key="mosaic" exit={{ opacity: 0 }}>
          {TILES.map((tile, i) => (
            <motion.rect
              key={i}
              x={tile.x}
              y={tile.y}
              width="12.8"
              height="7.8"
              fill={tile.fill}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.12, delay: (i % 12) * 0.035 }}
            />
          ))}
        </motion.g>
      )}
    </AnimatePresence>
  );
}

/** The capture bar in the app's own order. `tool` is the scene in which that tool is in use. */
const TOOLS: { icon: LucideIcon; tool?: number }[] = [
  { icon: ArrowUpRight, tool: 2 }, { icon: Square }, { icon: Circle }, { icon: Minus }, { icon: Pencil }, { icon: Type },
  { icon: Hash }, { icon: Grid3x3, tool: 3 }, { icon: Droplets }, { icon: Undo2 }, { icon: Redo2 }, { icon: ScanText },
  { icon: Pin }, { icon: Save }, { icon: Trash2 },
];

function Toolbar({ accent, scene }: { accent: string; scene: number }) {
  return (
    <g>
      <rect x="155" y="340" width="490" height="42" rx="21" fill="#101114" fillOpacity="0.93" stroke="#fff" strokeOpacity="0.2" />
      <rect x="161" y="346" width="78" height="30" rx="15" fill={accent} />
      <text x="200" y="365.5" fontSize="13" fontWeight="600" fill="#04121a" textAnchor="middle">Capture</text>
      {TOOLS.map(({ icon: Icon, tool }, i) => {
        const on = tool === scene;
        return (
          <g key={i}>
            {on && <rect x={245.5 + i * 26.2} y="348" width="26" height="26" rx="13" fill={accent} />}
            <Icon x={251 + i * 26.2} y="353.5" width="15" height="15" color={on ? "#04121a" : "#fff"} strokeWidth={1.8} />
          </g>
        );
      })}
    </g>
  );
}
