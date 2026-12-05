import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { DocsHeader, H2, InlineCode, Pager, Prose } from "@/components/docs/ui";
import { COMPONENT_DOCS } from "@/components/docs/components";
import { COMPONENT_SLUGS } from "@/components/docs/nav";

export const metadata = { title: "Introduction" };

export default function DocsIntro() {
  return (
    <article className="flex flex-col gap-10">
      <DocsHeader eyebrow="Getting started" title="Introduction">
        Cove is an open-source React design system, built in Figma and code side by side. It is a shadcn registry: the CLI copies each component into your
        project, so you own the code and can change anything.
      </DocsHeader>

      <section className="flex flex-col gap-3" aria-labelledby="status">
        <H2 id="status">Where it stands</H2>
        <Prose>
          <p>
            <Badge tone="brand" dot>
              v0.1
            </Badge>{" "}
            Five components, the token pipeline and the registry are done. About 18 components are planned for v1, in three more batches. APIs may still
            change before then.
          </p>
        </Prose>
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="what">
        <H2 id="what">What you get</H2>
        <Prose>
          <ul className="flex list-disc flex-col gap-1.5 pl-5">
            <li>
              <strong>Components</strong> on Radix primitives, styled with Tailwind CSS v4 and CSS variables.
            </li>
            <li>
              <strong>A theme</strong> of Ember and Stone tokens, light and dark, installed with every component.
            </li>
            <li>
              <strong>Squircle corners</strong> through the <InlineCode>squircle</InlineCode> utility, with round corners as the fallback.
            </li>
            <li>
              <strong>A Figma kit</strong> with the same variable names and component properties, coming to the Figma Community.
            </li>
          </ul>
        </Prose>
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="components">
        <H2 id="components">Components</H2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {COMPONENT_SLUGS.map((slug) => (
            <li key={slug}>
              <Link
                href={`/docs/components/${slug}`}
                className="squircle flex h-full flex-col gap-1 rounded-lg border border-line bg-surface px-4 py-3.5 outline-none hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-focus"
              >
                <span className="text-sm font-medium text-fg">{COMPONENT_DOCS[slug].title}</span>
                <span className="text-[13px] leading-[18px] text-fg-secondary">{COMPONENT_DOCS[slug].summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Pager href="/docs" />
    </article>
  );
}
