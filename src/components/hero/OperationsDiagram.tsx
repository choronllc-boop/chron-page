"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/** Left-rail queue rows — one active to anchor the "where am I" read. */
const QUEUES: { label: string; count: number; active?: boolean }[] = [
  { label: "Tenders", count: 18 },
  { label: "Quotes", count: 6 },
  { label: "Check calls", count: 41, active: true },
  { label: "Exceptions", count: 3 },
  { label: "Invoices", count: 12 },
];

/** Bottom-strip operating metrics. */
const STATS = [
  { value: "11 min", label: "Avg. quote" },
  { value: "94%", label: "Tender acceptance" },
  { value: "68%", label: "Touchless" },
] as const;

/**
 * Pipeline stages, left to right, all on the same row (y = 14..58).
 * viewBox is 480 wide so 1 SVG unit ≈ 1 CSS px at the diagram's actual
 * render width (~457px at desktop, ~316px at 390px mobile) — see
 * OperationsDiagram report for the measured numbers.
 */
const STAGES = [
  { x: 8, label: "Load tender" },
  { x: 128, label: "Rate & margin" },
  { x: 248, label: "Carrier match" },
  { x: 368, label: "Rate con sent" },
] as const;

const STAGE_W = 104;
const STAGE_H = 44;
const STAGE_CY = 36;

/** Orthogonal elbow connectors between adjacent stages. */
const CONNECTORS = ["M112,36 L128,36", "M232,36 L248,36", "M352,36 L368,36"];

/** Branches from stage 2 and stage 3 down into the human-review node. */
const BRANCHES = [
  "M180,58 L180,86 Q180,96 190,96 L200,96 Q210,96 210,106 L210,110",
  "M300,58 L300,86 Q300,96 290,96 L280,96 Q270,96 270,106 L270,110",
];

const CONNECTOR_PATHS = [...CONNECTORS, ...BRANCHES];

/** Full-width travel path for the looping status dot. */
const DOT_PATH = "M8,36 L472,36";

export function OperationsDiagram() {
  const reduced = useReducedMotion();

  return (
    <div className="relative">
      <div className="rounded-card border border-line bg-surface shadow-lift overflow-hidden">
        {/* top bar */}
        <div className="flex h-11 items-center justify-between border-b border-line bg-raised/60 px-4">
          <div className="flex items-center gap-3">
            <span className="text-[0.8125rem] font-medium text-ink">Tender → Quote → Book</span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-micro text-ink-subtle">Live</span>
            </span>
          </div>
          <span className="text-micro text-ink-subtle tabular">247 events / hr</span>
        </div>

        <div className="flex">
          {/* left rail */}
          <div className="hidden w-[168px] shrink-0 flex-col border-r border-line py-2 sm:flex">
            {QUEUES.map((q) => (
              <div
                key={q.label}
                className={cn(
                  "mx-2 flex items-center gap-2 rounded-xs px-2 py-2",
                  q.active && "bg-accent-soft text-accent-ink",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "h-[5px] w-[5px] shrink-0 rounded-full",
                    q.active ? "bg-accent" : "bg-ink-subtle",
                  )}
                />
                <span className="flex-1 text-[0.8125rem]">{q.label}</span>
                <span
                  className={cn(
                    "tabular text-[0.8125rem]",
                    q.active ? "text-accent-ink" : "text-ink-subtle",
                  )}
                >
                  {q.count}
                </span>
              </div>
            ))}
          </div>

          {/* main canvas */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="p-4 sm:p-6">
              <svg
                viewBox="0 0 480 164"
                className="h-auto w-full"
                aria-hidden="true"
                focusable="false"
              >
                {CONNECTOR_PATHS.map((d, i) =>
                  reduced ? (
                    <path
                      key={d}
                      d={d}
                      fill="none"
                      stroke="var(--color-line)"
                      strokeWidth={1.25}
                      strokeLinecap="round"
                    />
                  ) : (
                    <motion.path
                      key={d}
                      d={d}
                      fill="none"
                      stroke="var(--color-line)"
                      strokeWidth={1.25}
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ),
                )}

                {/* slow traveling status dot — behind the stage boxes, only
                    visible while crossing the gaps between them */}
                {!reduced && (
                  <circle r={3.5} fill="var(--color-accent)">
                    <animateMotion
                      path={DOT_PATH}
                      dur="6s"
                      repeatCount="indefinite"
                      calcMode="linear"
                    />
                  </circle>
                )}

                {/* human review node — the human-in-the-loop beat */}
                <rect
                  x={170}
                  y={110}
                  width={140}
                  height={40}
                  rx={10}
                  fill="var(--color-accent-soft)"
                  stroke="var(--color-accent)"
                  strokeWidth={1.25}
                />
                <text
                  x={240}
                  y={134}
                  textAnchor="middle"
                  fontSize={12}
                  fontWeight={500}
                  fill="var(--color-accent-ink)"
                >
                  Human review
                </text>

                {/* pipeline stages */}
                {STAGES.map((s) => (
                  <g key={s.label}>
                    <rect
                      x={s.x}
                      y={STAGE_CY - STAGE_H / 2}
                      width={STAGE_W}
                      height={STAGE_H}
                      rx={10}
                      fill="var(--color-surface)"
                      stroke="var(--color-line)"
                      strokeWidth={1}
                    />
                    <text
                      x={s.x + STAGE_W / 2}
                      y={STAGE_CY + 4}
                      textAnchor="middle"
                      fontSize={12}
                      fill="var(--color-ink-muted)"
                    >
                      {s.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* bottom strip */}
            <div className="grid grid-cols-3 divide-x divide-line border-t border-line">
              {STATS.map((s) => (
                <div key={s.label} className="px-4 py-3 sm:px-6">
                  <p className="tabular text-[0.9375rem] font-semibold text-ink">{s.value}</p>
                  <p className="text-micro uppercase text-ink-subtle">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
