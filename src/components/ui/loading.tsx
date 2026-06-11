import { cn } from "@/lib/utils/cn";

export function LoadingState({ label = "Loading", className }: { label?: string; className?: string }) {
  return (
    <div className={cn("rounded-md border border-border bg-white p-6 shadow-line", className)} role="status">
      <div className="mb-4 h-2 w-24 rounded-full bg-accent-soft" />
      <div className="space-y-3">
        <div className="h-3 w-full animate-pulse rounded-full bg-border" />
        <div className="h-3 w-4/5 animate-pulse rounded-full bg-border" />
        <div className="h-3 w-2/3 animate-pulse rounded-full bg-border" />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
