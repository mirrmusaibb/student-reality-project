import { cn } from "@/lib/utils/cn";

export function ProgressBar({
  value,
  label,
  className
}: {
  value: number;
  label?: string;
  className?: string;
}) {
  const safeValue = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("w-full", className)}>
      {label ? <div className="mb-2 text-sm text-muted">{label}</div> : null}
      <div
        className="h-2 overflow-hidden rounded-full bg-border"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safeValue}
      >
        <div
          className="h-full rounded-full bg-accent transition-all duration-300 ease-premium"
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
