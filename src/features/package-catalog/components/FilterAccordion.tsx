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
  defaultOpen = false,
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
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-card border-2 border-secondary bg-surface px-4 py-2 text-body text-ink transition-colors duration-200 hover:border-field-focus motion-reduce:transition-none"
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
          className="mt-1 flex flex-col gap-1 overflow-hidden rounded-card bg-section p-1 shadow-dropdown"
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
                    "w-full rounded-lg px-4 py-2 text-start text-body",
                    "transition-colors motion-reduce:transition-none",
                    selected
                      ? "bg-primary font-bold text-on-primary"
                      : "text-ink hover:bg-secondary/40",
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
