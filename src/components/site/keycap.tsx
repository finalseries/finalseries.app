"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** A key of the icon's graphite, with its legend in the icon's metal. */
export function Keycap({
  label,
  pressed = false,
  className,
}: {
  label: string;
  pressed?: boolean;
  className?: string;
}) {
  return (
    <motion.span
      className={cn(
        "relative inline-grid h-16 min-w-16 place-items-center rounded-2xl bg-[#0b0c0f] px-1.5 pt-1 pb-2.5 select-none",
        "border border-white/12 text-lg",
        className,
      )}
      animate={{
        y: pressed ? 7 : 0,
        boxShadow: pressed
          ? "0 1px 0 #1b1d22, 0 6px 14px rgb(0 0 0 / 0.5)"
          : "0 8px 0 #1b1d22, 0 22px 34px rgb(0 0 0 / 0.6)",
      }}
      transition={{ type: "spring", stiffness: 700, damping: 30 }}
    >
      <span className="grid size-full place-items-center rounded-[0.7em] border-t border-white/20 bg-linear-to-b from-[#34373e] to-[#1d1f24] px-4 font-medium">
        <span className="metal font-semibold">{label}</span>
      </span>
    </motion.span>
  );
}
