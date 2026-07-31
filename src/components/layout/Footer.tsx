import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/brand/Logo";
import { footerNav } from "@/lib/site";

const trustPills = ["SOC 2 Type II", "GDPR"];

export function Footer() {
  return (
    <footer className="bg-night text-night-muted">
      <Container className="pb-10 pt-20 lg:pt-24">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="col-span-2 flex flex-col gap-5 lg:col-span-1">
            <Logo tone="night" />
            <p className="max-w-[26ch] text-[0.875rem] leading-relaxed text-night-muted">
              The operational layer for freight brokers and 3PLs. Quoting, tracking and billing,
              run with audit trails on every action.
            </p>
            <div className="flex flex-wrap gap-2">
              {trustPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-pill border border-night-line px-3 py-1 text-micro uppercase tracking-[0.08em] text-night-muted"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {footerNav.map((column) => (
            <div key={column.title} className="flex flex-col gap-4">
              <h3 className="text-micro font-medium uppercase tracking-[0.08em] text-night-ink/70">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[0.875rem] text-night-muted transition-colors duration-200 hover:text-night-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-night-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-micro text-night-muted">© 2026 Choron Systems, Inc.</p>
          <Link
            href="/status"
            className="inline-flex items-center gap-2 text-micro text-night-muted transition-colors duration-200 hover:text-night-ink"
          >
            All systems operational
          </Link>
        </div>
      </Container>
    </footer>
  );
}
