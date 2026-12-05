export interface DocLink {
  href: string;
  title: string;
}

export const COMPONENT_SLUGS = ["button", "input", "checkbox", "switch", "badge"] as const;
export type ComponentSlug = (typeof COMPONENT_SLUGS)[number];

export const DOCS_NAV: { title: string; links: DocLink[] }[] = [
  {
    title: "Getting started",
    links: [
      { href: "/docs", title: "Introduction" },
      { href: "/docs/installation", title: "Installation" },
      { href: "/docs/theming", title: "Theming and tokens" },
    ],
  },
  {
    title: "Components",
    links: [
      { href: "/docs/components/button", title: "Button" },
      { href: "/docs/components/input", title: "Input" },
      { href: "/docs/components/checkbox", title: "Checkbox" },
      { href: "/docs/components/switch", title: "Switch" },
      { href: "/docs/components/badge", title: "Badge" },
    ],
  },
];

export const ALL_DOCS = DOCS_NAV.flatMap((group) => group.links);

export function neighbours(href: string) {
  const index = ALL_DOCS.findIndex((link) => link.href === href);
  return { prev: index > 0 ? ALL_DOCS[index - 1] : undefined, next: index >= 0 ? ALL_DOCS[index + 1] : undefined };
}
