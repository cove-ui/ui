import * as React from "react";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/landing/copy-button";
import { neighbours } from "./nav";

export function DocsHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-col gap-3">
      <p className="font-mono text-xs leading-4 tracking-[0.06em] text-fg-muted uppercase">{eyebrow}</p>
      <h1 className="text-[28px] leading-[34px] font-[450] tracking-[-0.02em] text-fg sm:text-[32px] sm:leading-10">{title}</h1>
      {children ? <div className="max-w-[640px] text-[15px] leading-6 text-fg-secondary">{children}</div> : null}
    </header>
  );
}

export function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-[17px] leading-6 font-medium tracking-[-0.01em] text-fg">
      {children}
    </h2>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="flex max-w-[680px] flex-col gap-3 text-sm leading-6 text-fg-secondary [&_strong]:font-medium [&_strong]:text-fg">{children}</div>;
}

export function InlineCode({ children }: { children: React.ReactNode }) {
  return <code className="squircle rounded-xs bg-surface-hover px-1.5 py-0.5 font-mono text-[0.86em] text-fg">{children}</code>;
}

/** A code block with a copy button. `code` is shown as written; lines starting with # are comments. */
export function CodeBlock({ code, label, copy }: { code: string; label?: string; copy?: string }) {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <div className="squircle overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex h-10 items-center justify-between border-b border-line pr-1.5 pl-4">
        <span className="font-mono text-xs text-fg-muted">{label ?? "Terminal"}</span>
        <CopyButton text={copy ?? code} variant="ghost" size="sm" label="Copy" />
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-[22px] text-fg">
        {lines.map((line, index) => (
          <div key={index} className={line.trimStart().startsWith("#") || line.trimStart().startsWith("//") ? "text-fg-muted" : undefined}>
            {line || " "}
          </div>
        ))}
      </pre>
    </div>
  );
}

/** A live preview of real Cove components. */
export function Preview({ children, className, label }: { children: React.ReactNode; className?: string; label?: string }) {
  return (
    <figure className="squircle flex flex-col overflow-hidden rounded-lg border border-line">
      <div className={cn("flex min-h-[160px] flex-wrap items-center justify-center gap-3 bg-surface-subtle px-6 py-10", className)}>{children}</div>
      {label ? <figcaption className="border-t border-line bg-surface px-4 py-2.5 text-xs leading-4 text-fg-muted">{label}</figcaption> : null}
    </figure>
  );
}

export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="squircle overflow-x-auto rounded-lg border border-line bg-surface">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line text-xs text-fg-muted">
            <th scope="col" className="px-4 py-2.5 font-medium">Prop</th>
            <th scope="col" className="px-4 py-2.5 font-medium">Type</th>
            <th scope="col" className="px-4 py-2.5 font-medium">Default</th>
            <th scope="col" className="px-4 py-2.5 font-medium">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row.name} className="align-top">
              <td className="px-4 py-3 font-mono text-[12.5px] whitespace-nowrap text-fg">{row.name}</td>
              <td className="px-4 py-3 font-mono text-[12px] leading-5 text-brand-fg">{row.type}</td>
              <td className="px-4 py-3 font-mono text-[12px] whitespace-nowrap text-fg-secondary">{row.default ?? "-"}</td>
              <td className="px-4 py-3 leading-5 text-fg-secondary">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pager({ href }: { href: string }) {
  const { prev, next } = neighbours(href);
  return (
    <nav aria-label="Previous and next page" className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-6">
      {prev ? (
        <Link href={prev.href} className="squircle group flex flex-col gap-1 rounded-lg border border-line bg-surface px-4 py-3 outline-none hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-focus">
          <span className="flex items-center gap-1 text-xs text-fg-muted">
            <ArrowLeftIcon aria-hidden className="size-3.5" /> Previous
          </span>
          <span className="text-sm font-medium text-fg">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={next.href} className="squircle flex flex-col items-end gap-1 rounded-lg border border-line bg-surface px-4 py-3 text-right outline-none hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-focus">
          <span className="flex items-center gap-1 text-xs text-fg-muted">
            Next <ArrowRightIcon aria-hidden className="size-3.5" />
          </span>
          <span className="text-sm font-medium text-fg">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}
