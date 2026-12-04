import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "squircle inline-flex h-[22px] w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[8px] px-2 text-xs font-medium [&_svg]:size-3",
  {
    variants: {
      tone: {
        brand: "bg-brand-subtle text-brand-fg",
        success: "bg-success-subtle text-success-fg",
        warning: "bg-warning-subtle text-warning-fg",
        danger: "bg-danger-subtle text-danger-fg",
        neutral: "bg-surface-hover text-fg-secondary",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Show a small status dot before the label. */
    dot?: boolean;
  };

function Badge({ className, tone, dot = false, children, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ tone }), className)} {...props}>
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export { Badge, badgeVariants, type BadgeProps };
