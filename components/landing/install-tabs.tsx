"use client";

import * as React from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CopyButton } from "./copy-button";

export interface InstallTab {
  id: string;
  label: string;
  /** Lines of the code block; lines starting with # are comments. */
  lines: string[];
  /** What the copy button copies. */
  copy: string;
}

/** A tabbed code block. Tabs are Cove Buttons with the tablist pattern and arrow-key support. */
export function InstallTabs({ tabs }: { tabs: InstallTab[] }) {
  const [active, setActive] = React.useState(0);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const move = (index: number) => {
    const next = (index + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };
  const tab = tabs[active]!;
  return (
    <div className="squircle overflow-hidden rounded-xl border border-line bg-surface shadow-raised">
      <div className="flex items-center justify-between gap-3 border-b border-line px-2 py-2">
        <div role="tablist" aria-label="Install route" className="flex gap-1">
          {tabs.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                refs.current[index] = node;
              }}
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={index === active}
              aria-controls={`panel-${item.id}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") move(index + 1);
                else if (event.key === "ArrowLeft") move(index - 1);
                else return;
                event.preventDefault();
              }}
              className={cn(
                buttonVariants({ variant: index === active ? "secondary" : "ghost", size: "sm" }),
                index === active ? "shadow-none" : "border border-transparent",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <CopyButton text={tab.copy} variant="ghost" size="sm" label="Copy" />
      </div>
      <div role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} tabIndex={0} className="overflow-x-auto px-4 py-4 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus">
        <pre className="font-mono text-[12.5px] leading-[22px] text-fg">
          {tab.lines.map((line, index) => (
            <div key={index} className={line.startsWith("#") ? "text-fg-muted" : line.startsWith("npx") ? "" : "text-fg-secondary"}>
              {line.startsWith("npx") ? <span aria-hidden className="mr-2 select-none text-fg-muted">$</span> : null}
              {line || " "}
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
