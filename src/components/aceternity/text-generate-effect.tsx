"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type TextGenerateEffectProps = {
  words: string;
  className?: string;
  delay?: number;
};

export function TextGenerateEffect({
  words,
  className,
  delay = 0,
}: TextGenerateEffectProps) {
  const reduceMotion = useReducedMotion();
  const tokens = words.split(" ");

  return (
    <span className={cn("inline", className)}>
      {tokens.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block"
          initial={
            reduceMotion ? false : { opacity: 0, y: 6, filter: "blur(6px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.4,
            delay: delay + index * 0.045,
            ease: "easeOut",
          }}
        >
          {word}
          {index < tokens.length - 1 ? "\u00a0" : null}
        </motion.span>
      ))}
    </span>
  );
}
