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
        {options.map((option) => {
          const selected = option.key === value;

          return (
            <button
              key={option.key}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.key)}
              className={[
                "min-h-[42px] rounded-2xl px-3 py-2 text-base text-center",
                "transition-colors duration-200 motion-reduce:transition-none",
                selected
                  ? "bg-secondary-active"
                  : "hover:bg-secondary/40",
              ].join(" ")}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
