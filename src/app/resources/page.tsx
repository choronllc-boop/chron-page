import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FinalCta } from "@/components/sections/FinalCta";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Resources" };

type Category = "Playbook" | "Benchmark" | "Guide" | "Customer story" | "Product";

const filters: (Category | "All")[] = ["All", "Playbook", "Benchmark", "Guide", "Customer story", "Product"];

const featured = {
  category: "Playbook" as Category,
  title: "Building a tender intake process that doesn't drop loads",
  excerpt:
    "How to structure EDI 204, email and PDF tenders into one queue, catch contract mismatches before they hit the board, and keep a clean audit trail from quote to rate confirmation.",
  date: "Jun 12, 2026",
  readTime: "11 min read",
};

const articles: {
  category: Category;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}[] = [
  {
    category: "Benchmark",
    title: "Setting margin floors that hold in a soft spot market",
    excerpt:
      "A method for setting per-lane margin floors from trailing cost data, and what to do when the board price falls under it.",
    date: "May 28, 2026",
    readTime: "7 min read",
  },
  {
    category: "Guide",
    title: "What clean detention billing documentation looks like",
    excerpt:
      "The check-in, check-out and BOL evidence carriers need to get detention paid without a dispute cycle.",
    date: "May 9, 2026",
    readTime: "6 min read",
  },
  {
    category: "Guide",
    title: "Reading EDI 214 signals before they become disputes",
    excerpt:
      "Status code patterns that predict a late delivery or a short-pay days before the POD comes back.",
    date: "Apr 22, 2026",
    readTime: "8 min read",
  },
  {
    category: "Customer story",
    title: "How a 40-truck carrier cut onboarding time from 9 days to 2",
    excerpt:
      "Insurance, W-9 and authority checks moved from a shared inbox to a queue with automatic follow-up.",
    date: "Apr 3, 2026",
    readTime: "5 min read",
  },
  {
    category: "Benchmark",
    title: "Spot market mix: when to lean on the board vs. contracted capacity",
    excerpt:
      "A lane-by-lane framework for deciding coverage mix as rates move, with thresholds instead of gut calls.",
    date: "Mar 19, 2026",
    readTime: "9 min read",
  },
  {
    category: "Product",
    title: "Dwell time across 40,000 dock appointments, and what's normal",
    excerpt:
      "Median and outlier dwell by facility type, with the appointment data that explains the long tail.",
    date: "Feb 27, 2026",
    readTime: "6 min read",
  },
];

function CategoryPill({ category }: { category: Category }) {
  return (
    <span className="inline-flex w-fit items-center rounded-pill border border-accent-line bg-accent-soft px-2.5 py-1 text-micro text-accent-ink">
      {category}
    </span>
  );
}

/** Abstract inline visual for the featured article — a lane/route diagram. */
function FeaturedVisual() {
  return (
    <svg
      viewBox="0 0 280 200"
      className="h-auto w-full max-w-[260px]"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M16 160 L96 92 L168 128 L264 40"
        fill="none"
        stroke="var(--color-line-strong)"
        strokeWidth="1.5"
      />
      <path d="M16 160 L96 92" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
      <circle cx="16" cy="160" r="5" fill="var(--color-line-strong)" />
      <circle cx="96" cy="92" r="5" fill="var(--color-accent)" />
      <circle cx="168" cy="128" r="5" fill="var(--color-line-strong)" />
      <circle cx="264" cy="40" r="5" fill="var(--color-line-strong)" />
      <line x1="16" y1="184" x2="264" y2="184" stroke="var(--color-line)" strokeWidth="1" />
      {[16, 60, 104, 148, 192, 236].map((x) => (
        <line key={x} x1={x} y1="180" x2={x} y2="188" stroke="var(--color-line-strong)" strokeWidth="1" />
      ))}
    </svg>
  );
}

