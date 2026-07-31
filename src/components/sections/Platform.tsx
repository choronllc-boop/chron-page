import { Calculator, FileInput, MessagesSquare, Radar, ReceiptText, type LucideIcon } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const capabilities = [
  {
    title: "Order & tender intake",
    body: "Parses EDI 204, email and PDF tenders into structured loads, and flags mismatches against the customer's contract before they hit your board.",
    icon: FileInput,
    span: "lg:col-span-4",
  },
  {
    title: "Quoting & margin control",
    body: "Prices spot and contract lanes against live market data, holding to the per-lane margin floors your team sets.",
    icon: Calculator,
    span: "lg:col-span-2",
  },
  {
    title: "Track & trace",
    body: "Runs check calls, ingests ELD and carrier updates, and posts status to the customer's portal before they ask.",
    icon: Radar,
    span: "lg:col-span-3",
  },
  {
    title: "Billing & exception clearing",
    body: "Reconciles invoices to rate cons and accessorials, and works short-pays and disputes through to closure.",
    icon: ReceiptText,
    span: "lg:col-span-3",
  },
  {
    title: "Customer response",
    body: "Drafts and sends replies in your voice across email and portal, escalating anything outside policy to a rep.",
    icon: MessagesSquare,
    span: "lg:col-span-6",
  },
] as const;

const tenderRows = [
  { lane: "CHI → ATL", rate: "$1,840", status: "Matched" },
  { lane: "DAL → PHX", rate: "$2,120", status: "Review" },
  { lane: "LAX → SEA", rate: "$1,395", status: "Matched" },
] as const;

const responseSteps = [
  { step: "01", label: "Read" },
  { step: "02", label: "Draft" },
  { step: "03", label: "Check policy" },
  { step: "04", label: "Send" },
] as const;

function IconTile({ Icon, accent }: { Icon: LucideIcon; accent?: boolean }) {
  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-xs bg-raised">
      <Icon size={18} className={accent ? "text-accent" : "text-ink"} aria-hidden="true" />
    </div>
  );
}

/** Inline "tender intake" illustration built from plain divs — no icon library shape. */
function TenderIllustration() {
  return (
    <div className="mt-6 flex flex-col gap-2" aria-hidden="true">
      {tenderRows.map((row) => (
        <div
          key={row.lane}
          className="flex items-center justify-between gap-4 rounded-xs border border-line bg-surface px-3.5 py-2.5"
        >
          <span className="text-micro font-medium text-ink-muted">{row.lane}</span>
          <span className="tabular text-micro text-ink">{row.rate}</span>
          <span
            className={cn(
              "rounded-pill px-2 py-0.5 text-micro",
              row.status === "Matched"
                ? "bg-accent-soft text-accent-ink"
                : "bg-raised text-ink-subtle",
            )}
          >
            {row.status}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Platform section — a 6-column bento, deliberately not a uniform 3x2 grid. */
export function Platform() {
  return (
    <Section id="platform">
      <SectionHeading
        eyebrow="The platform"
        title="One operating layer across the order lifecycle"
        description="Choron's agents share one model of your loads, lanes, carriers and customers, so work handed between intake, quoting, tracking and billing never gets re-keyed."
      />

      <div className="mt-14 grid gap-4 lg:grid-cols-6 lg:gap-5">
        {capabilities.map((capability, i) => {
          const isFeature = i === 0;
          const isWide = i === capabilities.length - 1;

          return (
            <Reveal key={capability.title} delay={i * 0.06} className={capability.span}>
              <Card interactive className={cn("h-full p-7 lg:p-8", isFeature && "lg:p-9")}>
                {isWide ? (
                  <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-[46ch]">
                      <IconTile Icon={capability.icon} />
                      <h3 className="mt-5 text-h3 font-semibold text-ink">{capability.title}</h3>
                      <p className="mt-2.5 text-body text-ink-muted">{capability.body}</p>
                    </div>
                    <ol className="flex flex-wrap gap-3 lg:flex-nowrap">
                      {responseSteps.map((s) => (
                        <li
                          key={s.step}
                          className="flex items-center gap-2 rounded-xs border border-line bg-raised px-3 py-2"
                        >
                          <span className="tabular text-micro text-ink-subtle">{s.step}</span>
                          <span className="text-micro text-ink">{s.label}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : (
                  <>
                    <IconTile Icon={capability.icon} accent={isFeature} />
                    <h3 className="mt-5 text-h3 font-semibold text-ink">{capability.title}</h3>
                    <p className="mt-2.5 text-body text-ink-muted">{capability.body}</p>
                    {isFeature ? <TenderIllustration /> : null}
                  </>
                )}
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
