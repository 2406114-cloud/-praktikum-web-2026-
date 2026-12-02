"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

import { AnimatedCard } from "@/components/aceternity/animated-card";
import { stats } from "@/lib/data";

function Counter({ value }: { value: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!inView || reduceMotion) {
      return;
    }

    const controls = animate(0, value, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return <span ref={ref}>{reduceMotion ? value : display}</span>;
}

export function Stats() {
  return (
    <section aria-label="Ringkasan pencapaian" className="border-b border-border/60">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-6 py-12 md:grid-cols-4">
        {stats.map((stat, index) => (
          <AnimatedCard key={stat.label} delay={index * 0.06}>
            <div className="bg-card/60 h-full rounded-xl border border-border p-5 text-center">
              <p className="text-foreground text-3xl font-extrabold tracking-tight">
                <Counter value={stat.value} />
                <span className="text-primary">{stat.suffix}</span>
              </p>
              <p className="text-muted-foreground mt-1 text-xs font-medium">
                {stat.label}
              </p>
            </div>
          </AnimatedCard>
        ))}
      </div>
    </section>
  );
}
