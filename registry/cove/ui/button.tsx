import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "squircle inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap font-medium",
    "transition-colors outline-none select-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
    "disabled:pointer-events-none disabled:bg-surface-hover disabled:text-fg-muted disabled:shadow-none disabled:border-transparent",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        primary: "bg-brand text-on-brand hover:bg-brand-hover",
        secondary: "border border-line-strong bg-surface text-fg shadow-raised hover:bg-surface-hover",
        soft: "bg-brand-subtle text-brand-fg hover:bg-ember-100 dark:hover:bg-ember-900/40",
        ghost: "text-fg-secondary hover:bg-surface-hover hover:text-fg",
        danger: "bg-danger text-white hover:bg-danger-hover",
      },
      size: {
        sm: "h-[30px] rounded-sm px-2.5 text-[13px]",
        md: "h-9 rounded-md px-3.5 text-sm",
        lg: "h-11 rounded-lg px-[18px] text-sm",
        icon: "size-9 rounded-md",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (for example a link) with button styles. */
    asChild?: boolean;
  };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants, type ButtonProps };
