import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "squircle h-[38px] w-full min-w-0 rounded-md border border-line-strong bg-surface px-3 text-sm text-fg",
        "placeholder:text-fg-muted outline-none transition-[border-color,box-shadow]",
        "focus-visible:border-focus focus-visible:ring-[3px] focus-visible:ring-focus/20",
        "aria-invalid:border-danger aria-invalid:focus-visible:ring-danger/20",
        "disabled:cursor-not-allowed disabled:bg-surface-hover disabled:text-fg-muted",
        "file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-fg",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
