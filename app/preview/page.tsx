import { PlusIcon, SearchIcon, BellIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Nav } from "@/components/landing/nav";

export const metadata = { title: "Preview · Cove UI" };

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="squircle scroll-mt-20 flex flex-col gap-4 rounded-xl border border-line bg-surface p-6 shadow-raised">
      <h2 className="text-xs font-medium text-fg-muted">{title}</h2>
      {children}
    </section>
  );
}

function Preview({ anchors = false }: { anchors?: boolean }) {
  const suffix = anchors ? "" : "-dark";
  return (
    <div className="grid gap-5">
      <Section id={anchors ? "button" : undefined} title="Button">
        <div className="flex flex-wrap items-center gap-2.5">
          <Button>
            <PlusIcon /> New project
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Delete</Button>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
          <Button variant="secondary" size="icon" aria-label="Search">
            <SearchIcon />
          </Button>
          <Button variant="secondary" size="icon" aria-label="Notifications">
            <BellIcon />
          </Button>
        </div>
      </Section>

      <Section id={anchors ? "input" : undefined} title="Input">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`email${suffix}`} className="text-[13px] font-medium text-fg">
            Work email
          </label>
          <Input id={`email${suffix}`} type="email" placeholder="ada@northwind.io" />
          <p className="text-xs text-fg-muted">We'll send the invite here.</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`slug${suffix}`} className="text-[13px] font-medium text-fg">
            Workspace URL
          </label>
          <Input id={`slug${suffix}`} defaultValue="north wind" aria-invalid />
          <p className="text-xs text-danger">Use letters, numbers and dashes only.</p>
        </div>
      </Section>

      <Section id={anchors ? "checkbox" : undefined} title="Checkbox and switch">
        {anchors ? <span id="switch" className="sr-only">Switch</span> : null}
        <label className="flex items-center gap-2.5 text-sm text-fg">
          <Checkbox defaultChecked /> Email notifications
        </label>
        <label className="flex items-center gap-2.5 text-sm text-fg">
          <Checkbox /> Weekly digest
        </label>
        <label className="flex items-center justify-between text-sm text-fg">
          Two-factor sign in <Switch defaultChecked />
        </label>
        <label className="flex items-center justify-between text-sm text-fg">
          Public profile <Switch />
        </label>
      </Section>

      <Section id={anchors ? "badge" : undefined} title="Badge">
        <div className="flex flex-wrap gap-2">
          <Badge tone="brand" dot>
            Beta
          </Badge>
          <Badge tone="success" dot>
            Active
          </Badge>
          <Badge tone="warning" dot>
            Pending
          </Badge>
          <Badge tone="danger" dot>
            Failed
          </Badge>
          <Badge>Draft</Badge>
        </div>
      </Section>
    </div>
  );
}

export default function Page() {
  return (
    <>
    <Nav />
    <main className="mx-auto flex max-w-[1240px] flex-col gap-10 px-6 py-14">
      <header className="flex flex-col gap-3">
        <h1 className="text-[28px] leading-[34px] font-[450] tracking-[-0.02em]">Preview</h1>
        <p className="max-w-[560px] text-fg-secondary">
          An open-source React design system, built in Figma and code side by side. Install any
          component with the shadcn CLI, then it lives in your project.
        </p>
        <code className="squircle w-fit rounded-md border border-line bg-surface px-3 py-2 font-mono text-xs text-fg-secondary">
          npx shadcn@latest add https://cove.kainee.pro/r/button.json
        </code>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="squircle rounded-xl border border-line bg-canvas p-5">
          <Preview anchors />
        </div>
        <div className="dark squircle rounded-xl bg-canvas p-5 text-fg">
          <Preview />
        </div>
      </div>
    </main>
    </>
  );
}
