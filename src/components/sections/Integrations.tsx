import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { integrations, IntegrationMark } from "@/components/brand/IntegrationMarks";
import { cn } from "@/lib/cn";

const cellClass =
  "flex items-center gap-3 border-t border-l border-line px-6 py-7 text-[0.875rem] text-ink-muted transition-colors duration-200 hover:bg-raised/60 hover:text-ink";

/** Systems Choron syncs with — a bordered matrix, not a card grid. */
export function Integrations() {
  return (
    <Section id="integrations">
      <SectionHeading
        eyebrow="Integrations"
        title="Choron works inside the systems you already run"
        description="Bi-directional sync with your TMS, visibility providers, accounting and inbox. No rip-and-replace, no parallel system of record."
        align="center"
      />

      <Reveal delay={0.06} className="mt-14">
        <div className="rounded-card border border-line bg-surface overflow-hidden">
          <div className="grid -mt-px -ml-px grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {integrations.map((integration) => (
              <div key={integration.name} className={cellClass}>
                <IntegrationMark integration={integration} />
              </div>
            ))}
            <Link href="/platform#integrations" className={cn(cellClass, "font-medium text-accent")}>
              View all 40+ →
            </Link>
          </div>
        </div>
      </Reveal>

      <p className="mt-8 text-center text-body text-ink-muted">
        Need something custom? Choron ships a REST API and webhooks.{" "}
        <Link
          href="/docs"
          className="text-ink underline underline-offset-4 decoration-line-strong hover:decoration-ink"
        >
          Read the docs
        </Link>
      </p>
    </Section>
  );
}
