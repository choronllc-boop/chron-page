import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, Compass, PlugZap, ShieldCheck, SlidersHorizontal, Waypoints, type LucideIcon } from "lucide-react";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Book a demo" };

const sessionCovers: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Compass,
    title: "Your lanes, mapped",
    body: "We load a sample of your lane and volume data ahead of the call.",
  },
  {
    icon: SlidersHorizontal,
    title: "Policy walkthrough",
    body: "See how margin floors, approval thresholds and escalation rules get configured.",
  },
  {
    icon: PlugZap,
    title: "Integration fit",
    body: "Review what a connection to your TMS and EDI trading partners looks like.",
  },
  {
    icon: Waypoints,
    title: "Rollout plan",
    body: "Leave with a scoped pilot plan and timeline, not a generic deck.",
  },
];

const trustRow: { icon: LucideIcon; label: string }[] = [
  { icon: ShieldCheck, label: "SOC 2 Type II" },
  { icon: PlugZap, label: "No TMS migration required" },
  { icon: CalendarClock, label: "30-day pilot available" },
];

const volumeOptions = ["Under 500", "500–2,000", "2,000–10,000", "10,000+"] as const;

const fieldClass =
  "w-full rounded-sm border border-line bg-surface px-3.5 h-11 text-body text-ink placeholder:text-ink-subtle transition-colors duration-200 focus-visible:border-accent";

export default function DemoPage() {
  return (
    <>
      <Section spacing="default" className="border-b border-line">
        <Eyebrow>Demo</Eyebrow>
        <h1 className="mt-5 max-w-[16ch] text-display font-semibold text-ink">
          See Choron on your own lanes.
        </h1>
        <p className="mt-5 max-w-[52ch] text-lead text-ink-muted">
          A working session with a solutions engineer, run against a sample of your own load and
          lane data — not a canned script.
        </p>
      </Section>

      <Section spacing="default">
        <div className="grid gap-16 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="max-w-[52ch] text-body text-ink-muted">
              45 minutes, scheduled with a solutions engineer who works logistics deployments daily.
              We&apos;ll ask for a sample of your lane and volume data beforehand so the session runs
              against numbers that look like yours, not a demo environment.
            </p>

            <h2 className="mt-12 text-h3 font-semibold text-ink">What the session covers</h2>
            <ul className="mt-6 flex flex-col gap-6">
              {sessionCovers.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xs bg-raised">
                    <item.icon size={18} className="text-ink" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium text-ink">{item.title}</p>
                    <p className="mt-1 text-body text-ink-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
              {trustRow.map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-micro text-ink-subtle">
                  <item.icon size={14} className="text-accent" aria-hidden="true" />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <Card className="p-8">
            <form action="/demo" className="flex flex-col gap-5">
              <div>
                <label htmlFor="work-email" className="mb-2 block text-micro font-medium text-ink">
                  Work email
                </label>
                <input id="work-email" name="email" type="email" required className={fieldClass} />
              </div>

              <div>
                <label htmlFor="full-name" className="mb-2 block text-micro font-medium text-ink">
                  Full name
                </label>
                <input id="full-name" name="name" type="text" required className={fieldClass} />
              </div>

              <div>
                <label htmlFor="company" className="mb-2 block text-micro font-medium text-ink">
                  Company
                </label>
                <input id="company" name="company" type="text" required className={fieldClass} />
              </div>

              <div>
                <label htmlFor="volume" className="mb-2 block text-micro font-medium text-ink">
                  Monthly load volume
                </label>
                <select id="volume" name="volume" className={fieldClass}>
                  {volumeOptions.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="context" className="mb-2 block text-micro font-medium text-ink">
                  What should we know before the call?
                </label>
                <textarea
                  id="context"
                  name="context"
                  rows={4}
                  className={cn(fieldClass, "h-auto min-h-[104px] py-3")}
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="mt-2 w-full">
                Request a session
              </Button>

              <p className="text-micro text-ink-subtle">
                By submitting, you agree to our{" "}
                <Link href="/legal/privacy" className="underline underline-offset-2 hover:text-ink">
                  privacy policy
                </Link>
                .
              </p>
            </form>
          </Card>
        </div>
      </Section>
    </>
  );
}
