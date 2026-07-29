import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

/**
 * Wordmark only — the mark was removed so a real logo can be dropped in later.
 * To reinstate one, render it before the <span> and keep the gap.
 */
export function Logo({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "night";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-[1.0625rem] font-semibold tracking-[-0.025em]",
        tone === "night" ? "text-night-ink" : "text-ink",
        className,
      )}
    >
      {site.name}
    </span>
  );
}
