import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { COMPONENT_DOCS } from "@/components/docs/components";
import { COMPONENT_SLUGS, type ComponentSlug } from "@/components/docs/nav";
import { CodeBlock, DocsHeader, H2, InlineCode, Pager, Preview, Prose, PropsTable } from "@/components/docs/ui";

type Params = { params: Promise<{ name: string }> };

const isSlug = (name: string): name is ComponentSlug => (COMPONENT_SLUGS as readonly string[]).includes(name);

export function generateStaticParams() {
  return COMPONENT_SLUGS.map((name) => ({ name }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { name } = await params;
  return isSlug(name) ? { title: COMPONENT_DOCS[name].title, description: COMPONENT_DOCS[name].summary } : {};
}

export default async function ComponentPage({ params }: Params) {
  const { name } = await params;
  if (!isSlug(name)) notFound();
  const doc = COMPONENT_DOCS[name];
  const url = `https://cove.kainee.pro/r/${name}.json`;
  return (
    <article className="flex flex-col gap-10">
      <DocsHeader eyebrow="Components" title={doc.title}>
        {doc.summary}
      </DocsHeader>

      <section className="flex flex-col gap-3" aria-labelledby="preview">
        <H2 id="preview">Preview</H2>
        {doc.examples.map((example) => (
          <Preview key={example.label} label={example.label}>
            {example.node}
          </Preview>
        ))}
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="install">
        <H2 id="install">Install</H2>
        <CodeBlock code={`npx shadcn@latest add ${url}`} />
        <Prose>
          <p>
            Or, with the namespace registered: <InlineCode>npx shadcn@latest add @cove/{name}</InlineCode>. The Cove theme installs with it.
          </p>
        </Prose>
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="usage">
        <H2 id="usage">Usage</H2>
        <CodeBlock label={`${name}.tsx`} code={doc.usage} />
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="props">
        <H2 id="props">Props</H2>
        <Prose>
          <p>Built on {doc.builtOn}</p>
        </Prose>
        <PropsTable rows={doc.props} />
        {doc.propsNote ? (
          <Prose>
            <p>{doc.propsNote}</p>
          </Prose>
        ) : null}
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="accessibility">
        <H2 id="accessibility">Accessibility</H2>
        <Prose>
          <ul className="flex list-disc flex-col gap-1.5 pl-5">
            {doc.a11y.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Prose>
      </section>

      <Pager href={`/docs/components/${name}`} />
    </article>
  );
}
