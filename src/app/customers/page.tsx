import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { customerLogos, CustomerWordmark } from "@/components/brand/CustomerLogos";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Customers",
  description:
    "Operations teams at brokerages, 3PLs and asset carriers run intake, quoting, tracking and billing exceptions on Choron. Case studies from Ridgeline Freight, Northbay 3PL and Cordova Transport.",
};

const resultMetrics = [
  { value: "68%", label: "Touchless tenders" },
  { value: "11 min", label: "Median quote turnaround" },
  { value: "$1.9M", label: "Short-pays recovered" },
  { value: "94%", label: "Tender acceptance rate" },
] as const;

const leadCaseStudy = {
  company: "Ridgeline Freight",
  tag: "Freight brokerage · 60 ops seats",
  quote:
    "Short-pay disputes used to sit in a shared inbox for a week before anyone touched them. Now the diff against the rate con is already drafted by the time a rep opens it.",
  metrics: [
    { value: "$1.9M", label: "Short-pays recovered" },
    { value: "9 days", label: "Avg. dispute cycle, down from 34" },
  ],
} as const;

const supportingCaseStudies = [
  {
    company: "Northbay 3PL",
    tag: "Third-party logistics · Invoice backlog",
    body: "Northbay came to Choron with a six-week invoice backlog and two open reconciliation roles they couldn't fill. Choron matched incoming invoices to rate cons and BOL/PODs automatically, surfacing only the exceptions that needed a human decision.",
    metric: { value: "6,200", label: "Invoices cleared in 90 days" },
  },
  {
    company: "Cordova Transport",
    tag: "Asset carrier · Check calls",
    body: "As an asset carrier running its own equipment, Cordova's dispatch team was losing hours a day to routine check calls. Choron now runs the scheduled calls itself, merging ELD pings with carrier feeds and escalating only true exceptions.",
    metric: { value: "62%", label: "Check calls resolved without a rep" },
  },
] as const;

const quotes = [
  {
    quote:
      "We handed Choron the check-call queue first, since that's where dispatch lost the most hours. It cleared without a new hire.",
    name: "Priya Nair",
    title: "Director of Dispatch",
    company: "Cordova Transport",
    tall: false,
  },
  {
    quote:
      "The first short-pay dispute Choron drafted had the rate con, the BOL and the invoice line already lined up side by side. Our reps went from re-building that packet by hand to just reading it, approving it, and sending it. That's most of what changed for us this year.",
    name: "Marcus Odell",
    title: "VP Operations",
    company: "Ridgeline Freight",
    tall: true,
  },
  {
    quote:
      "Six weeks of invoice backlog was gone inside a quarter, with two roles we never had to backfill.",
    name: "Elena Cho",
    title: "Controller",
    company: "Northbay 3PL",
    tall: false,
  },
] as const;

/** Hairline borders for the 4-metric strip: 2-col mobile, 4-col desktop. */
const metricBorder = [
  "border-r border-b lg:border-b-0 lg:border-r",
  "border-b lg:border-b-0 lg:border-r",
  "border-r border-b lg:border-b-0 lg:border-r",
  "",
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

export default function CustomersPage() {
  return (
    <>
      <Section spacing="default" className="border-b border-line">
        <Reveal>
          <Eyebrow>Customers</Eyebrow>
          <h1 className="mt-5 max-w-[16ch] text-display font-semibold text-ink">
            Operations teams running on Choron.
          </h1>
          <p className="mt-5 max-w-[52ch] text-lead text-ink-muted">
            Brokerages, 3PLs and asset carriers use Choron to run the operational workload
            behind freight, with the audit trail to show exactly what changed and why.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/demo">Book a demo</Button>
            <Button href="/platform" variant="secondary">
              See the platform
            </Button>
          </div>
        </Reveal>
      </Section>

      <Section spacing="tight">
        <Reveal>
          <div className="grid grid-cols-2 overflow-hidden rounded-card border border-line bg-surface lg:grid-cols-4">
            {resultMetrics.map((metric, i) => (
              <div key={metric.label} className={cn("border-line p-6 sm:p-8", metricBorder[i])}>
                <p className="tabular text-h2 font-semibold text-ink">{metric.value}</p>
                <p className="mt-2 text-micro uppercase text-ink-subtle">{metric.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section spacing="default">
        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <Card tone="surface" className="flex h-full flex-col p-10 lg:p-12">
              <span aria-hidden="true" className="mb-6 h-0.5 w-10 bg-accent" />
              <blockquote className="text-h3 font-medium leading-[1.35] tracking-[-0.02em] text-ink">
                {leadCaseStudy.quote}
              </blockquote>
              <p className="mt-6 text-body text-ink-muted">{leadCaseStudy.company}</p>
              <p className="text-micro uppercase text-ink-subtle">{leadCaseStudy.tag}</p>
              <div className="mt-auto grid grid-cols-2 gap-6 border-t border-line pt-6">
                {leadCaseStudy.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="tabular text-h3 font-semibold text-ink">{m.value}</p>
                    <p className="mt-1 text-body text-ink-muted">{m.label}</p>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-2">
            {supportingCaseStudies.map((study, i) => (
              <Reveal key={study.company} delay={(i + 1) * 0.06}>
                <Card tone="surface" className="flex h-full flex-col p-8">
                  <p className="tabular text-h3 font-semibold text-ink">{study.metric.value}</p>
                  <p className="mt-1 text-body text-ink-muted">{study.metric.label}</p>
                  <p className="mt-4 text-body text-ink-muted">{study.body}</p>
                  <p className="mt-auto pt-6 text-body font-medium text-ink">{study.company}</p>
                  <p className="text-micro uppercase text-ink-subtle">{study.tag}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section spacing="default" className="bg-raised">
        <Reveal>
          <Eyebrow>In their words</Eyebrow>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 0.06} className={cn(q.tall && "sm:col-span-2 lg:col-span-1")}>
              <Card tone="surface" className={cn("flex h-full flex-col p-8", q.tall && "lg:min-h-[22rem]")}>
                <blockquote className="text-body text-ink-muted">&ldquo;{q.quote}&rdquo;</blockquote>
                <div className="mt-6 flex items-center gap-3 pt-0">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-raised text-micro font-semibold text-ink"
                  >
                    {initials(q.name)}
                  </span>
                  <p className="text-body text-ink-muted">
                    <span className="font-semibold text-ink">{q.name}</span> · {q.title} ·{" "}
                    {q.company}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section spacing="tight" className="border-t border-line">
        <Reveal>
          <p className="text-micro uppercase text-ink-subtle">
            Trusted by operations teams at
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-5">
            {customerLogos.map((logo) => (
              <CustomerWordmark key={logo.name} logo={logo} />
            ))}
          </div>
        </Reveal>
      </Section>

      <FinalCta />
    </>
  );
}
