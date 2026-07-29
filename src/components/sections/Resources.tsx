import Link from "next/link";
import type { ReactElement } from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type Visual = "bars" | "lane" | "documents" | "gauge";

function BarsVisual() {
  return (
    <svg viewBox="0 0 64 40" className="h-full w-full" aria-hidden="true" focusable="false">
      <rect x="8" y="24" width="7" height="10" className="fill-line-strong" />
      <rect x="19" y="18" width="7" height="16" className="fill-line-strong" />
      <rect x="30" y="10" width="7" height="24" className="fill-line-strong" />
      <rect x="41" y="4" width="7" height="30" className="fill-accent" />
    </svg>
  );
}

function LaneVisual() {
  return (
    <svg viewBox="0 0 64 40" className="h-full w-full" aria-hidden="true" focusable="false">
      <path
        d="M10 30C22 30 20 12 32 12C44 12 42 26 54 26"
        fill="none"
        className="stroke-line-strong"
        strokeWidth="1.5"
      />
      <circle cx="10" cy="30" r="3" className="fill-surface stroke-line-strong" strokeWidth="1.5" />
      <circle cx="54" cy="26" r="3" className="fill-accent stroke-accent" strokeWidth="1.5" />
    </svg>
  );
}

function DocumentsVisual() {
  return (
    <svg viewBox="0 0 64 40" className="h-full w-full" aria-hidden="true" focusable="false">
      <rect x="16" y="6" width="28" height="20" rx="1.5" className="fill-surface stroke-line-strong" strokeWidth="1.5" />
      <rect x="12" y="12" width="28" height="20" rx="1.5" className="fill-surface stroke-line-strong" strokeWidth="1.5" />
      <rect x="8" y="18" width="28" height="20" rx="1.5" className="fill-surface stroke-accent" strokeWidth="1.5" />
      <path d="M13 25H31M13 30H26" className="stroke-line-strong" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function GaugeVisual() {
  return (
    <svg viewBox="0 0 64 40" className="h-full w-full" aria-hidden="true" focusable="false">
      <circle cx="32" cy="21" r="13" fill="none" className="stroke-line-strong" strokeWidth="1.5" />
      <path
        d="M32 8A13 13 0 0 1 43.3 27.5"
        fill="none"
        className="stroke-accent"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const visuals: Record<Visual, () => ReactElement> = {
  bars: BarsVisual,
  lane: LaneVisual,
  documents: DocumentsVisual,
  gauge: GaugeVisual,
};

const articles: {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  visual: Visual;
}[] = [
  {
    category: "Playbook",
    title: "What actually breaks when you automate tender intake",
    excerpt:
      "The failure modes rarely show up in the demo: malformed EDI 204s, duplicate tenders, and lanes with no rate history. A field guide to the edge cases that matter.",
    date: "Jan 2026",
    readTime: "8 min",
    visual: "lane",
  },
  {
    category: "Benchmark",
    title: "2026 spot-to-contract mix: what 400 brokerages reported",
    excerpt: "Contract share, spot volatility and tender acceptance rate across a full year of data.",
    date: "Feb 2026",
    readTime: "6 min",
    visual: "bars",
  },
  {
    category: "Guide",
    title: "Designing margin floors that survive a soft market",
    excerpt: "How to set per-lane thresholds that hold up when capacity loosens.",
    date: "Feb 2026",
    readTime: "5 min",
    visual: "gauge",
  },
  {
    category: "Customer story",
    title: "How Northbay 3PL cleared a 9,000-invoice backlog",
    excerpt: "Reconciliation, short-pay disputes and a headcount freeze.",
    date: "Mar 2026",
    readTime: "7 min",
    visual: "documents",
  },
];

const [feature, ...rest] = articles;

/** Field notes — one large feature article + three compact list rows. */
export function Resources() {
  const FeatureVisual = visuals[feature.visual];

  return (
    <Section>
      <div className="flex items-end justify-between gap-8">
        <SectionHeading
          eyebrow="Resources"
          title="Field notes from logistics operations"
          className="flex-1"
        />
        <div className="hidden sm:block">
          <Button variant="secondary" size="sm" href="/resources">
            View all
          </Button>
        </div>
      </div>

      <div className="mt-14 grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <Reveal as="article" className="lg:col-span-6">
          <Link href="/resources" className="group block">
            <div className="aspect-[16/10] overflow-hidden rounded-sm border border-line bg-raised p-8 transition-colors duration-200 group-hover:border-line-strong">
              <FeatureVisual />
            </div>
            <div className="mt-6 flex items-center gap-3">
              <span className="rounded-pill border border-line px-2 py-0.5 text-micro">
                {feature.category}
              </span>
              <span className="text-micro text-ink-subtle">
                {feature.date} · {feature.readTime}
              </span>
            </div>
            <h3 className="mt-3 text-h3 font-semibold text-ink transition-colors duration-200 group-hover:text-accent-ink">
              {feature.title}
            </h3>
            <p className="mt-3 max-w-[58ch] text-body text-ink-muted">{feature.excerpt}</p>
          </Link>
        </Reveal>

        <div className="flex flex-col lg:col-span-6">
          {rest.map((article, i) => {
            const ArticleVisual = visuals[article.visual];
            return (
              <Reveal
                key={article.title}
                as="article"
                delay={(i + 1) * 0.06}
                className={i < rest.length - 1 ? "border-b border-line pb-5" : undefined}
              >
                <Link href="/resources" className={`group flex gap-5 ${i > 0 ? "pt-5" : ""}`}>
                  <div className="h-16 w-[88px] shrink-0 overflow-hidden rounded-sm border border-line bg-raised p-3 transition-colors duration-200 group-hover:border-line-strong">
                    <ArticleVisual />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="rounded-pill border border-line px-2 py-0.5 text-micro">
                        {article.category}
                      </span>
                      <span className="text-micro text-ink-subtle">
                        {article.date} · {article.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 truncate text-[0.9375rem] font-medium text-ink transition-colors duration-200 group-hover:text-accent-ink">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>

    </Section>
  );
}
