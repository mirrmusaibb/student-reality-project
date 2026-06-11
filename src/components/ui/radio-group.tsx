import { cn } from "@/lib/utils/cn";
import type { QuestionOption } from "@/types/questionnaire";

export function RadioGroup({
  name,
  options,
  value,
  onChange
}: {
  name: string;
  options: QuestionOption[];
  value?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-3" role="radiogroup" aria-label={name}>
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-md border p-4 text-left transition duration-200 ease-premium",
              selected
                ? "border-accent bg-accent-soft text-text shadow-line"
                : "border-border bg-white text-text hover:border-accent/40"
            )}
          >
            <span className="block text-sm font-semibold">{option.label}</span>
            {option.description ? (
              <span className="mt-1 block text-sm text-muted">{option.description}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
