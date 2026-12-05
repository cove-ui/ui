import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ComponentTiles } from "@/components/figures/component-tiles/tiles";
import { InstallPadFigure } from "@/components/figures/install-pad/figure";
import { StudioFigure } from "@/components/figures/studio/studio";
import { TokenPressFigure } from "@/components/figures/token-press/figure";
import { CopyButton } from "@/components/landing/copy-button";
import { Foundations } from "@/components/landing/foundations";
import { InstallTabs } from "@/components/landing/install-tabs";
import { FIGMA_COMMUNITY, GITHUB, Nav, Wordmark } from "@/components/landing/nav";
import { CoveMark } from "@/components/brand/logo";
import { Card, Code, Section, SectionHeader } from "@/components/landing/section";

const INSTALL = "npx shadcn@latest add https://cove.kainee.pro/r/button.json";
const REGISTRY = "https://cove.kainee.pro/r/{name}.json";

const BUILT = [
  { name: "Button", api: "primary, secondary, soft, ghost, danger · sm, md, lg, icon · asChild" },
  { name: "Input", api: "Native input props · aria-invalid for the error state · 38px high" },
  { name: "Checkbox", api: "Radix Checkbox · checked, unchecked and indeterminate · 18px squircle" },
  { name: "Switch", api: "Radix Switch · 34 × 20 track, always plain round" },
  { name: "Badge", api: "brand, success, warning, danger, neutral · optional status dot" },
];

const BATCHES = [
  { name: "Forms", parts: "Select, Textarea, Radio, Label and field", unlocks: "Settings and billing" },
  { name: "Navigation and display", parts: "Tabs, Avatar and group, Card, Progress, Tooltip", unlocks: "Analytics dashboard" },
  { name: "Overlays", parts: "Dropdown menu, Dialog, Toast", unlocks: "Sign-in and onboarding" },
];

const WORKFLOW = [
  { title: "Design in Figma", text: "Cove variables and every state: default, hover, focus, pressed, disabled and error, in light and dark." },
  { title: "Build in code", text: "Prop names and values match the Figma component properties, so variant=\"soft\" means the same thing in both." },
  { title: "Add to the registry", text: "One entry in the build script, then the JSON builds from tokens.json and the component file." },
  { title: "Check in the preview", text: "Keyboard, focus rings and dark mode, side by side with everything else." },
  { title: "Use it in a screen", text: "Each batch ends in a real use-case screen that shows the system working." },
];

const PRINCIPLES = [
  { title: "Small and finished over big and rough", text: "About 18 components in v1, each with every state." },
  { title: "Figma leads, code follows", text: "Design decisions are made in Figma, and code matches them." },
  { title: "One source of truth for tokens", text: "Colours, radius and shadows live in one file that generates everything else." },
  { title: "Accessible by default", text: "AA contrast for text, a visible focus ring, keyboard support through Radix." },
  { title: "Calm and light", text: "Small type, generous spacing, lighter headings, nothing a real product wouldn't have." },
  { title: "Progressive enhancement", text: "Squircles where the browser supports them, round corners everywhere else." },
  { title: "Respect the host project", text: "The theme leaves alone what it doesn't need to own, such as fonts." },
];

const FIGMA_PAGES = [
  { name: "Foundations", text: "Variables for colour (light and dark), radius, space and type, plus text and effect styles" },
  { name: "Components", text: "Every state of each component, with properties named exactly like the React props" },
  { name: "Use cases", text: "Settings and billing, an analytics dashboard, sign-in and onboarding, in light and dark" },
];

