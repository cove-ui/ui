"use client";

import * as React from "react";
import { MoonIcon } from "lucide-react";

import { Switch } from "@/components/ui/switch";

const subscribe = (changed: () => void) => {
  const observer = new MutationObserver(changed);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
};
const isDark = () => document.documentElement.classList.contains("dark");

/** Dark mode switch. Dogfoods the Cove Switch and follows shadcn's .dark class convention. */
export function ThemeToggle() {
  const dark = React.useSyncExternalStore(subscribe, isDark, () => false);
  const set = (next: boolean) => {
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("cove-theme", next ? "dark" : "light");
    } catch {}
  };
  return (
    <label className="flex cursor-pointer items-center gap-2 text-[13px] text-fg-secondary">
      <MoonIcon aria-hidden className="size-4 text-icon" strokeWidth={1.75} />
      <span className="sr-only">Dark mode</span>
      <Switch checked={dark} onCheckedChange={set} />
    </label>
  );
}
