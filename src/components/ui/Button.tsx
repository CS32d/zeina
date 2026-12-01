import type {
  ComponentPropsWithRef,
  ReactNode,
} from "react";

export interface ButtonProps
  extends ComponentPropsWithRef<"button"> {
  variant?: "primary" | "secondary";
  loading?: boolean;
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

const variants = {
  primary: [
    "border-transparent",
    "bg-primary text-on-primary",
    "enabled:hover:bg-primary-hover",
    "enabled:active:bg-primary-active",
  ].join(" "),

  secondary: [
    "border-secondary",
    "bg-primary-soft text-ink",
    "enabled:hover:bg-secondary-hover",
    "enabled:hover:text-on-primary",
    "enabled:hover:border-border",
    "enabled:active:bg-secondary-active",
    "enabled:active:text-ink",
    "enabled:active:border-border",
  ].join(" "),
};

export function Button({
  variant = "primary",
  loading = false,
  fullWidth = false,
  disabled = false,
  startIcon,
  endIcon,
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "inline-flex min-h-13 items-center",
        "justify-center gap-2",
        "rounded-control border-2 px-4 py-3",
        "font-display text-button shadow-control",
        "transition-colors duration-200",
        "motion-reduce:transition-none",
        "disabled:cursor-not-allowed",
        "disabled:opacity-50",
        fullWidth ? "w-full" : "min-w-40",
        variants[variant],
        className,
      ].join(" ")}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-5 shrink-0 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none"
        />
      ) : (
        startIcon && (
          <span aria-hidden="true" className="shrink-0">
            {startIcon}
          </span>
        )
      )}

      <span>{children}</span>

      {!loading && endIcon && (
        <span aria-hidden="true" className="shrink-0">
          {endIcon}
        </span>
      )}
    </button>
  );
}
