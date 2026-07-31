import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { customerLogos, CustomerWordmark } from "@/components/brand/CustomerLogos";

const supportingMetrics = [
  {
    value: "62%",
    label: "of check calls resolved without a rep",
    attribution: "Northbay 3PL",
  },
  {
    value: "11 min",
    label: "median quote turnaround",
    attribution: "Cordova Transport",
  },
] as const;

/** The band directly under the hero — logo bar, then an asymmetric results grid. */
export function SocialProof() {
  return (
    <Section spacing="tight">
      <p className="text-center text-micro uppercase text-ink-subtle">
        Operating inside brokerages, 3PLs and asset carriers
      </p>

      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 text-ink-subtle">
        {customerLogos.map((logo, i) => (
          <li
            key={logo.name}
            className={i >= 4 ? "hidden sm:block" : undefined}
          >
            <CustomerWordmark
              logo={logo}
              className="opacity-70 transition-opacity hover:opacity-100"
            />
          </li>
        ))}
      </ul>

      <div className="mt-20 grid gap-5 lg:grid-cols-3">
        <Reveal delay={0} className="lg:col-span-2">
          <Card as="article" interactive className="flex h-full flex-col p-8 lg:p-10">
            <p className="text-h2 tabular font-semibold text-ink">$1.9M</p>
            <p className="mt-2 text-lead text-ink-muted">
              in short-pays recovered across 14 months
            </p>
            <p className="mt-5 max-w-[58ch] text-body text-ink-muted">
              Ridgeline moved invoice reconciliation and dispute follow-up onto Choron after a
              headcount freeze left aging short-pays unworked. Every mismatch is now matched
              against the rate confirmation and pursued to closure without a claims queue backing
              up.
            </p>
            <div className="mt-8 flex items-center gap-3 border-t border-line pt-6">
              <CustomerWordmark logo={customerLogos[0]} className="text-ink" />
              <span className="text-micro text-ink-subtle">VP, Revenue Operations</span>
            </div>
          </Card>
        </Reveal>

        <div className="flex flex-col gap-5">
          {supportingMetrics.map((metric, i) => (
            <Reveal key={metric.label} delay={(i + 1) * 0.06} className="flex flex-1">
              <Card interactive className="flex w-full flex-col justify-center p-6">
                <p className="text-h3 tabular font-semibold text-ink">{metric.value}</p>
                <p className="mt-1.5 text-body text-ink-muted">{metric.label}</p>
                <p className="mt-3 text-micro text-ink-subtle">{metric.attribution}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
