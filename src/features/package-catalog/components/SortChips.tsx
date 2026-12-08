import { FilterChip } from "@/components/ui";
import type { SortKey } from "../types";

export interface SortChipsProps {
  options: readonly { key: SortKey; label: string }[];
  value: SortKey;
  disabledKeys?: readonly SortKey[];
  onChange: (value: SortKey) => void;
}

export function SortChips({ options, value, onChange, disabledKeys = [] }: SortChipsProps) {
  return (
    <div className="flex flex-col items-start gap-2">
      <h3 className="text-base font-bold text-black">الأكثر شيوعا</h3>

      <div className="grid w-full grid-cols-2 gap-2">
        {options.map((option) => (
          <fieldset
            key={option.key}
            disabled={disabledKeys.includes(option.key)}
            className="min-w-0 disabled:opacity-50"
          >
          <FilterChip
            size="sm"
            selected={option.key === value && !disabledKeys.includes(option.key)}
            onClick={() => onChange(option.key)}
            className="w-full whitespace-nowrap lg:px-2 lg:text-sm"
          >
            {option.label}
          </FilterChip>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
