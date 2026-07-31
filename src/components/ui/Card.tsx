import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * The single card surface for the whole site: --radius-card, 1px hairline,
 * soft shadow, optional lift on hover. Do not hand-roll another one.
 */
export function Card({
  as: Tag = "div",
  tone = "surface",
  interactive = false,
  className,
  children,
}: {
  as?: ElementType;
  tone?: "surface" | "raised" | "accent" | "night";
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const tones = {
    surface: "bg-surface border-line",
    raised: "bg-raised border-line",
    accent: "bg-accent-soft border-accent-line",
    night: "bg-night-raised border-night-line text-night-ink",
  } as const;

  return (
    <Tag
      className={cn(
        "rounded-card border shadow-card",
        tones[tone],
        interactive &&
          "transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-lift hover:border-line-strong",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
