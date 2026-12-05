import { CodeBlock, DocsHeader, H2, InlineCode, Pager, Prose } from "@/components/docs/ui";

export const metadata = { title: "Installation" };

export default function Installation() {
  return (
    <article className="flex flex-col gap-10">
      <DocsHeader eyebrow="Getting started" title="Installation">
        Add Cove components to any React project that uses shadcn and Tailwind CSS v4. The Cove theme comes with the first component you add.
      </DocsHeader>

      <section className="flex flex-col gap-3" aria-labelledby="requirements">
        <H2 id="requirements">Requirements</H2>
        <Prose>
          <ul className="flex list-disc flex-col gap-1.5 pl-5">
            <li>A React project with Tailwind CSS v4: Next.js, Vite or Remix.</li>
            <li>Node.js 20.9 or newer.</li>
            <li>shadcn set up in the project. If it isn&apos;t, run the command below first.</li>
          </ul>
        </Prose>
        <CodeBlock code="npx shadcn@latest init" />
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="by-url">
        <H2 id="by-url">Add a component by URL</H2>
        <Prose>
          <p>Each component is a JSON file in the registry. Add one or several at once.</p>
        </Prose>
        <CodeBlock
          code={`npx shadcn@latest add https://cove.kainee.pro/r/button.json

# several at once
npx shadcn@latest add https://cove.kainee.pro/r/button.json https://cove.kainee.pro/r/switch.json`}
          copy="npx shadcn@latest add https://cove.kainee.pro/r/button.json"
        />
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="namespace">
        <H2 id="namespace">Or use the @cove namespace</H2>
        <Prose>
          <p>
            Register the registry once in <InlineCode>components.json</InlineCode>, then add components by name.
          </p>
        </Prose>
        <CodeBlock
          label="components.json"
          code={`{
  "registries": {
    "@cove": "https://cove.kainee.pro/r/{name}.json"
  }
}`}
        />
        <CodeBlock code="npx shadcn@latest add @cove/button @cove/input @cove/switch" />
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="notes">
        <H2 id="notes">Good to know</H2>
        <Prose>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>
              <strong>Fonts stay yours.</strong> The theme doesn&apos;t set fonts. If text shows up in a serif, add <InlineCode>font-sans</InlineCode> to your{" "}
              <InlineCode>&lt;body&gt;</InlineCode>.
            </li>
            <li>
              <strong>Replacing files.</strong> Add <InlineCode>--overwrite</InlineCode> to replace components you already have. &quot;Skipped, might be
              identical&quot; just means the file already holds Cove&apos;s code.
            </li>
            <li>
              <strong>Run it in the project folder.</strong> Outside a folder with a <InlineCode>package.json</InlineCode>, the CLI offers to create a new app
              instead.
            </li>
            <li>
              <strong>Radix comes along.</strong> Components bring the <InlineCode>radix-ui</InlineCode> package with them, which also works in projects set
              up with shadcn&apos;s Base UI option.
            </li>
            <li>
              <strong>Radius tokens.</strong> Cove&apos;s radius scale replaces Tailwind&apos;s <InlineCode>rounded-*</InlineCode> values in your project.
            </li>
          </ul>
        </Prose>
      </section>

      <Pager href="/docs/installation" />
    </article>
  );
}
