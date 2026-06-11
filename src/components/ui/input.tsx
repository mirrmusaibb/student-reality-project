import * as React from "react";
import { cn } from "@/lib/utils/cn";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "min-h-12 w-full rounded-md border border-border bg-white px-4 py-3 text-base text-text shadow-line transition placeholder:text-muted/70",
        "focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-32 w-full resize-y rounded-md border border-border bg-white px-4 py-3 text-base text-text shadow-line transition placeholder:text-muted/70",
        "focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
