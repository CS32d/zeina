import type { ColorOption } from "../types";

export interface ColorFilterProps {
  options: readonly ColorOption[];
  value: string | null;
  onChange: (value: string | null) => void;
}

export function ColorFilter({ options, value, onChange }: ColorFilterProps) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="p-2.5 text-lg font-semibold text-black">الالوان</h3>

      <div className="grid w-[11.75rem] grid-cols-4 gap-5 px-2.5">
        {options.map((color) => {
          const selected = color.id === value;

          return (
            <button
              key={color.id}
              type="button"
              aria-label={color.label}
              aria-pressed={selected}
              onClick={() => onChange(selected ? null : color.id)}
              style={{ backgroundColor: color.hex }}
              className={[
                "size-8 rounded-full transition-shadow",
                selected ? "ring-2 ring-primary ring-offset-2" : "",
              ].join(" ")}
            />
          );
        })}
      </div>
    </div>
  );
}
