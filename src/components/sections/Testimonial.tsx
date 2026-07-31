import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const metrics = [
  { value: "9", label: "Fewer ops FTEs hired this year" },
  { value: "38%", label: "Faster customer response time" },
  { value: "4.2K", label: "Check calls run per week" },
] as const;

/** Single quote band — one voice, not a card grid. */
export function Testimonial() {
  return (
    <Section>
      <Reveal>
        <div className="grid gap-12 rounded-card border border-line bg-surface p-10 shadow-card lg:grid-cols-[1.7fr_1fr] lg:p-16">
          <figure>
            <div aria-hidden="true" className="mb-6 h-0.5 w-10 bg-accent" />
            <blockquote className="text-h3 font-medium leading-[1.35] tracking-[-0.02em] text-ink lg:text-[1.75rem]">
              We handed Choron the check calls and the billing exceptions first, since that&rsquo;s
              where our reps lost the most time. It cleared the backlog without a new hire, and
              customers stopped waiting a day for an answer on a short-pay.
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-raised text-micro font-semibold text-ink"
              >
                DW
              </span>
              <span className="text-body text-ink-muted">
                <span className="font-semibold text-ink">Dana Whitfield</span> · SVP Operations ·
                Kestrel Logistics
              </span>
            </figcaption>
          </figure>

          <ul className="flex flex-col justify-center">
            {metrics.map((metric, i) => (
              <li
                key={metric.label}
                className={i === 0 ? "pt-0" : "border-t border-line pt-5"}
              >
                <p className="tabular text-h3 font-semibold text-ink">{metric.value}</p>
                <p className="mt-1 text-micro uppercase text-ink-subtle">{metric.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
