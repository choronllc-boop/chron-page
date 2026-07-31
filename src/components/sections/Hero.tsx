import { ArrowRight, ArrowUpRight } from "lucide-react";
import { OperationsDiagram } from "@/components/hero/OperationsDiagram";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <Section spacing="loose" className="relative overflow-hidden pb-16 sm:pb-20 lg:pb-24">
      <div
        aria-hidden
        className="grid-hairline pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 65% at 50% 0%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 65% at 50% 0%, black 30%, transparent 75%)",
        }}
      />

      <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-12">
        <div className="flex flex-col gap-6">
          {/* No Reveal above the fold — the hero is the first thing on screen
              and should simply be there, fully rendered, on load. */}
          <a
            href="/resources"
            className="inline-flex w-fit items-center gap-1.5 rounded-pill border border-line bg-surface px-3 py-1 text-micro text-ink-muted transition-colors duration-200 hover:border-line-strong"
          >
            NEW · Autonomous quoting for spot freight
            <ArrowRight aria-hidden size={12} className="text-accent" />
          </a>

          <h1 className="text-display font-semibold text-ink">
            Run your freight operation at machine speed.
          </h1>

          <p className="max-w-[46ch] text-lead text-ink-muted">
            Choron&apos;s agents work inside the TMS and inbox your team already uses — reading
            tenders, quoting lanes, running check calls, and clearing billing exceptions. Every
            action is logged and reversible, so ops keeps full control.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" href={site.ctaPrimary.href}>
              {site.ctaPrimary.label}
            </Button>
            <Button variant="secondary" size="lg" href={site.ctaSecondary.href}>
              {site.ctaSecondary.label}
              <ArrowUpRight aria-hidden size={16} />
            </Button>
          </div>

          <p className="text-[0.8125rem] text-ink-subtle">
            <span>SOC 2 Type II</span> <span aria-hidden>·</span>{" "}
            <span>Deploys against your existing TMS</span> <span aria-hidden>·</span>{" "}
            <span>Live in 30 days</span>
          </p>
        </div>

        <div>
          <OperationsDiagram />
        </div>
      </div>
    </Section>
  );
}
