import { useId } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface RadioProps
  extends Omit<ComponentPropsWithRef<"input">, "type"> {
  label?: ReactNode;
}

export function Radio({
  label,
  id,
  className = "",
  disabled,
  ...props
}: RadioProps) {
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
        type="radio"
        disabled={disabled}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="grid size-6 shrink-0 place-items-center rounded-pill border-2 border-secondary-hover bg-surface transition-colors duration-200 peer-checked:border-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-primary peer-checked:[&>span]:scale-100 motion-reduce:transition-none"
      >
        <span className="size-3 scale-0 rounded-pill bg-primary transition-transform duration-200 motion-reduce:transition-none" />
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
