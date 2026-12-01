import { useId, useState } from "react";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import type { FilterOption } from "../types";

export interface FilterAccordionProps {
  title: string;
  options: readonly FilterOption[];
  /** Selected option id, or null. Clicking the selected option clears it. */
  value: number | null;
  onChange: (value: number | null) => void;
  defaultOpen?: boolean;
}

export function FilterAccordion({
  title,
  options,
  value,
  onChange,
  defaultOpen = true,
}: FilterAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="w-full">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-11 w-full items-center justify-between rounded-lg border-2 border-primary bg-surface px-3 text-base text-ink"
      >
        <span>{title}</span>
        <img
          src={chevronIcon}
          alt=""
          aria-hidden="true"
          className={`size-5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          id={panelId}
          className="mt-1 flex flex-col gap-1 overflow-hidden rounded-lg bg-section p-0 shadow-dropdown"
        >
          {options.map((option) => {
            const selected = option.id === value;

            return (
              <li key={option.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onChange(selected ? null : option.id)}
                  className={[
                    "w-full px-4 py-2 text-start text-sm",
                    "border-s-4 transition-colors motion-reduce:transition-none",
                    selected
                      ? "border-primary bg-primary font-bold text-on-primary"
                      : "border-transparent text-ink hover:border-secondary",
                  ].join(" ")}
                >
                  {option.name}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
