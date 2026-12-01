import { useId } from "react";
import type { ComponentPropsWithRef } from "react";

export interface CheckboxProps
  extends Omit<ComponentPropsWithRef<"input">, "type"> {
  label?: string;
}

export function Checkbox({
  label,
  id,
  className = "",
  disabled,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <label
      htmlFor={inputId}
      className={[
        "inline-flex items-center gap-3 text-body text-ink",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className,
      ].join(" ")}
    >
      <input
        {...props}
        id={inputId}
        type="checkbox"
        disabled={disabled}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="grid size-6 shrink-0 place-items-center rounded-select border-2 border-secondary-hover bg-surface text-transparent transition-colors duration-200 peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-primary motion-reduce:transition-none"
      >
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8.5 6.5 12 13 4.5" />
        </svg>
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
