import { Button } from "@/components/ui/Button";

/**
 * Closing band — a flat 2D cargo-yard elevation drawing, full-bleed.
 * Coordinate space: 1 SVG unit ~= 1 CSS px at a 1440px viewport.
 * `preserveAspectRatio="xMidYMid slice"` inside a fixed-height wrapper means
 * the wrapper height (not the viewBox) drives the scale at every breakpoint,
 * so the drawing never shrinks — narrow viewports crop the sides while the
 * centered hero container and headline stay fully on screen.
 */

const VIEWBOX_W = 1440;
const VIEWBOX_H = 480;
const GROUND_Y = 400;

const LINE = "var(--color-line-strong)";

/** [x, width] pairs for the two bottom corner "castings" every real unit gets. */
const feet: Array<[number, number]> = [
  [17, 6],
  [69, 6], // crate
  [92, 6],
  [218, 6], // slatted container
  [362, 6],
  [494, 6], // dark container
  [502, 6],
  [934, 6], // hero container
  [962, 6],
  [1154, 6], // trailer / door unit
  [1182, 6], // partial container (right edge is off-canvas)
];

const slattedRibs = Array.from({ length: 11 }, (_, i) => 100 + i * 12);
const heroRibs = Array.from({ length: 22 }, (_, i) => 520 + i * 20);
const darkRibs = Array.from({ length: 9 }, (_, i) => 372 + i * 15);
const partialRibs = Array.from({ length: 6 }, (_, i) => 1200 + i * 18);

const pallets = [
  { y: 374 }, // bottom
  { y: 342 }, // middle
  { y: 310 }, // top
];

export function FinalCta() {
  return (
    <section aria-label="Get started" className="relative bg-paper">
      <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[480px]">
        <svg
          viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <pattern
              id="cta-hazard-hatch"
              patternUnits="userSpaceOnUse"
              width="6"
              height="6"
              patternTransform="rotate(45)"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke={LINE} strokeWidth="1.5" />
            </pattern>
          </defs>

          {/* ground line */}
          <line x1="0" y1={GROUND_Y} x2={VIEWBOX_W} y2={GROUND_Y} stroke={LINE} strokeWidth="1.25" />

          {/* corner-casting feet */}
          {feet.map(([x, w]) => (
            <rect key={x} x={x} y={GROUND_Y} width={w} height="4" fill={LINE} />
          ))}

          {/* 1. small low crate */}
          <rect x="15" y="350" width="60" height="50" fill="var(--color-surface)" stroke={LINE} strokeWidth="1.5" />
          <line x1="15" y1="362" x2="75" y2="362" stroke={LINE} strokeWidth="1.25" />

          {/* 2. slatted container — muted neutral, vertical ribs */}
          <rect x="90" y="250" width="140" height="150" fill="var(--color-raised)" stroke={LINE} strokeWidth="1.5" />
          {slattedRibs.map((x) => (
            <line key={x} x1={x} y1="250" x2={x} y2="400" stroke={LINE} strokeWidth="1" />
          ))}

          {/* 3. stack of wooden pallets — horizontal slats, gaps showing */}
          {pallets.map(({ y }) => (
            <g key={y}>
              <rect x="245" y={y} width="100" height="26" fill="var(--color-raised)" stroke={LINE} strokeWidth="1.25" />
              <line x1="245" y1={y + 7} x2="345" y2={y + 7} stroke={LINE} strokeWidth="0.75" opacity="0.6" />
              <line x1="245" y1={y + 13} x2="345" y2={y + 13} stroke={LINE} strokeWidth="0.75" opacity="0.6" />
              <line x1="245" y1={y + 19} x2="345" y2={y + 19} stroke={LINE} strokeWidth="0.75" opacity="0.6" />
            </g>
          ))}

          {/* 4. dark container — night tokens */}
          <rect
            x="360"
            y="170"
            width="140"
            height="230"
            fill="var(--color-night-raised)"
            stroke={LINE}
            strokeWidth="1.25"
          />
          {darkRibs.map((x) => (
            <line key={x} x1={x} y1="170" x2={x} y2="400" stroke="var(--color-night-line)" strokeWidth="1" />
          ))}

          {/* 5. hero container — the one saturated object */}
          <rect x="500" y="120" width="440" height="280" fill="var(--color-accent)" stroke={LINE} strokeWidth="1.25" />
          {heroRibs.map((x) => (
            <line
              key={x}
              x1={x}
              y1="120"
              x2={x}
              y2="400"
              stroke="var(--color-accent-ink)"
              strokeWidth="1"
              strokeOpacity="0.35"
            />
          ))}

          {/* 6. trailer / container-door unit — light neutral, two leaves */}
          <rect x="960" y="200" width="200" height="200" fill="var(--color-surface)" stroke={LINE} strokeWidth="1.25" />
          <line x1="1060" y1="200" x2="1060" y2="400" stroke={LINE} strokeWidth="1.25" />
          {/* lock rods */}
          <line x1="1040" y1="210" x2="1040" y2="390" stroke={LINE} strokeWidth="1.5" />
          <line x1="1080" y1="210" x2="1080" y2="390" stroke={LINE} strokeWidth="1.5" />
          <circle cx="1040" cy="300" r="3" fill={LINE} />
          <circle cx="1080" cy="300" r="3" fill={LINE} />
          {/* hinges */}
          {[220, 300, 380].map((y) => (
            <g key={y}>
              <rect x="960" y={y - 5} width="6" height="10" fill={LINE} />
              <rect x="1154" y={y - 5} width="6" height="10" fill={LINE} />
            </g>
          ))}
          {/* hazard-stripe panels (diagonal hatch, not red) */}
          <rect x="978" y="350" width="42" height="30" fill="url(#cta-hazard-hatch)" stroke={LINE} strokeWidth="1" />
          <rect x="1120" y="350" width="42" height="30" fill="url(#cta-hazard-hatch)" stroke={LINE} strokeWidth="1" />

          {/* 7. partial container, cropped by the viewport edge */}
          <rect x="1180" y="220" width="320" height="180" fill="var(--color-raised)" stroke={LINE} strokeWidth="1.5" />
          {partialRibs.map((x) => (
            <line key={x} x1={x} y1="220" x2={x} y2="400" stroke={LINE} strokeWidth="1" opacity="0.85" />
          ))}
        </svg>

        {/* headline + CTA painted on the hero container's face */}
        <div
          className="absolute inset-x-0 flex flex-col items-center justify-center gap-4 px-6 text-center"
          style={{ top: "25%", bottom: "16.6667%" }}
        >
          <h2 className="max-w-[290px] text-h2 font-semibold text-white sm:max-w-[400px] lg:max-w-[500px]">
            Put your operation on Choron.
          </h2>
          <Button variant="onNight" size="lg" href="/demo">
            Book a demo
          </Button>
          <p className="text-micro text-white/70">30-day pilot · No TMS migration required</p>
        </div>
      </div>
    </section>
  );
}
