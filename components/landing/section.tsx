import * as React from "react";

import { cn } from "@/lib/utils";

export function Section({ id, className, children, labelledBy }: { id: string; className?: string; children: React.ReactNode; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy ?? `${id}-title`} className={cn("mx-auto max-w-[1200px] scroll-mt-20 px-5 py-20 sm:px-6 md:py-28", className)}>
      {children}
    </section>
  );
}

export function SectionHeader({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="flex max-w-[620px] flex-col gap-3">
      <p className="font-mono text-xs leading-4 tracking-[0.06em] text-fg-muted uppercase">{eyebrow}</p>
      <h2 id={`${id}-title`} className="text-[28px] leading-[34px] font-[450] tracking-[-0.02em] text-fg">
        {title}
      </h2>
      {children ? <div className="flex flex-col gap-3 text-[15px] leading-6 text-fg-secondary">{children}</div> : null}
    </div>
  );
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("squircle rounded-xl border border-line bg-surface p-5 shadow-raised sm:p-6", className)}>{children}</div>;
}

export function Code({ children }: { children: React.ReactNode }) {
  return <code className="squircle rounded-xs bg-surface-hover px-1.5 py-0.5 font-mono text-[0.86em] text-fg">{children}</code>;
}
