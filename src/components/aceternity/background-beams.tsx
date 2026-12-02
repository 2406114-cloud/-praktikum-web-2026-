"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const paths = [
  "M-200 240 C 120 200 260 420 520 380 S 980 200 1240 320 S 1560 460 1720 380",
  "M-160 520 C 180 460 320 660 560 600 S 1020 420 1280 540 S 1580 680 1740 600",
  "M-220 760 C 140 700 300 860 560 820 S 1000 660 1240 760 S 1560 880 1760 800",
  "M-120 80 C 220 40 360 200 640 160 S 1080 20 1320 120 S 1600 240 1780 180",
];

export function BackgroundBeams({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="beam-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {paths.map((path, index) => (
          <motion.path
            key={path}
            d={path}
            stroke="url(#beam-gradient)"
            strokeWidth={1.5}
            initial={
              reduceMotion
                ? { pathLength: 1, opacity: 0.35 }
                : { pathLength: 0, opacity: 0 }
            }
            animate={
              reduceMotion
                ? undefined
                : {
                    pathLength: [0, 1, 1, 0],
                    opacity: [0, 0.8, 0.8, 0],
                  }
            }
            transition={{
              duration: 7 + index * 1.4,
              delay: index * 1.6,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}
