import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section spacing="loose">
      <div className="flex flex-col items-center text-center">
        <p className="text-micro uppercase text-ink-subtle">404</p>
        <h1 className="mt-4 text-h2 font-semibold text-ink">That page isn&apos;t here.</h1>
        <p className="mt-4 max-w-[46ch] text-body text-ink-muted">
          The link may be out of date, or the page may have moved. Try the homepage, or browse the
          library of guides and benchmarks.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="primary">
            Back to home
          </Button>
          <Button href="/resources" variant="secondary">
            Browse resources
          </Button>
        </div>
      </div>
    </Section>
  );
}
