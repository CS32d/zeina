import { useId } from "react";
import type { ComponentPropsWithRef } from "react";

export interface TextareaProps
  extends ComponentPropsWithRef<"textarea"> {
  label?: string;
  error?: string;
  hint?: string;
  wrapperClassName?: string;
}

export function Textarea({
  label,
  error,
  hint,
  id,
  className = "",
  wrapperClassName = "",
  disabled,
  rows = 4,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const messageId = `${textareaId}-message`;

  return (
    <div className={`flex w-full flex-col gap-3 ${wrapperClassName}`}>
      {label && (
        <label htmlFor={textareaId} className="text-label text-ink">
          {label}
        </label>
      )}

      <textarea
        {...props}
        id={textareaId}
        rows={rows}
        disabled={disabled}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={error || hint ? messageId : props["aria-describedby"]}
        className={[
          "w-full resize-y rounded-card border-2 bg-surface px-3 py-3",
          "text-input leading-6 text-ink",
          "placeholder:text-ink-muted-alt",
          "outline-none transition-colors duration-200 motion-reduce:transition-none",
          "focus:border-field-focus focus:ring-1 focus:ring-primary",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error ? "border-error" : "border-secondary-hover hover:border-field-focus",
          className,
        ].join(" ")}
      />

      {(error || hint) && (
        <p
          id={messageId}
          className={`text-caption ${error ? "text-error" : "text-ink-muted"}`}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}
