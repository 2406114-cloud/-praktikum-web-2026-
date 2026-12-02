import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  duration?: string;
  reverse?: boolean;
};

export function Marquee({
  children,
  className,
  duration = "40s",
  reverse = false,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [--gap:1.5rem] [gap:var(--gap)]",
        className,
      )}
      style={{ "--duration": duration } as CSSProperties}
    >
      {[0, 1].map((index) => (
        <div
          key={index}
          aria-hidden={index === 1}
          className="animate-marquee flex shrink-0 items-center gap-[var(--gap)] group-hover:[animation-play-state:paused]"
          style={{ animationDirection: reverse ? "reverse" : "normal" }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
