import { useId } from "react";

export interface PriceRangeFilterProps {
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
}

const inputClass = [
  "w-full min-h-12 rounded-control border-2 border-primary bg-surface",
  "px-3 text-start text-sm text-ink placeholder:text-ink-muted",
  "focus-visible:outline-none focus-visible:border-field-focus",
].join(" ");

export function PriceRangeFilter({
  from,
  to,
  onFromChange,
  onToChange,
}: PriceRangeFilterProps) {
  const fromId = useId();
  const toId = useId();

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-base font-bold text-black">السعر</h3>

      <div className="grid grid-cols-2 gap-3">
        <label htmlFor={fromId} className="flex flex-col gap-1 text-base text-black">
          من
          <input
            id={fromId}
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="100"
            value={from}
            onChange={(event) => onFromChange(event.target.value)}
            className={inputClass}
          />
        </label>

        <label htmlFor={toId} className="flex flex-col gap-1 text-base text-black">
          الى
          <input
            id={toId}
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="200"
            value={to}
            onChange={(event) => onToChange(event.target.value)}
            className={inputClass}
          />
        </label>
      </div>
    </div>
  );
}
