import * as React from "react";
import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  asChild?: false;
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-text text-white hover:bg-accent disabled:bg-muted/50",
  secondary: "border border-border bg-white text-text hover:border-accent/40 hover:bg-accent-soft/60",
  ghost: "text-muted hover:bg-white hover:text-text",
  danger: "bg-danger text-white hover:bg-danger/90"
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition duration-200 ease-premium",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "disabled:cursor-not-allowed disabled:opacity-70",
        variants[variant],
        className
      )}
      {...props}
    />
  )
);
Button.displayName = "Button";
