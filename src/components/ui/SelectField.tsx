import { useId, useRef, useState } from "react";
import chevronIcon from "@/assets/icons/chevron-down.svg";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps {
  label: string;
  options: readonly SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function SelectField({
  label,
  options,
  value,
  onChange,
  placeholder = "اختر",
  disabled = false,
  className = "",
}: SelectFieldProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selected = options.find(
    (option) => option.value === value
  );

  return (
    <div
      className={`relative w-full max-w-[17.125rem] ${className}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-expanded={open && !disabled}
        aria-controls={id}
        aria-label={`${label}: ${selected?.label ?? placeholder}`}
        onClick={() => setOpen((current) => !current)}
        className={[
          "flex min-h-10 w-full items-center justify-between",
          "gap-3 rounded-select border-2",
          "border-secondary-hover bg-surface px-3",
          "text-body text-ink disabled:opacity-50",
        ].join(" ")}
      >
        <span>{selected?.label ?? placeholder}</span>

        <img
          src={chevronIcon}
          alt=""
          className={open && !disabled ? "rotate-180" : ""}
        />
      </button>

      <div
        id={id}
        hidden={!open || disabled}
        className="absolute inset-x-0 top-full z-20 mt-2 rounded-select bg-section p-1 shadow-dropdown"
        role="group"
        aria-label={label}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => {
              onChange(option.value);
              setOpen(false);
              triggerRef.current?.focus();
            }}
            className={[
              "block min-h-8 w-full rounded-select",
              "px-3 py-1 text-start text-sm font-semibold",
              option.value === value
                ? "bg-secondary-hover text-on-primary"
                : "text-ink hover:bg-primary-soft",
            ].join(" ")}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
