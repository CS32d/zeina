import type { ComponentPropsWithRef } from "react";

export interface FilterChipProps
  extends ComponentPropsWithRef<"button"> {
  selected?: boolean;
}

export function FilterChip({
  selected = false,
  className = "",
  type = "button",
  children,
  ...props
}: FilterChipProps) {
  return (
    <button
      {...props}
      type={type}
      aria-pressed={selected}
      className={[
        "inline-flex min-h-14 items-center justify-center",
        "rounded-card px-5 py-2 shadow-filter",
        "transition-colors duration-200",
        "motion-reduce:transition-none",
        "disabled:opacity-50",
        selected
          ? "bg-primary text-white text-2xl font-bold leading-8"
          : "bg-primary-soft text-ink text-xl leading-7 enabled:hover:bg-secondary",
        className,
      ].join(" ")}
    >
      {children}
    </button>
  );
}
