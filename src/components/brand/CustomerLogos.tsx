import type { ReactElement } from "react";
import { cn } from "@/lib/cn";

/**
 * Six fictional logistics-company wordmarks: a small geometric mark (no
 * letterforms in the SVG) paired with the company name as real HTML text.
 * Each mark is a distinct shape so the row never reads as one repeated icon.
 */
export type CustomerLogo = {
  name: string;
  mark: (props: { className?: string }) => ReactElement;
};

function ChevronMark({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M3 4L8 8L3 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 4L13 8L8 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HexagonMark({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M8 1.5L14 5V11L8 14.5L2 11V5L8 1.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArcMark({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M2 12C2 6.5 6 2.5 11.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="11.5" cy="2.5" r="1.4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function BarsMark({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M3 13V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 13V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13 13V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function DiamondMark({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect
        x="3.2"
        y="3.2"
        width="9.6"
        height="9.6"
        rx="1.5"
        transform="rotate(45 8 8)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function RingMark({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="8" r="1.4" fill="currentColor" />
    </svg>
  );
}

export const customerLogos: CustomerLogo[] = [
  { name: "Ridgeline Freight", mark: ChevronMark },
  { name: "Kestrel Logistics", mark: ArcMark },
  { name: "Northbay 3PL", mark: HexagonMark },
  { name: "Cordova Transport", mark: BarsMark },
  { name: "Halton Supply", mark: DiamondMark },
  { name: "Verrall Group", mark: RingMark },
];

/**
 * Mark + name pair. Deliberately sets NO text colour — it inherits from the
 * parent. Setting a default here and overriding it via `className` is a
 * coin-flip on Tailwind's stylesheet order without tailwind-merge.
 */
export function CustomerWordmark({
  logo,
  className,
}: {
  logo: CustomerLogo;
  className?: string;
}) {
  const Mark = logo.mark;
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Mark className="shrink-0" />
      <span className="font-semibold tracking-[-0.01em] text-[0.9375rem]">{logo.name}</span>
    </span>
  );
}
