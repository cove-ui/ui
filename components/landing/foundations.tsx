// Foundations, rendered straight from registry/cove/tokens.json: the single source of truth.
import * as React from "react";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";

import tokens from "@/registry/cove/tokens.json";
import { cn } from "@/lib/utils";
import { Card } from "./section";

type Ramp = Record<string, string>;

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function RampRow({ name, ramp, note }: { name: string; ramp: Ramp; note: string }) {
  const steps = Object.entries(ramp).sort(([a], [b]) => Number(a) - Number(b));
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="text-sm font-medium text-fg">{name}</h4>
        <span className="text-[13px] text-fg-muted">{note}</span>
      </div>
      <ul className="grid grid-cols-5 gap-1.5 sm:flex sm:gap-1">
        {steps.map(([step, hex]) => {
          const dark = luminance(hex) < 0.3;
          return (
            <li key={step} className="min-w-0 sm:flex-1">
              <div
                className={cn("squircle flex h-12 items-end rounded-sm border px-1.5 pb-1 font-mono text-[10px]", dark ? "border-transparent text-white/85" : "border-line text-stone-900/70")}
                style={{ backgroundColor: hex }}
                title={`${name.toLowerCase()} ${step} ${hex}`}
              >
                {step}
              </div>
              <span className="mt-1 block truncate font-mono text-[10px] text-fg-muted">{hex.replace("#", "")}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const TYPE = [
  { style: "Display", spec: "40 / 48 · 450", className: "text-[40px] leading-[48px] font-[450] tracking-[-0.02em]", sample: "Calm" },
  { style: "Title", spec: "28 / 34 · 450", className: "text-[28px] leading-[34px] font-[450] tracking-[-0.02em]", sample: "Settings" },
  { style: "Heading", spec: "17 / 24 · 500", className: "text-[17px] leading-6 font-medium tracking-[-0.01em]", sample: "Billing details" },
  { style: "Body", spec: "14 / 20 · 400", className: "text-sm leading-5", sample: "Invite your team to the workspace." },
  { style: "Label", spec: "13 / 18 · 500", className: "text-[13px] leading-[18px] font-medium", sample: "Work email" },
  { style: "Caption", spec: "12 / 16 · 400", className: "text-xs leading-4 text-fg-secondary", sample: "We'll send the invite here." },
  { style: "Mono", spec: "12 / 16 · Geist Mono", className: "font-mono text-xs leading-4", sample: "--cove-brand" },
];

function Step({ title, detail, live }: { title: string; detail: string; live?: boolean }) {
  return (
    <div className={cn("squircle flex min-w-0 flex-col gap-1 rounded-lg border bg-surface px-3.5 py-3", live ? "border-brand" : "border-line-strong")}>
      <span className={cn("font-mono text-[13px] leading-[18px]", live ? "text-brand-fg" : "text-fg")}>{title}</span>
      <span className="text-xs leading-4 text-fg-muted">{detail}</span>
    </div>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-1 text-fg-muted lg:flex-col lg:px-1 lg:py-0">
      <ArrowDownIcon aria-hidden className="size-4 lg:hidden" strokeWidth={1.75} />
      <ArrowRightIcon aria-hidden className="hidden size-4 lg:block" strokeWidth={1.75} />
      <span className="font-mono text-[10.5px] leading-4 whitespace-nowrap">{label}</span>
    </div>
  );
}

export function Foundations() {
  const radius = tokens.radius;
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="flex flex-col gap-6 lg:col-span-2">
        <h3 className="text-[17px] leading-6 font-medium tracking-[-0.01em] text-fg">Colour</h3>
        <RampRow name="Ember" ramp={tokens.primitives.ember} note="500 is the chosen Ember, 600 the fill that passes AA with white" />
        <RampRow name="Stone" ramp={tokens.primitives.stone} note="A warm neutral that pairs with Ember" />
      </Card>

      <Card className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-[17px] leading-6 font-medium tracking-[-0.01em] text-fg">Squircle and round</h3>
          <p className="text-sm leading-5 text-fg-secondary">
            Smooth, continuous corners where the browser supports <code className="font-mono text-[0.9em]">corner-shape</code>, today in Chromium. Other browsers
            get plain round corners, and nothing breaks.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "squircle", className: "squircle" },
            { label: "round", className: "" },
          ].map((item) => (
            <figure key={item.label} className="flex flex-col items-center gap-2">
              <div className={cn("grid aspect-square w-full max-w-[150px] place-items-center rounded-[36px] border border-line-strong bg-surface-subtle", item.className)}>
                <span className={cn("block size-14 rounded-[18px] bg-brand", item.className)} />
              </div>
              <figcaption className="font-mono text-xs text-fg-muted">{item.label}</figcaption>
            </figure>
          ))}
        </div>
        <ul className="grid grid-cols-5 gap-2">
          {Object.entries(radius).map(([name, value]) => (
            <li key={name} className="flex flex-col items-center gap-1.5">
              <span className="squircle block size-10 border border-line-strong bg-surface-hover" style={{ borderRadius: value }} />
              <span className="font-mono text-[10.5px] text-fg-secondary">{name}</span>
              <span className="font-mono text-[10px] text-fg-muted">{value}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-[17px] leading-6 font-medium tracking-[-0.01em] text-fg">Type</h3>
          <span className="text-[13px] text-fg-muted">Geist and Geist Mono · 14px base</span>
        </div>
        <ul className="flex flex-col divide-y divide-line">
          {TYPE.map((row) => (
            <li key={row.style} className="flex items-baseline justify-between gap-4 py-2.5">
              <span className={cn("min-w-0 truncate text-fg", row.className)}>{row.sample}</span>
              <span className="shrink-0 text-right font-mono text-[11px] leading-4 text-fg-muted">
                <span className="text-fg-secondary">{row.style}</span>
                <br />
                {row.spec}
              </span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="flex flex-col gap-5 lg:col-span-2">
        <div className="flex flex-col gap-1">
          <h3 className="text-[17px] leading-6 font-medium tracking-[-0.01em] text-fg">The token pipeline</h3>
          <p className="text-sm leading-5 text-fg-secondary">
            Change a colour, radius or shadow in one file. One command regenerates the CSS, the registry and every component file that the CLI installs.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-2" role="list" aria-label="Token pipeline">
          <div role="listitem">
            <Step title="tokens.json" detail="Ember, Stone, status, radius, shadows" live />
          </div>
          <Arrow label="build-registry.mjs" />
          <div role="listitem" className="grid gap-2">
            <Step title="cove.css" detail="used by this site" />
            <Step title="registry.json" detail="the theme item's cssVars" />
          </div>
          <Arrow label="shadcn build" />
          <div role="listitem">
            <Step title="public/r/*.json" detail="theme, button, input, checkbox, switch, badge" />
          </div>
          <Arrow label="Vercel" />
          <div role="listitem">
            <Step title="cove.kainee.pro/r" detail="what npx shadcn add reads" />
          </div>
        </div>
      </Card>
    </div>
  );
}
