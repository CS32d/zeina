import type { ComponentPropsWithRef } from "react";

import searchIcon from "@/assets/icons/search.svg";

export interface SearchInputProps
  extends ComponentPropsWithRef<"input"> {
  label?: string;
  wrapperClassName?: string;
}

export function SearchInput({
  label = "البحث عن مناسبة",
  placeholder = "ابحث عن مناسبة",
  wrapperClassName = "",
  className = "",
  disabled,
  ...props
}: SearchInputProps) {
  return (
    <div
      className={[
        "flex min-h-16 w-full max-w-lg items-center gap-1",
        "rounded-control border-2 border-border",
        "bg-surface px-6 shadow-sm",
        "focus-within:border-field-focus",
        disabled ? "opacity-50" : "",
        wrapperClassName,
      ].join(" ")}
    >
      <img
        src={searchIcon}
        alt=""
        aria-hidden="true"
        className="block shrink-0"
      />

      <input
        {...props}
        type="search"
        aria-label={label}
        placeholder={placeholder}
        disabled={disabled}
        className={[
          "min-w-0 flex-1 bg-transparent",
          "py-3 text-sm text-ink",
          "placeholder:text-ink-muted",
          "outline-none focus-visible:outline-none",
          "disabled:cursor-not-allowed",
          className,
        ].join(" ")}
      />
    </div>
  );
}
