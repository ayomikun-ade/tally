import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-md px-5 py-1 text-sm font-bold outline-none shadow-xs transition-colors",
        "bg-white dark:bg-brand-3",
        "border border-brand-5 dark:border-brand-3",
        "text-black dark:text-white placeholder:text-brand-6/60 placeholder:font-normal",
        "hover:border-brand-1 dark:hover:border-brand-1",
        "focus-visible:border-brand-1 dark:focus-visible:border-brand-1",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-brand-9 dark:aria-invalid:border-brand-9",
        "aria-invalid:focus-visible:border-brand-9 dark:aria-invalid:focus-visible:border-brand-9",
        className
      )}
      {...props}
    />
  );
}

export { Input };
