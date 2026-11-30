import type {
  ComponentPropsWithRef,
  ReactNode,
} from "react";

import arrowDefault from "@/assets/icons/arrow-default.svg";
import arrowActive from "@/assets/icons/arrow-active.svg";

export interface IconButtonProps
  extends ComponentPropsWithRef<"button"> {
  label: string;
  icon?: ReactNode;
  direction?: "right" | "left";
}

export function IconButton({
  label,
  icon,
  direction = "right",
  className = "",
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      className={[
        "group relative inline-flex size-12 shrink-0",
        "items-center justify-center rounded-pill",
        "border-2 border-primary bg-page text-primary",
        "enabled:hover:bg-primary-hover",
        "enabled:active:bg-primary-active",
        "enabled:hover:text-on-primary",
        "shadow-control transition-colors duration-200",
        "motion-reduce:transition-none",
        "disabled:opacity-50",
        className,
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "flex items-center justify-center",
          direction === "left" ? "rotate-180" : "",
        ].join(" ")}
      >
        {icon ?? (
          <>
            <img
              src={arrowDefault}
              alt=""
              className="block group-hover:hidden group-active:hidden group-disabled:block"
            />
            <img
              src={arrowActive}
              alt=""
              className="hidden group-hover:block group-active:block group-disabled:hidden"
            />
          </>
        )}
      </span>
    </button>
  );
}
