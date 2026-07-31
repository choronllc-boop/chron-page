import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  ShieldCheck,
  Globe,
  KeyRound,
  Ban,
  ArrowRight,
  CircleDot,
} from "lucide-react";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "The operating layer for freight execution: order intake, quoting, track-and-trace and billing exceptions, with a security architecture built for enterprise carriers and brokerages.",
};

const stages = [
  { num: "01", name: "Intake", desc: "Tenders parsed from EDI, email, PDF." },
  { num: "02", name: "Quote", desc: "Lanes priced against margin floors." },
  { num: "03", name: "Book", desc: "Carriers confirmed, rate cons issued." },
  { num: "04", name: "Track", desc: "Check calls and ELD feeds merged." },
  { num: "05", name: "Bill", desc: "Invoices reconciled, short-pays worked." },
] as const;

/** Hairline borders that read correctly at 2-col mobile and 5-col desktop. */
const stageBorder = [
  "border-r border-b lg:border-b-0",
  "border-b lg:border-b-0 lg:border-r",
  "border-r border-b lg:border-b-0",
  "border-b lg:border-b-0 lg:border-r",
  "col-span-2 lg:col-span-1",
];

type DeepDive = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  points: readonly string[];
  reversed: boolean;
};

const deepDives: readonly DeepDive[] = [
  {
    id: "intake",
    eyebrow: "Order intake",
    title: "Every tender lands the same way, parsed, not re-typed.",
    body: "EDI 204 tenders, inbox forwards and PDF rate requests all resolve to one normalized load object before an ops rep ever sees it. Fields are extracted, validated against customer profiles and routed to the right queue automatically.",
    points: [
      "EDI 204, email and PDF tenders parsed on arrival",
      "Missing accessorials and stop data flagged before booking",
      "Duplicate and stale tenders suppressed automatically",
    ],
    reversed: false,
  },
  {
    id: "quoting",
    eyebrow: "Quoting & pricing",
    title: "Lane pricing with a floor that never gets typed around.",
    body: "Quotes are priced off live lane history and current market data, then checked against a hard margin floor per lane before they ever reach a customer. A rep can override, but never below the floor.",
    points: [
      "Quote requests answered in under 90 seconds",
      "Margin floors enforced per lane, not per rep",
      "Full quote history retained for renegotiation",
    ],
    reversed: true,
  },
  {
    id: "tracking",
    eyebrow: "Track & trace",
    title: "Check calls that run themselves, until they shouldn't.",
    body: "Choron runs scheduled check calls, ingests ELD pings and carrier portal feeds, and only escalates to a rep when a shipment is off plan. Customers see live status without a phone call.",
    points: [
      "62% of check calls resolved without a rep",
      "ELD and carrier feed data merged into one timeline",
      "Dwell and OTIF exceptions escalated automatically",
    ],
    reversed: false,
  },
  {
    id: "billing",
    eyebrow: "Billing exceptions",
    title: "Invoices reconciled to the rate con, not to a hunch.",
    body: "Every carrier invoice is matched line by line against its rate confirmation and BOL/POD. Mismatches become a structured dispute with the diff attached, ready for a rep to approve or contest.",
    points: [
      "Invoices reconciled to rate cons automatically",
      "Short-pay disputes drafted with the diff attached",
      "$1.9M in short-pays recovered across live accounts",
    ],
    reversed: true,
  },
];

const securityItems = [
  {
    icon: ShieldCheck,
    title: "SOC 2 Type II",
    desc: "Independently audited annually, report available under NDA.",
  },
  {
    icon: Globe,
    title: "Data residency",
    desc: "US and EU hosting regions, data does not cross regions.",
  },
  {
    icon: KeyRound,
    title: "SSO / SCIM",
    desc: "SAML SSO and SCIM provisioning for every workspace.",
  },
  {
    icon: Ban,
    title: "No training on your data",
    desc: "Customer data is never used to train shared models.",
  },
];