/** Distinct abstract composition per article index, one accent element each. */
function ArticleVisual({ variant }: { variant: number }) {
  const common = { "aria-hidden": true as const, focusable: false as const, viewBox: "0 0 200 120" };

  switch (variant % 6) {
    case 0:
      return (
        <svg {...common} className="h-full w-full">
          {[20, 55, 90, 125, 160].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={90 - i * 12}
              width="18"
              height={30 + i * 12}
              fill={i === 2 ? "var(--color-accent)" : "var(--color-line-strong)"}
            />
          ))}
        </svg>
      );
    case 1:
      return (
        <svg {...common} className="h-full w-full">
          {Array.from({ length: 4 }).map((_, row) =>
            Array.from({ length: 6 }).map((_, col) => {
              const cx = 24 + col * 30;
              const cy = 24 + row * 24;
              const isAccent = row === 1 && col === 3;
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={cx}
                  cy={cy}
                  r={isAccent ? 4.5 : 3}
                  fill={isAccent ? "var(--color-accent)" : "var(--color-line-strong)"}
                />
              );
            }),
          )}
        </svg>
      );
    case 2:
      return (
        <svg {...common} className="h-full w-full">
          <circle cx="100" cy="60" r="46" fill="none" stroke="var(--color-line-strong)" strokeWidth="1.5" />
          <circle cx="100" cy="60" r="30" fill="none" stroke="var(--color-line-strong)" strokeWidth="1.5" />
          <circle cx="100" cy="60" r="14" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
        </svg>
      );
    case 3:
      return (
        <svg {...common} className="h-full w-full">
          <path
            d="M10 100 L50 100 L50 76 L90 76 L90 52 L130 52 L130 28 L190 28"
            fill="none"
            stroke="var(--color-line-strong)"
            strokeWidth="1.5"
          />
          <line x1="90" y1="76" x2="130" y2="52" stroke="var(--color-accent)" strokeWidth="2" />
        </svg>
      );
    case 4:
      return (
        <svg {...common} className="h-full w-full">
          <line x1="30" y1="30" x2="170" y2="90" stroke="var(--color-line-strong)" strokeWidth="1.5" />
          <line x1="30" y1="90" x2="170" y2="30" stroke="var(--color-line-strong)" strokeWidth="1.5" />
          <line x1="30" y1="90" x2="170" y2="90" stroke="var(--color-accent)" strokeWidth="2" />
          <circle cx="30" cy="30" r="4" fill="var(--color-line-strong)" />
          <circle cx="30" cy="90" r="4" fill="var(--color-accent)" />
          <circle cx="170" cy="30" r="4" fill="var(--color-line-strong)" />
          <circle cx="170" cy="90" r="4" fill="var(--color-accent)" />
        </svg>
      );
    default:
      return (
        <svg {...common} className="h-full w-full">
          <path
            d="M10 60 Q35 20 60 60 T110 60 T160 60 T200 60"
            fill="none"
            stroke="var(--color-line-strong)"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="60" r="4" fill="var(--color-accent)" />
        </svg>
      );
  }
}

export default function ResourcesPage() {
  return (
    <>
      <Section spacing="default" className="border-b border-line">
        <Eyebrow>Resources</Eyebrow>
        <h1 className="mt-5 max-w-[16ch] text-display font-semibold text-ink">
          Field notes from logistics operations.
        </h1>
        <p className="mt-5 max-w-[52ch] text-lead text-ink-muted">
          Playbooks, benchmarks and guides from teams running tender intake, quoting, tracking and
          billing through Choron.
        </p>

        <ul className="mt-9 flex flex-wrap gap-2.5">
          {filters.map((f, i) => (
            <li key={f}>
              <span
                className={cn(
                  "inline-flex items-center rounded-pill px-4 py-2 text-micro font-medium",
                  i === 0
                    ? "bg-ink text-white"
                    : "border border-line text-ink-muted transition-colors duration-200 hover:bg-raised",
                )}
              >
                {f}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section spacing="default">
        <Link href="/resources" className="group block">
          <Card interactive className="overflow-hidden">
            <div className="grid lg:grid-cols-[1.1fr_1fr]">
              <div className="flex items-center justify-center border-b border-line bg-raised p-10 lg:border-b-0 lg:border-r">
                <FeaturedVisual />
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 lg:p-10">
                <CategoryPill category={featured.category} />
                <h2 className="text-h2 font-semibold text-ink transition-colors duration-200 group-hover:text-accent">
                  {featured.title}
                </h2>
                <p className="max-w-[46ch] text-body text-ink-muted">{featured.excerpt}</p>
                <p className="tabular text-micro text-ink-subtle">
                  {featured.date} · {featured.readTime}
                </p>
              </div>
            </div>
          </Card>
        </Link>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {articles.map((article, i) => {
            const wide = i === 3;
            return (
              <Link
                key={article.title}
                href="/resources"
                className={cn("group block", wide && "lg:col-span-2")}
              >
                <Card interactive className="h-full p-6">
                  <div className={wide ? "flex items-center gap-6" : "flex flex-col gap-5"}>
                    <div
                      className={cn(
                        "shrink-0 overflow-hidden rounded-sm border border-line bg-raised",
                        wide ? "h-28 w-40 sm:w-48" : "h-32 w-full",
                      )}
                    >
                      <ArticleVisual variant={i} />
                    </div>
                    <div className="flex flex-col gap-3">
                      <CategoryPill category={article.category} />
                      <h3 className="text-h3 font-semibold text-ink transition-colors duration-200 group-hover:text-accent">
                        {article.title}
                      </h3>
                      <p className="line-clamp-2 text-body text-ink-muted">{article.excerpt}</p>
                      <p className="tabular text-micro text-ink-subtle">
                        {article.date} · {article.readTime}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
