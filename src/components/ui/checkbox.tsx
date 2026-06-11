import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export function CheckboxOption({
  label,
  description,
  checked,
  onChange
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex w-full items-start gap-3 rounded-md border p-4 text-left transition duration-200 ease-premium",
        checked
          ? "border-accent bg-accent-soft text-text"
          : "border-border bg-white text-text hover:border-accent/40"
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border",
          checked ? "border-accent bg-accent text-white" : "border-border bg-white"
        )}
      >
        {checked ? <Check size={14} aria-hidden="true" /> : null}
      </span>
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        {description ? <span className="mt-1 block text-sm text-muted">{description}</span> : null}
      </span>
    </button>
  );
}