function IntakeVisual() {
  const rows = [
    { source: "EDI 204", ref: "TND-88213", status: "Parsed" },
    { source: "Email", ref: "TND-88214", status: "Parsed" },
    { source: "PDF", ref: "TND-88215", status: "Review" },
    { source: "EDI 204", ref: "TND-88216", status: "Parsed" },
  ];
  return (
    <div className="rounded-card border border-line bg-surface p-6 shadow-card">
      <p className="mb-4 text-micro uppercase text-ink-subtle">Tender queue</p>
      <ul className="flex flex-col">
        {rows.map((row, i) => (
          <li
            key={row.ref}
            className={cn(
              "flex items-center justify-between gap-3 py-3",
              i !== 0 && "border-t border-line",
            )}
          >
            <span className="text-body font-medium text-ink">{row.source}</span>
            <span className="tabular text-body text-ink-muted">{row.ref}</span>
            <span
              className={cn(
                "rounded-pill px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-wide",
                row.status === "Parsed"
                  ? "bg-accent-soft text-accent-ink"
                  : "bg-raised text-ink-subtle",
              )}
            >
              {row.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuotingVisual() {
  const lanes = [
    { lane: "ATL → DAL", market: "$1,840", floor: "$1,620", quoted: "$1,780" },
    { lane: "CHI → PHX", market: "$2,110", floor: "$1,950", quoted: "$2,050" },
    { lane: "LAX → SEA", market: "$1,340", floor: "$1,190", quoted: "$1,290" },
  ];
  return (
    <div className="rounded-card border border-line bg-surface p-6 shadow-card">
      <p className="mb-4 text-micro uppercase text-ink-subtle">Lane pricing</p>
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="text-micro uppercase text-ink-subtle">
            <th className="pb-2 font-medium">Lane</th>
            <th className="pb-2 font-medium">Market</th>
            <th className="pb-2 font-medium">Floor</th>
            <th className="pb-2 font-medium text-accent-ink">Quoted</th>
          </tr>
        </thead>
        <tbody>
          {lanes.map((row) => (
            <tr key={row.lane} className="border-t border-line">
              <td className="py-2.5 text-body text-ink">{row.lane}</td>
              <td className="tabular py-2.5 text-body text-ink-muted">{row.market}</td>
              <td className="tabular py-2.5 text-body text-ink-muted">{row.floor}</td>
              <td className="tabular py-2.5 text-body font-semibold text-accent-ink">
                {row.quoted}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TrackingVisual() {
  const steps = [
    { label: "Dispatched", done: true },
    { label: "In transit", done: true },
    { label: "At delivery", done: false },
    { label: "POD received", done: false },
  ];
  return (
    <div className="rounded-card border border-line bg-surface p-6 shadow-card">
      <p className="mb-6 text-micro uppercase text-ink-subtle">Shipment TND-88213</p>
      <ol className="flex items-center">
        {steps.map((step, i) => (
          <li key={step.label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border",
                  step.done
                    ? "border-accent bg-accent text-white"
                    : "border-line-strong bg-surface text-transparent",
                )}
              >
                {step.done ? <Check size={13} /> : <CircleDot size={10} />}
              </span>
              <span className="max-w-[9ch] text-center text-[0.6875rem] leading-tight text-ink-subtle">
                {step.label}
              </span>
            </div>
            {i !== steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={cn("mx-1 mb-5 h-px flex-1", step.done ? "bg-accent" : "bg-line")}
              />
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function BillingVisual() {
  return (
    <div className="rounded-card border border-line bg-surface p-6 shadow-card">
      <p className="mb-4 text-micro uppercase text-ink-subtle">Reconciliation</p>
      <div className="grid grid-cols-2 divide-x divide-line rounded-sm border border-line text-body">
        <div className="p-4">
          <p className="mb-2 text-[0.6875rem] uppercase text-ink-subtle">Rate con</p>
          <p className="text-ink-muted">Linehaul</p>
          <p className="tabular text-ink">$1,780.00</p>
          <p className="mt-2 text-ink-muted">Detention</p>
          <p className="tabular text-ink">$0.00</p>
        </div>
        <div className="bg-accent-soft p-4">
          <p className="mb-2 text-[0.6875rem] uppercase text-accent-ink">Invoice</p>
          <p className="text-ink-muted">Linehaul</p>
          <p className="tabular text-ink">$1,780.00</p>
          <p className="mt-2 text-ink-muted">Detention</p>
          <p className="tabular font-semibold text-accent-ink">+$150.00</p>
        </div>
      </div>
      <p className="mt-4 text-body text-ink-muted">
        Short-pay diff: <span className="tabular font-medium text-ink">$150.00</span> flagged,
        dispute drafted.
      </p>
    </div>
  );
}

const visuals = {
  intake: IntakeVisual,
  quoting: QuotingVisual,
  tracking: TrackingVisual,
  billing: BillingVisual,
} as const;

export default function PlatformPage() {
  return (
    <>
      <Section spacing="default" className="border-b border-line">
        <Reveal>
          <Eyebrow>Platform</Eyebrow>
          <h1 className="mt-5 max-w-[16ch] text-display font-semibold text-ink">
            The operating layer for freight execution.
          </h1>
          <p className="mt-5 max-w-[52ch] text-lead text-ink-muted">
            Choron runs intake, quoting, tracking and billing as one connected system, with
            audit trails and human review built into every action a rep would otherwise take by
            hand.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/demo">Book a demo</Button>
            <Button href="/customers" variant="secondary">
              See customer results
            </Button>
          </div>
        </Reveal>
      </Section>

      <Section spacing="tight">
        <Reveal>
          <div className="grid grid-cols-2 overflow-hidden rounded-card border border-line bg-surface lg:grid-cols-5">
            {stages.map((stage, i) => (
              <div key={stage.num} className={cn("border-line p-6 sm:p-7", stageBorder[i])}>
                <p className="text-micro uppercase text-ink-subtle">{stage.name}</p>
                <p className="tabular mt-3 text-h3 font-semibold text-ink">{stage.num}</p>
                <p className="mt-2 text-body text-ink-muted">{stage.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {deepDives.map((block, i) => {
        const Visual = visuals[block.id as keyof typeof visuals];
        return (
          <Section key={block.id} id={block.id} spacing="default">
            <Reveal delay={i * 0.06}>
              <div className="grid items-center gap-14 lg:grid-cols-2">
                <div className={cn(block.reversed && "lg:order-2")}>
                  <Eyebrow>{block.eyebrow}</Eyebrow>
                  <h2 className="mt-5 text-h2 font-semibold text-ink">{block.title}</h2>
                  <p className="mt-5 text-body text-ink-muted">{block.body}</p>
                  <ul className="mt-6 flex flex-col gap-3">
                    {block.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                        <span className="text-body text-ink-muted">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={cn(block.reversed && "lg:order-1")}>
                  <Visual />
                </div>
              </div>
            </Reveal>
          </Section>
        );
      })}

      <Section spacing="default" className="bg-raised">
        <Reveal>
          <Eyebrow>Security & architecture</Eyebrow>
          <h2 className="mt-5 max-w-[24ch] text-h2 font-semibold text-ink">
            Built for the compliance bar enterprise carriers hold us to.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-[1.4fr_1fr] sm:grid-rows-2">
            {securityItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-surface p-7 sm:p-8">
                  <Icon size={20} className="text-accent" aria-hidden="true" />
                  <p className="mt-4 text-body font-semibold text-ink">{item.title}</p>
                  <p className="mt-1.5 text-body text-ink-muted">{item.desc}</p>
                </div>
              );
            })}
          </div>
          <Link
            href="/security"
            className="mt-6 inline-flex items-center gap-1.5 text-body font-medium text-accent transition-colors duration-200 hover:text-accent-hover"
          >
            Read the security overview
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Reveal>
      </Section>

      <FinalCta />
    </>
  );
}
