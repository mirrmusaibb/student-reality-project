import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function SectionContainer({
  children,
  className,
  size = "default"
}: {
  children: ReactNode;
  className?: string;
  size?: "narrow" | "default" | "wide";
}) {
  return (
    <section
      className={cn(
        "container py-16 md:py-24",
        size === "narrow" && "max-w-3xl",
        size === "default" && "max-w-5xl",
        size === "wide" && "max-w-7xl",
        className
      )}
    >
      {children}
    </section>
  );
}
