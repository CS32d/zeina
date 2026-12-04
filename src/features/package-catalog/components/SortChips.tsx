import { FilterChip } from "@/components/ui";
import type { SortKey } from "../types";

export interface SortChipsProps {
  options: readonly { key: SortKey; label: string }[];
  value: SortKey;
  onChange: (value: SortKey) => void;
}

export function SortChips({ options, value, onChange }: SortChipsProps) {
  return (
    <div className="flex flex-col items-start gap-2">
      <h3 className="text-base font-bold text-black">الأكثر شيوعا</h3>

      <div className="grid w-full grid-cols-2 gap-2">
        {options.map((option) => (
          <FilterChip
            key={option.key}
            size="sm"
            selected={option.key === value}
            onClick={() => onChange(option.key)}
            className="w-full"
          >
            {option.label}
          </FilterChip>
        ))}
      </div>
    </div>
  );
}
