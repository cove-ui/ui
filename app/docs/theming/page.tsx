import tokens from "@/registry/cove/tokens.json";
import { CodeBlock, DocsHeader, H2, InlineCode, Pager, Prose } from "@/components/docs/ui";

export const metadata = { title: "Theming and tokens" };

const utility = (name: string) =>
  name === "focus" ? "outline-focus" : name === "icon" || name === "on-brand" || name.startsWith("fg") || name.endsWith("-fg") ? `text-${name}` : name.startsWith("line") ? `border-${name}` : `bg-${name}`;

const resolve = (value: string) => {
  const [ramp, step] = value.split(".");
  const primitives = tokens.primitives as Record<string, Record<string, string>>;
  return primitives[ramp!]?.[step!] ?? value;
};

function Swatch({ hex }: { hex: string }) {
  return <span aria-hidden className="squircle inline-block size-4 shrink-0 rounded-[5px] border border-line-strong align-middle" style={{ backgroundColor: hex }} />;
}

export default function Theming() {
  const semantic = Object.entries(tokens.semantic);
  return (
    <article className="flex flex-col gap-10">
      <DocsHeader eyebrow="Getting started" title="Theming and tokens">
        Every colour, radius and shadow lives in one file, <InlineCode>tokens.json</InlineCode>. It generates the CSS this site uses and the{" "}
        <InlineCode>theme</InlineCode> item that installs into your project.
      </DocsHeader>

      <section className="flex flex-col gap-3" aria-labelledby="variables">
        <H2 id="variables">How it lands in your project</H2>
        <Prose>
          <p>
            The theme adds prefixed <InlineCode>--cove-*</InlineCode> variables, with light values on <InlineCode>:root</InlineCode> and dark values on{" "}
            <InlineCode>.dark</InlineCode>, and maps them to short Tailwind names. The prefix keeps them clear of your own shadcn variables.
          </p>
        </Prose>
        <CodeBlock
          label="Usage"
          code={`<div className="bg-surface text-fg border border-line rounded-lg squircle">
  <p className="text-fg-muted">Muted text</p>
  <span className="bg-brand text-on-brand">Ember</span>
</div>`}
        />
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="semantic">
        <H2 id="semantic">Semantic colours</H2>
        <div className="squircle overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs text-fg-muted">
                <th scope="col" className="px-4 py-2.5 font-medium">Token</th>
                <th scope="col" className="px-4 py-2.5 font-medium">Tailwind</th>
                <th scope="col" className="px-4 py-2.5 font-medium">Light</th>
                <th scope="col" className="px-4 py-2.5 font-medium">Dark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {semantic.map(([name, value]) => (
                <tr key={name}>
                  <td className="px-4 py-2.5 font-mono text-[12.5px] text-fg">--cove-{name}</td>
                  <td className="px-4 py-2.5 font-mono text-[12px] text-fg-secondary">{utility(name)}</td>
                  <td className="px-4 py-2.5">
                    <span className="flex items-center gap-2 font-mono text-[12px] text-fg-secondary">
                      <Swatch hex={resolve(value.light)} /> {value.light}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="flex items-center gap-2 font-mono text-[12px] text-fg-secondary">
                      <Swatch hex={resolve(value.dark)} /> {value.dark}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="radius">
        <H2 id="radius">Radius and squircles</H2>
        <Prose>
          <p>
            The scale is {Object.entries(tokens.radius).map(([name, value]) => `${name} ${value}`).join(", ")}. Squircles look tighter than round corners, so the
            scale runs a step larger than usual. Add <InlineCode>squircle</InlineCode> next to a <InlineCode>rounded-*</InlineCode> class for smooth corners
            where the browser supports <InlineCode>corner-shape</InlineCode> (Chromium today); other browsers keep the round corners. Switches, radios and
            dots stay <InlineCode>rounded-full</InlineCode>.
          </p>
        </Prose>
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="dark">
        <H2 id="dark">Dark mode</H2>
        <Prose>
          <p>
            Cove follows shadcn&apos;s <InlineCode>.dark</InlineCode> class. Put it on <InlineCode>&lt;html&gt;</InlineCode> or any container. Projects that
            switch themes with a <InlineCode>data-theme</InlineCode> attribute need a small change to the selector in the theme CSS.
          </p>
        </Prose>
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="customise">
        <H2 id="customise">Make it yours</H2>
        <Prose>
          <p>
            After installing, the variables are in your CSS. Change a value there to restyle every component, for example a different brand colour:
          </p>
        </Prose>
        <CodeBlock
          label="globals.css"
          code={`:root {
  --cove-brand: #1f6feb;
  --cove-brand-hover: #1a5fd0;
}
.dark {
  --cove-brand: #388bfd;
}`}
        />
      </section>

      <Pager href="/docs/theming" />
    </article>
  );
}
