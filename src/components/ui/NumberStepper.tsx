import { Minus, Plus } from "lucide-react";

export interface NumberStepperProps {
  value: number;
  min?: number;
  max?: number;
  disabled?: boolean;
  onChange: (value: number) => void;
  decreaseLabel?: string;
  increaseLabel?: string;
  className?: string;
}

const stepButtonClass = [
  "inline-flex size-10 shrink-0 items-center justify-center rounded-pill",
  "bg-primary-soft text-primary",
  "transition-colors duration-200 motion-reduce:transition-none",
  "enabled:hover:bg-primary enabled:hover:text-on-primary",
  "enabled:active:bg-primary-active enabled:active:text-on-primary",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
].join(" ");

export function NumberStepper({
  value,
  min = 1,
  max,
  disabled = false,
  onChange,
  decreaseLabel = "تقليل العدد",
  increaseLabel = "زيادة العدد",
  className = "",
}: NumberStepperProps) {
  const canDecrease = !disabled && value > min;
  const canIncrease = !disabled && (max === undefined || value < max);

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <button
        type="button"
        aria-label={decreaseLabel}
        disabled={!canDecrease}
        onClick={() => onChange(value - 1)}
        className={stepButtonClass}
      >
        <Minus size={18} aria-hidden="true" />
      </button>

      <span
        aria-live="polite"
        className="min-w-6 text-center text-body font-bold text-ink"
      >
        {value}
      </span>

      <button
        type="button"
        aria-label={increaseLabel}
        disabled={!canIncrease}
        onClick={() => onChange(value + 1)}
        className={stepButtonClass}
      >
        <Plus size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
