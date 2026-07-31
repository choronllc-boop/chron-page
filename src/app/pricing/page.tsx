import type { Metadata } from "next";
import { Check, ChevronDown, Minus } from "lucide-react";
import { Section, Eyebrow, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/sections/FinalCta";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Pricing" };

const plans: {
  name: string;
  priceNote?: string;
  price: string;
  period?: string;
  tagline: string;
  ctaLabel: string;
  features: string[];
}[] = [
  {
    name: "Core",
    priceNote: "from",
    price: "$297",
    period: "/mo",
    tagline: "One workflow, tuned to a single desk.",
    ctaLabel: "Book a demo",
    features: [
      "One operating workflow — intake, quoting, tracking or billing",
      "Up to 500 loads / mo",
      "Standard TMS integration",
      "Email and portal support",
      "Audit trail, 90-day retention",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    tagline: "Full lifecycle across the operation, on your infrastructure.",
    ctaLabel: "Talk to sales",
    features: [
      "Full order lifecycle, unlimited workflows",
      "Unlimited loads / mo",
      "SSO and role-based access control",
      "Dedicated environment and data residency controls",
      "Custom SLAs, EDI trading partners and integrations",
      "Named solutions architect and quarterly reviews",
    ],
  },
];

type CellValue = string | boolean;

const compareRows: { label: string; core: CellValue; enterprise: CellValue }[] = [
  { label: "Loads per month", core: "Up to 500", enterprise: "Unlimited" },
  { label: "Workflows included", core: "1", enterprise: "Unlimited" },
  { label: "TMS integration", core: "Standard", enterprise: "Standard + custom" },
  { label: "Single sign-on", core: false, enterprise: true },
  { label: "Role-based access control", core: false, enterprise: true },
  { label: "Dedicated environment", core: false, enterprise: true },
  { label: "Data residency controls", core: false, enterprise: true },
  { label: "Custom SLAs", core: false, enterprise: true },
  { label: "Audit trail retention", core: "90 days", enterprise: "Custom" },
  { label: "Support response", core: "Next business day", enterprise: "Dedicated line" },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "What happens if we go over our monthly load volume?",
    a: "Core is metered to 500 loads/mo. Overage is billed per load at the rate in your order form, or we can move you onto an Enterprise agreement before the next cycle — whichever your team prefers.",
  },
  {
    q: "How long does implementation take?",
    a: "Most Core deployments go live in 2–3 weeks. Enterprise rollouts, with SSO and multiple workflows, typically run 4–6 weeks. Your implementation lead sets a firm date after the kickoff call.",
  },
  {
    q: "Which TMS platforms do you support?",
    a: "Standard connectors cover the major TMS platforms used by brokers and 3PLs. If yours isn't on the list, our integration team scopes a custom connection during onboarding.",
  },
  {
    q: "How is our data handled?",
    a: "Choron is SOC 2 Type II audited. Data is encrypted in transit and at rest, and Enterprise plans can specify a data residency region.",
  },
  {
    q: "Do you offer a pilot?",
    a: "Yes. Core plans include a 30-day pilot against a live lane before you sign a full term, with a shared exit criteria set upfront.",
  },
];

function CompareCell({ value }: { value: CellValue }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex items-center">
        <Check size={16} className="text-accent" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    ) : (
      <span className="inline-flex items-center">
        <Minus size={16} className="text-ink-subtle" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className="tabular text-body text-ink">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <Section spacing="default" className="border-b border-line">
        <Eyebrow>Pricing</Eyebrow>
        <h1 className="mt-5 max-w-[16ch] text-display font-semibold text-ink">
          Pricing that tracks the work, not the seats.
        </h1>
        <p className="mt-5 max-w-[52ch] text-lead text-ink-muted">
          Plans scale with load volume and workflow scope — never with headcount. Every tier includes
          the audit trail and policy controls behind every automated action.
        </p>
      </Section>

      <Section spacing="default">
        <div className="mx-auto grid max-w-[900px] gap-5 lg:grid-cols-2 lg:items-start lg:gap-6">
          {plans.map((plan) => {
            const isFeatured = plan.name === "Core";
            return (
              <div
                key={plan.name}
                className={cn(
                  "flex flex-col rounded-card border bg-surface p-8 lg:p-9",
                  isFeatured
                    ? "border-ink/15 shadow-lift lg:-mt-4 lg:mb-4"
                    : "border-line shadow-card",
                )}
              >
                {isFeatured ? (
                  <span className="mb-5 inline-flex w-fit items-center rounded-pill bg-accent px-3 py-1 text-micro font-medium text-white">
                    Most teams start here
                  </span>
                ) : null}
                <p className="text-h3 font-semibold text-ink">{plan.name}</p>
                <p className="mt-4 flex items-baseline gap-1.5">
                  {plan.priceNote ? (
                    <span className="text-micro text-ink-subtle">{plan.priceNote}</span>
                  ) : null}
                  <span className="tabular text-h2 font-semibold text-ink">{plan.price}</span>
                  {plan.period ? <span className="text-body text-ink-subtle">{plan.period}</span> : null}
                </p>
                <p className="mt-3 text-body text-ink-muted">{plan.tagline}</p>

                <Button
                  href="/demo"
                  variant={isFeatured ? "primary" : "secondary"}
                  className="mt-7 w-full"
                >
                  {plan.ctaLabel}
                </Button>

                <ul className="mt-8 flex flex-col gap-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      <span className="text-body text-ink-muted">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      <Section spacing="tight">
        <SectionHeading
          eyebrow="Compare plans"
          title="Every plan, side by side"
          description="The full feature and capacity breakdown across Core and Enterprise."
        />

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <caption className="sr-only">Feature comparison across Core and Enterprise plans</caption>
            <thead>
              <tr className="border-b border-line-strong">
                <th scope="col" className="py-4 pr-4 text-micro font-medium uppercase text-ink-subtle">
                  Feature
                </th>
                <th scope="col" className="px-4 py-4 text-micro font-medium uppercase text-ink-subtle">
                  Core
                </th>
                <th scope="col" className="px-4 py-4 text-micro font-medium uppercase text-ink-subtle">
                  Enterprise
                </th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.label} className="border-b border-line">
                  <th scope="row" className="py-4 pr-4 text-body font-normal text-ink">
                    {row.label}
                  </th>
                  <td className="px-4 py-4">
                    <CompareCell value={row.core} />
                  </td>
                  <td className="px-4 py-4">
                    <CompareCell value={row.enterprise} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section spacing="tight">
        <SectionHeading eyebrow="FAQ" title="Common questions" />

        <div className="mt-6 border-t border-line">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-b border-line py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink">
                {faq.q}
                <ChevronDown
                  size={18}
                  className="shrink-0 text-ink-subtle transition-transform duration-200 [details[open]_&]:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 max-w-[68ch] text-body text-ink-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
