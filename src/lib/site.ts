/** Single source of truth for routes + brand strings. Shared by Header, Footer and pages. */

export const site = {
  name: "Choron",
  tagline: "AI operations for logistics",
  ctaPrimary: { label: "Book a demo", href: "/demo" },
  ctaSecondary: { label: "See the platform", href: "/platform" },
} as const;

export const nav = [
  { label: "Platform", href: "/platform" },
  { label: "Customers", href: "/customers" },
  { label: "Resources", href: "/resources" },
  { label: "Pricing", href: "/pricing" },
] as const;

export const footerNav = [
  {
    title: "Product",
    links: [
      { label: "Platform overview", href: "/platform" },
      { label: "Order intake", href: "/platform#intake" },
      { label: "Quoting & pricing", href: "/platform#quoting" },
      { label: "Track & trace", href: "/platform#tracking" },
      { label: "Billing exceptions", href: "/platform#billing" },
      { label: "Integrations", href: "/platform#integrations" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company" },
      { label: "Customers", href: "/customers" },
      { label: "Careers", href: "/careers" },
      { label: "Newsroom", href: "/resources" },
      { label: "Contact", href: "/demo" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Library", href: "/resources" },
      { label: "Implementation guide", href: "/resources" },
      { label: "Security & trust", href: "/security" },
      { label: "Documentation", href: "/docs" },
      { label: "Status", href: "/status" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Subprocessors", href: "/legal/subprocessors" },
      { label: "DPA", href: "/legal/dpa" },
    ],
  },
] as const;
