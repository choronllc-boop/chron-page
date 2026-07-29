import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type RevealTag = "div" | "li" | "section" | "article" | "header" | "figure" | "p";

/**
 * The ONLY scroll animation on the site: 14px rise + fade as the element
 * enters the viewport. Stagger siblings by passing an incrementing `delay`
 * (0.06 per item) — it shifts where the animation finishes, so items in the
 * same row don't all land at once.
 *
 * No JS, no observer, no client boundary: the whole effect is the `reveal`
 * utility in globals.css. Where scroll-driven animations aren't supported the
 * content just renders, which is the correct failure mode.
 */
export function Reveal({
  as = "div",
  delay = 0,
  className,
  children,
}: {
  as?: RevealTag;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const Component = as as ElementType;

  return (
    <Component
      className={cn("reveal", className)}
      style={
        delay
          ? ({ "--reveal-shift": `${Math.round(delay * 100)}%` } as CSSProperties)
          : undefined
      }
    >
      {children}
    </Component>
  );
}
