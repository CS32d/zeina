import { useId } from "react";
import type {
  ComponentPropsWithRef,
  ReactNode,
} from "react";

export interface InputProps
  extends ComponentPropsWithRef<"input"> {
  label: string;
  error?: string;
  hint?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  wrapperClassName?: string;
}

export function Input({
  label,
  error,
  hint,
  startIcon,
  endIcon,
  id,
  className = "",
  wrapperClassName = "",
  disabled,
  required,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;

  const describedBy = [
    props["aria-describedby"],
    error || hint ? messageId : undefined,
  ].filter(Boolean).join(" ");

  return (
    <div className={`flex w-full flex-col gap-3 ${wrapperClassName}`}>
      <label
        htmlFor={inputId}
        className="text-label text-ink"
      >
        {label}
        {required && (
          <span className="ms-1 text-error">*</span>
        )}
      </label>

      <div
        className={[
          "flex min-h-12 items-center gap-2",
          "rounded-card border-2 bg-surface px-3",
          "transition-colors duration-200",
          "motion-reduce:transition-none",
          error
            ? "border-error"
            : "border-secondary-hover hover:border-field-focus focus-within:border-field-focus",
          "focus-within:ring-1 focus-within:ring-primary",
          disabled ? "opacity-50" : "",
        ].join(" ")}
      >
        {startIcon && (
          <span aria-hidden="true" className="shrink-0">
            {startIcon}
          </span>
        )}

        <input
          {...props}
          id={inputId}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={describedBy || undefined}
          className={[
            "min-w-0 flex-1 bg-transparent py-3",
            "text-input leading-6 text-ink",
            "placeholder:text-ink-muted-alt",
            "outline-none focus-visible:outline-none",
            "disabled:cursor-not-allowed",
            className,
          ].join(" ")}
        />

        {endIcon && (
          <span aria-hidden="true" className="shrink-0">
            {endIcon}
          </span>
        )}
      </div>

      {(error || hint) && (
        <p
          id={messageId}
          className={`text-caption ${
            error ? "text-error" : "text-ink-muted"
          }`}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}
