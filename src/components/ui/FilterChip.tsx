import type { ComponentPropsWithRef } from "react";

export interface FilterChipProps
  extends ComponentPropsWithRef<"button"> {
  selected?: boolean;
  size?: "md" | "sm";
}

const sizes = {
  md: "min-h-14 rounded-card px-5 py-2",
  sm: "min-h-[2.625rem] rounded-2xl px-3 py-2",
};

const tones = {
  md: {
    selected: "bg-primary text-white text-2xl font-bold leading-8",
    unselected:
      "bg-primary-soft text-ink text-xl leading-7 enabled:hover:bg-secondary",
  },
  sm: {
    selected: "bg-primary text-on-primary text-base font-bold leading-6",
    unselected:
      "bg-primary-soft text-ink text-base leading-6 enabled:hover:bg-secondary",
  },
};

export function FilterChip({
  selected = false,
  size = "md",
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
        "inline-flex items-center justify-center shadow-filter",
        "transition-colors duration-200",
        "motion-reduce:transition-none",
        "disabled:opacity-50",
        sizes[size],
        selected ? tones[size].selected : tones[size].unselected,
        className,
      ].join(" ")}
    >
      {children}
    </button>
  );
}
