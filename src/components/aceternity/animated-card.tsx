"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type AnimatedCardProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function AnimatedCard({
  children,
  delay = 0,
  className,
}: AnimatedCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        reduceMotion ? undefined : { y: -6, transition: { duration: 0.2 } }
      }
      className={cn("h-full", className)}
    >
      {children}
    </motion.div>
  );
}
