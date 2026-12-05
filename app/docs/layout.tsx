import type { Metadata } from "next";
import { ChevronDownIcon } from "lucide-react";

import { DocsSidebar } from "@/components/docs/sidebar";
import { Nav } from "@/components/landing/nav";

export const metadata: Metadata = {
  title: { default: "Docs · Cove UI", template: "%s · Cove UI docs" },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-5 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        <details className="group border-b border-line py-3 lg:hidden">
          <summary className="squircle flex cursor-pointer list-none items-center justify-between rounded-sm px-2.5 py-2 text-sm font-medium text-fg outline-none focus-visible:outline-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
            Docs menu
            <ChevronDownIcon aria-hidden className="size-4 text-icon transition-transform group-open:rotate-180" strokeWidth={1.75} />
          </summary>
          <div className="pt-3 pb-2">
            <DocsSidebar />
          </div>
        </details>
        <aside className="hidden lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto lg:py-10">
          <DocsSidebar />
        </aside>
        <main id="main" className="min-w-0 pt-6 pb-24 lg:py-10">
          {children}
        </main>
      </div>
    </>
  );
}
