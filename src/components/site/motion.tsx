"use client";

import { MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;
export const SPRING = { type: "spring", stiffness: 380, damping: 32 } as const;

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Rises into place the first time it is seen. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** A headline whose lines slide up one after the other. The last line is cast in the icon's metal. */
export function Headline({
  lines,
  as = "h2",
  className,
  indent = false,
}: {
  lines: string[];
  as?: "h1" | "h2";
  className?: string;
  indent?: boolean;
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={cn("display", className)}
      // Watched here and not on the lines: a line that waits below its own mask is never "in view".
      initial="below"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
    >
      {lines.map((line, i) => {
        const last = i === lines.length - 1;
        return (
          <span
            key={line}
            className={cn("-mb-[0.16em] block overflow-hidden pb-[0.16em]", indent && last && "md:pl-[0.9em]")}
          >
            <motion.span
              className={cn("block w-fit", last && "metal")}
              variants={{
                below: { y: "125%" },
                shown: { y: 0, transition: { duration: 1.1, ease: EASE, delay: 0.09 * i } },
              }}
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