type Status = "done" | "progress" | "waiting" | "next" | "planned" | "later";
const PHASES: { n: number; title: string; text: string; status: Status }[] = [
  { n: 0, title: "Decide", text: "Name, colour, type and what to borrow", status: "done" },
  { n: 1, title: "Foundations spec", text: "Ramps, semantic map, radius, type, spacing, contrast checks", status: "done" },
  { n: 2, title: "Pipeline proof", text: "Token pipeline, five components, registry, deploy, a real install test", status: "done" },
  { n: 3, title: "Figma foundations", text: "Variables with the same names as tokens.json, text and effect styles", status: "waiting" },
  { n: 4, title: "Figma batch 1", text: "The five built components in Figma, then code catches up", status: "next" },
  { n: 5, title: "Batch 2", text: "Forms, plus the Settings and billing screen", status: "planned" },
  { n: 6, title: "Batch 3", text: "Navigation and display, plus the Analytics dashboard", status: "planned" },
  { n: 7, title: "Batch 4", text: "Overlays, plus Sign-in and onboarding", status: "planned" },
  { n: 8, title: "Docs site", text: "Live with the five built components; each new batch adds its pages", status: "progress" },
  { n: 9, title: "Launch", text: "README, screenshots, changelog and the v1.0 tag", status: "planned" },
  { n: 10, title: "After launch", text: "A thin cove-ui CLI wrapper, more components, a Figma Community file", status: "later" },
];

