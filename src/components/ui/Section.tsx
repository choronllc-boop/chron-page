import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

/**
 * Vertical rhythm for every band on the page.
 * `tight` for adjacent related bands, `default` otherwise.
 */
export function Section({
  id,
  spacing = "default",
  bleed = false,
  className,
  containerClassName,
  children,
}: {
  id?: string;
  spacing?: "tight" | "default" | "loose";
  /** skip the Container — for full-bleed bands that manage their own width */
  bleed?: boolean;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}) {
  const pad =
    spacing === "tight"
      ? "py-14 sm:py-16"
      : spacing === "loose"
        ? "py-20 sm:py-24 lg:py-28"
        : "py-18 sm:py-20 lg:py-24";

  return (
    <section id={id} className={cn(pad, className)}>
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}

/**
 * Small uppercase label that opens most sections.
 * Colour comes from `tone`, never from a `className` override — without
 * tailwind-merge, two competing `text-*` classes resolve by stylesheet order.
 */
export function Eyebrow({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "night";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-micro font-medium uppercase",
        tone === "night" ? "text-night-muted" : "text-ink-subtle",
        className,
      )}
    >
      {children}
    </p>
  );
}

/**
 * Section heading block. Keeps measure and rhythm identical across bands so
 * no two sections drift apart typographically.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className={cn("text-h2 font-semibold text-ink", align === "left" && "max-w-[20ch]")}>
        {title}
      </h2>
      {description ? (
        <p className={cn("max-w-[58ch] text-lead text-ink-muted", align === "center" && "mx-auto")}>
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
