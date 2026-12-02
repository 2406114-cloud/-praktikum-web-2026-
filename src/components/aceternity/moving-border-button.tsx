import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type MovingBorderButtonProps = {
  children: ReactNode;
  className?: string;
};

export function MovingBorderButton({
  children,
  className,
}: MovingBorderButtonProps) {
  return (
    <span
      className={cn(
        "relative inline-flex overflow-hidden rounded-lg p-px",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="animate-border-spin absolute inset-[-1000%] bg-[conic-gradient(from_90deg,transparent_0%,#38bdf8_18%,#3b82f6_38%,transparent_58%)]"
      />
      <span className="bg-card relative inline-flex rounded-[7px]">
        {children}
      </span>
    </span>
  );
}