const STATUS: Record<Status, { label: string; tone: "success" | "warning" | "brand" | "neutral" }> = {
  done: { label: "Done", tone: "success" },
  progress: { label: "In progress", tone: "brand" },
  waiting: { label: "Waiting on Figma", tone: "warning" },
  next: { label: "Next", tone: "brand" },
  planned: { label: "Planned", tone: "neutral" },
  later: { label: "Later", tone: "neutral" },
};

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="squircle sr-only rounded-md bg-surface px-3 py-2 text-sm text-fg shadow-overlay focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:outline-2 focus:outline-focus"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 pt-14 pb-16 sm:px-6 md:pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10 lg:pb-24">
          <div className="flex flex-col items-start gap-6">
            <Badge tone="brand" dot>
              v0.1 · MIT
            </Badge>
            <h1 id="hero-title" className="max-w-[560px] text-[40px] leading-[44px] font-[450] tracking-[-0.045em] text-fg md:text-[52px] md:leading-[56px]">
              A calm React design system you copy, keep and make your own.
            </h1>
            <p className="max-w-[480px] text-base leading-6 text-fg-secondary">
              An open-source React design system, built in Figma and code side by side. Install with the shadcn CLI and own the code.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <CopyButton text={INSTALL} size="lg" label="Copy install command" copiedLabel="Copied, paste it in your terminal" />
              <Button asChild variant="secondary" size="lg">
                <a href={GITHUB} target="_blank" rel="noreferrer">
                  GitHub
                  <ArrowUpRightIcon />
                </a>
              </Button>
            </div>
            <p className="max-w-full overflow-x-auto font-mono text-xs leading-5 whitespace-nowrap text-fg-muted">
              <span aria-hidden className="mr-1.5 select-none">$</span>
              {INSTALL}
            </p>
          </div>
          <TokenPressFigure />
        </section>

        {/* Install */}
        <Section id="install" className="border-t border-line">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-8">
              <SectionHeader id="install" eyebrow="Install" title="One command, then the code is yours">
                <p>
                  Cove is a shadcn registry, not a package. The CLI copies each component into your project with the Cove theme, so you can read it and change
                  anything.
                </p>
              </SectionHeader>
              <InstallTabs
                tabs={[
                  {
                    id: "url",
                    label: "By URL",
                    copy: INSTALL,
                    lines: ["# one component, straight from the registry", INSTALL, "", "# replace files you already have", `${INSTALL} --overwrite`],
                  },
                  {
                    id: "namespace",
                    label: "@cove namespace",
                    copy: "npx shadcn@latest add @cove/button @cove/input @cove/switch",
                    lines: [
                      "# components.json, once",
                      `"registries": { "@cove": "${REGISTRY}" }`,
                      "",
                      "# then add by name",
                      "npx shadcn@latest add @cove/button @cove/input @cove/switch",
                    ],
                  },
                ]}
              />
              <div className="flex flex-col gap-3">
                <h3 className="text-[17px] leading-6 font-medium tracking-[-0.01em] text-fg">Requirements</h3>
                <ul className="flex flex-col gap-2 text-sm leading-5 text-fg-secondary">
                  {[
                    <>A React project with Tailwind CSS v4: Next.js, Vite or Remix.</>,
                    <>
                      shadcn set up. If it isn&apos;t, run <Code>npx shadcn@latest init</Code> first.
                    </>,
                    <>Node.js 20.9 or newer.</>,
                    <>
                      The theme leaves your fonts alone. If text shows up in a serif, add <Code>font-sans</Code> to your <Code>&lt;body&gt;</Code>.
                    </>,
                  ].map((item, index) => (
                    <li key={index} className="flex gap-2.5">
                      <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-icon" strokeWidth={1.75} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lg:sticky lg:top-24">
              <InstallPadFigure />
            </div>
          </div>
        </Section>

        {/* Components */}
        <Section id="components" className="border-t border-line">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeader id="components" eyebrow="Components" title="Five built, every state included">
                <p>Small and finished over big and rough. Each component ships with every state, in light and dark, and the next batches follow the same rule.</p>
              </SectionHeader>
              <Button asChild variant="secondary">
                <Link href="/docs">
                  Read the docs
                  <ArrowRightIcon />
                </Link>
              </Button>
            </div>
            <ComponentTiles />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[17px] leading-6 font-medium tracking-[-0.01em] text-fg">Built in v0.1</h3>
                  <Badge tone="success" dot>
                    5 components
                  </Badge>
                </div>
                <ul className="mt-4 flex flex-col divide-y divide-line">
                  {BUILT.map((item) => (
                    <li key={item.name} className="flex flex-col gap-1 py-3 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4">
                      <Link
                        href={`/docs/components/${item.name.toLowerCase()}`}
                        className="w-24 shrink-0 text-sm font-medium text-fg underline-offset-4 outline-none hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                      >
                        {item.name}
                      </Link>
                      <span className="font-mono text-xs leading-5 text-fg-secondary">{item.api}</span>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[17px] leading-6 font-medium tracking-[-0.01em] text-fg">Still to come</h3>
                  <Badge>about 18 in v1</Badge>
                </div>
                <ul className="mt-4 flex flex-col divide-y divide-line">
                  {BATCHES.map((batch, index) => (
                    <li key={batch.name} className="flex flex-col gap-1 py-3 last:pb-0">
                      <span className="text-sm font-medium text-fg">
                        <span className="mr-2 font-mono text-xs text-fg-muted">Batch {index + 2}</span>
                        {batch.name}
                      </span>
                      <span className="text-sm leading-5 text-fg-secondary">
                        {batch.parts}. Proved in the {batch.unlocks} screen.
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </Section>

        {/* Foundations */}
        <Section id="foundations" className="border-t border-line">
          <div className="flex flex-col gap-12">
            <SectionHeader id="foundations" eyebrow="Foundations" title="Warm, quiet and drawn from one file">
              <p>
                Ember for the brand, Stone for the neutrals, Geist for the type and squircle corners on every surface. Every value below is read from{" "}
                <Code>tokens.json</Code>.
              </p>
            </SectionHeader>
            <Foundations />
          </div>
        </Section>

        {/* Figma and code side by side */}
        <Section id="workflow" className="border-t border-line">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-8">
              <SectionHeader id="workflow" eyebrow="Figma and code side by side" title="Designed in Figma, built in React, kept in sync">
                <p>Every component goes through the same five steps from here on. The first five were built in code as a pipeline test; the Figma library is next, once the Figma connection is working again.</p>
              </SectionHeader>
              <ol className="flex flex-col gap-0">
                {WORKFLOW.map((step, index) => (
                  <li key={step.title} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 border-t border-line py-4 first:border-t-0 first:pt-0">
                    <span className="squircle grid size-7 place-items-center rounded-sm border border-line-strong bg-surface font-mono text-xs text-fg-secondary">{index + 1}</span>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[15px] leading-6 font-medium text-fg">{step.title}</h3>
                      <p className="text-sm leading-5 text-fg-secondary">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <StudioFigure />
          </div>
        </Section>

        {/* Figma kit */}
        <Section id="figma" className="border-t border-line">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-8">
              <SectionHeader id="figma" eyebrow="Figma kit" title="The same system, in Figma">
                <p>
                  A free Figma file with the same tokens and components, published on the Figma Community. Variable names match tokens.json and component
                  properties match the React props, so a design hands over to code without translation.
                </p>
              </SectionHeader>
              <div className="flex flex-wrap items-center gap-3">
                {FIGMA_COMMUNITY ? (
                  <Button asChild size="lg">
                    <a href={FIGMA_COMMUNITY} target="_blank" rel="noreferrer">
                      Open on Figma Community
                      <ArrowUpRightIcon />
                    </a>
                  </Button>
                ) : (
                  <>
                    <Button size="lg" variant="secondary" disabled>
                      Coming to Figma Community
                    </Button>
                    <Badge tone="warning" dot>
                      In progress
                    </Badge>
                  </>
                )}
              </div>
            </div>
            <Card className="p-0 sm:p-0">
              <div className="flex items-center gap-3 border-b border-line px-5 py-4">
                <CoveMark className="size-9 text-brand" face="var(--cove-surface)" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-fg">Cove UI kit</span>
                  <span className="font-mono text-xs text-fg-muted">Figma Community · free</span>
                </div>
              </div>
              <ol className="divide-y divide-line">
                {FIGMA_PAGES.map((page, index) => (
                  <li key={page.name} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 px-5 py-3.5">
                    <span className="pt-0.5 font-mono text-xs text-fg-muted">{String(index + 1).padStart(2, "0")}</span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-fg">{page.name}</span>
                      <span className="text-[13px] leading-[18px] text-fg-secondary">{page.text}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </Section>

        {/* Principles */}
        <Section id="principles" className="border-t border-line">
          <div className="flex flex-col gap-10">
            <SectionHeader id="principles" eyebrow="Principles" title="Seven rules the system keeps" />
            <ol className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {PRINCIPLES.map((item, index) => (
                <li key={item.title} className="flex gap-3">
                  <span className="pt-0.5 font-mono text-xs leading-5 text-fg-muted">{String(index + 1).padStart(2, "0")}</span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[15px] leading-6 font-medium text-fg">{item.title}</h3>
                    <p className="text-sm leading-5 text-fg-secondary">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* Roadmap */}
        <Section id="roadmap" className="border-t border-line">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <SectionHeader id="roadmap" eyebrow="Roadmap" title="Where Cove is, honestly">
                <p>Three phases done, the docs under way, the Figma foundations waiting on a connection, and the rest still ahead. v1 means about 18 components and three real screens.</p>
              </SectionHeader>
            </div>
            <Card className="p-0 sm:p-0">
              <ol className="divide-y divide-line">
                {PHASES.map((phase) => (
                  <li key={phase.n} className="grid grid-cols-[36px_minmax(0,1fr)] items-start gap-3 px-5 py-3.5 sm:grid-cols-[40px_minmax(0,1fr)_auto] sm:items-center sm:px-6">
                    <span className="pt-0.5 font-mono text-xs text-fg-muted sm:pt-0">{String(phase.n).padStart(2, "0")}</span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-fg">{phase.title}</span>
                      <span className="text-[13px] leading-[18px] text-fg-secondary">{phase.text}</span>
                    </div>
                    <span className="col-start-2 sm:col-start-auto">
                      <Badge tone={STATUS[phase.status].tone} dot={phase.status !== "planned" && phase.status !== "later"}>
                        {STATUS[phase.status].label}
                      </Badge>
                    </span>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <Wordmark />
            <p className="text-[13px] leading-[18px] text-fg-muted">
              MIT licence. Made by{" "}
              <a href="https://kainee.pro" className="text-fg-secondary underline underline-offset-4 hover:text-fg focus-visible:outline-2 focus-visible:outline-focus">
                Kaine
              </a>
              .
            </p>
          </div>
          <div className="flex flex-col gap-2 text-[13px] leading-[18px] md:items-end">
            <a href={GITHUB} className="text-fg-secondary underline-offset-4 hover:text-fg hover:underline focus-visible:outline-2 focus-visible:outline-focus">
              github.com/cove-ui/ui
            </a>
            <span className="font-mono text-xs text-fg-muted">{REGISTRY.replace("https://", "")}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
