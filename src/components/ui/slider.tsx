import { cn } from "@/lib/utils/cn";
import type { ScaleConfig } from "@/types/questionnaire";

export function ScaleSlider({
  scale,
  value,
  onChange
}: {
  scale: ScaleConfig;
  value?: number;
  onChange: (value: number) => void;
}) {
  const numbers = Array.from({ length: scale.max - scale.min + 1 }, (_, index) => scale.min + index);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="Scale answer">
        {numbers.map((number) => (
          <button
            key={number}
            type="button"
            role="radio"
            aria-checked={value === number}
            onClick={() => onChange(number)}
            className={cn(
              "flex min-h-14 flex-col items-center justify-center rounded-md border text-sm font-semibold transition",
              value === number
                ? "border-accent bg-accent text-white"
                : "border-border bg-white text-text hover:border-accent/40"
            )}
          >
            {number}
            {scale.labels?.[number] ? (
              <span className={cn("mt-1 text-[11px]", value === number ? "text-white/90" : "text-muted")}>
                {scale.labels[number]}
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <div className="flex justify-between gap-4 text-xs text-muted">
        <span>{scale.minLabel}</span>
        <span className="text-right">{scale.maxLabel}</span>
      </div>
    </div>
  );
}
