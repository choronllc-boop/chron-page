import { Check, GitPullRequestArrow, History, ShieldCheck, X, type LucideIcon } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const controls: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ShieldCheck,
    title: "Policy bounds",
    description: "Set margin floors, approval thresholds and lane rules per customer.",
  },
  {
    icon: GitPullRequestArrow,
    title: "Escalation paths",
    description: "Anything ambiguous or out-of-policy lands in a person's queue with full context.",
  },
  {
    icon: History,
    title: "Full audit trail",
    description: "Every action is logged with its inputs and one-click reversible for 90 days.",
  },
];

const queueRows: {
  status: "Needs approval" | "Auto-approved" | "Escalated";
  tone: "accent" | "neutral";
  description: string;
  meta: string;
}[] = [
  {
    status: "Needs approval",
    tone: "accent",
    description: "Quote $2,840 · CHI → DAL · 4.1% under margin floor",
    meta: "Quoting agent · 2m ago",
  },
  {
    status: "Auto-approved",
    tone: "neutral",
    description: "Rate confirmation matched · load #48213 · within policy",
    meta: "Tender agent · 6m ago",
  },
  {
    status: "Escalated",
    tone: "neutral",
    description: "Detention dispute · carrier claims 3.5 hrs, BOL shows 2.1 hrs",
    meta: "Billing agent · 11m ago",
  },
];

/** Trust / reliability argument: policy bounds, escalation, audit — paired with a review-queue mock. */
export function HumanInTheLoop() {
  return (
    <Section id="reliability">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20 items-start">
        <Reveal>
          <SectionHeading
            eyebrow="Control & reliability"
            title="Autonomy you can bound, audit and reverse"
            description="Every action runs against policy you define. Anything outside it routes to a person, and every decision keeps the inputs, the reasoning and the reversal path."
          />
          <ul className="mt-10 flex flex-col gap-6">
            {controls.map((control) => (
              <li key={control.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xs bg-raised">
                  <control.icon size={16} className="text-ink" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium text-ink">{control.title}</p>
                  <p className="mt-1 text-body text-ink-muted">{control.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="rounded-card border border-line bg-surface shadow-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line bg-raised/60 px-5 py-3">
              <p className="text-[0.8125rem] font-medium text-ink">Review queue</p>
              <p className="text-micro tabular text-ink-subtle">3 awaiting · avg 4m</p>
            </div>

            <ul>
              {queueRows.map((row, i) => (
                <li key={row.description} className="border-b border-line px-5 py-4 last:border-b-0">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={
                        row.tone === "accent"
                          ? "rounded-pill border border-accent-line bg-accent-soft px-2 py-0.5 text-micro text-accent-ink"
                          : "rounded-pill border border-line bg-raised px-2 py-0.5 text-micro text-ink-subtle"
                      }
                    >
                      {row.status}
                    </span>
                    {i === 0 ? (
                      <span className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          title="Approve"
                          aria-label="Approve"
                          className="flex h-6 w-6 items-center justify-center rounded-xs text-ink-subtle transition-colors duration-200 hover:bg-raised hover:text-ink"
                        >
                          <Check size={13} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          title="Reject"
                          aria-label="Reject"
                          className="flex h-6 w-6 items-center justify-center rounded-xs text-ink-subtle transition-colors duration-200 hover:bg-raised hover:text-ink"
                        >
                          <X size={13} aria-hidden="true" />
                        </button>
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2.5 text-[0.8125rem] text-ink">{row.description}</p>
                  <p className="mt-1 text-micro text-ink-subtle">{row.meta}</p>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-5 py-3 text-micro text-ink-subtle">
              Every action reversible for 90 days
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
