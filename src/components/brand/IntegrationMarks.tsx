import type { ReactElement } from "react";
import { cn } from "@/lib/cn";

/**
 * Fictionalized glyphs standing in for the logistics tech stack Choron
 * connects to. No real brand marks — each is an abstract 20px geometric
 * shape in `currentColor`, paired with the product name as HTML text.
 */
export type Integration = {
  name: string;
  category: "tms" | "visibility" | "erp" | "comms";
  mark: (props: { className?: string }) => ReactElement;
};

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function svgProps(className?: string) {
  return {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    "aria-hidden": true,
    focusable: false,
    className,
  } as const;
}

function McLeodMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="3" y="3" width="6" height="6" {...strokeProps} />
      <rect x="11" y="11" width="6" height="6" {...strokeProps} />
      <path d="M9 6H14V11" {...strokeProps} />
    </svg>
  );
}

function MercuryGateMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <path d="M4 16V6L10 12L16 6V16" {...strokeProps} />
    </svg>
  );
}

function TurvoMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <path d="M10 3L16 6.5V13.5L10 17L4 13.5V6.5L10 3Z" {...strokeProps} />
      <path d="M10 10L16 6.5M10 10L4 6.5M10 10V17" {...strokeProps} />
    </svg>
  );
}

function RevenovaMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <circle cx="10" cy="10" r="6.5" {...strokeProps} />
      <path d="M10 6V10L13 12" {...strokeProps} />
    </svg>
  );
}

function Project44Mark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <path d="M3 15C3 9 6 4 10 4C14 4 17 9 17 15" {...strokeProps} />
      <circle cx="3" cy="15" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="17" cy="15" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FourKitesMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <path d="M10 3L17 10L10 17L3 10L10 3Z" {...strokeProps} />
      <path d="M10 3V17M3 10H17" {...strokeProps} />
    </svg>
  );
}

function SamsaraMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <circle cx="10" cy="10" r="6.5" {...strokeProps} />
      <circle cx="10" cy="10" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function NetSuiteMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="3.5" y="3.5" width="13" height="13" rx="2" {...strokeProps} />
      <path d="M7 13V7L13 13V7" {...strokeProps} />
    </svg>
  );
}

function QuickBooksMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <circle cx="10" cy="10" r="6.5" {...strokeProps} />
      <path d="M10 6.5V13.5" {...strokeProps} />
      <path d="M7.5 8.5H11.2C12.1 8.5 12.7 7.9 12.7 7.1C12.7 6.3 12.1 6.5 11.2 6.5H8" {...strokeProps} />
    </svg>
  );
}

function SapMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <path d="M3 13.5L10 5.5L17 13.5" {...strokeProps} />
      <path d="M6 13.5H14" {...strokeProps} />
    </svg>
  );
}

function OutlookMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="3" y="4.5" width="14" height="11" rx="1.5" {...strokeProps} />
      <path d="M3 6L10 11L17 6" {...strokeProps} />
    </svg>
  );
}

function GmailMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="3" y="5" width="14" height="10" rx="1.5" {...strokeProps} />
      <path d="M4 6L10 11L16 6" {...strokeProps} />
    </svg>
  );
}

function SlackMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="8.5" y="3" width="3" height="6" rx="1.3" {...strokeProps} />
      <rect x="8.5" y="11" width="3" height="6" rx="1.3" {...strokeProps} />
      <rect x="3" y="8.5" width="6" height="3" rx="1.3" {...strokeProps} />
      <rect x="11" y="8.5" width="6" height="3" rx="1.3" {...strokeProps} />
    </svg>
  );
}

function SnowflakeMark({ className }: { className?: string }) {
  return (
    <svg {...svgProps(className)}>
      <path d="M10 2.5V17.5M4 5.6L16 14.4M16 5.6L4 14.4" {...strokeProps} />
    </svg>
  );
}

export const integrations: Integration[] = [
  { name: "McLeod", category: "tms", mark: McLeodMark },
  { name: "MercuryGate", category: "tms", mark: MercuryGateMark },
  { name: "Turvo", category: "tms", mark: TurvoMark },
  { name: "Revenova", category: "tms", mark: RevenovaMark },
  { name: "project44", category: "visibility", mark: Project44Mark },
  { name: "FourKites", category: "visibility", mark: FourKitesMark },
  { name: "Samsara", category: "visibility", mark: SamsaraMark },
  { name: "NetSuite", category: "erp", mark: NetSuiteMark },
  { name: "QuickBooks", category: "erp", mark: QuickBooksMark },
  { name: "SAP", category: "erp", mark: SapMark },
  { name: "Outlook", category: "comms", mark: OutlookMark },
  { name: "Gmail", category: "comms", mark: GmailMark },
  { name: "Slack", category: "comms", mark: SlackMark },
  { name: "Snowflake", category: "comms", mark: SnowflakeMark },
];

/** Mark + name pair, sized for the integrations matrix. */
export function IntegrationMark({
  integration,
  className,
}: {
  integration: Integration;
  className?: string;
}) {
  const Mark = integration.mark;
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Mark className="shrink-0" />
      <span>{integration.name}</span>
    </span>
  );
}
