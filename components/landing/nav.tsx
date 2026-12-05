import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CoveMark } from "@/components/brand/logo";
import { ThemeToggle } from "./theme-toggle";

export const GITHUB = "https://github.com/cove-ui/ui";
/** The Figma Community file. Leave null until it is published; the page then shows "coming soon". */
export const FIGMA_COMMUNITY: string | null = null;

export function Wordmark() {
  return (
    <span className="flex items-center gap-2">
      <CoveMark className="size-[22px] text-brand" />
      <span className="text-[15px] font-medium tracking-[-0.01em] text-fg">Cove UI</span>
    </span>
  );
}

const LINKS = [
  { href: "/docs", label: "Docs" },
  { href: "/#figma", label: "Figma kit" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-sm supports-[backdrop-filter]:bg-canvas/75">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6">
        <Link href="/" className="squircle -ml-1.5 rounded-sm px-1.5 py-1 outline-none focus-visible:outline-2 focus-visible:outline-focus" aria-label="Cove UI home">
          <Wordmark />
        </Link>
        <div className="flex items-center gap-1">
          <ul className="flex items-center gap-0.5 sm:gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Button asChild variant="ghost" size="sm">
                  <Link href={link.href}>{link.label}</Link>
                </Button>
              </li>
            ))}
          </ul>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <a href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
              <ArrowUpRightIcon className="size-3.5" />
            </a>
          </Button>
          <span aria-hidden className="mx-2 hidden h-5 w-px bg-line sm:block" />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
