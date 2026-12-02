import { useId, useRef } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";

export interface OtpInputProps {
  /** Current code, up to `length` digits. */
  value: string;
  onChange: (value: string) => void;
  length?: number;
  label?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * One-time code field made of single-digit boxes.
 * Supports auto advance, backspace, arrow keys and pasting a full code.
 * Boxes are always laid out left to right, like the digits.
 */
export function OtpInput({
  value,
  onChange,
  length = 4,
  label = "رمز التحقق",
  error,
  disabled,
  className = "",
}: OtpInputProps) {
  const groupId = useId();
  const messageId = `${groupId}-message`;
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  const focusAt = (index: number) => {
    refs.current[Math.min(Math.max(index, 0), length - 1)]?.focus();
  };

  const update = (index: number, digit: string) => {
    const next = digits.slice();
    next[index] = digit;
    onChange(next.join(""));
  };

  const handleKeyDown = (index: number, event: KeyboardEvent) => {
    if (event.key === "Backspace" && !digits[index]) {
      event.preventDefault();
      if (index > 0) {
        update(index - 1, "");
        focusAt(index - 1);
      }
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusAt(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      focusAt(index + 1);
    }
  };

  const handlePaste = (event: ClipboardEvent) => {
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);

    if (!pasted) return;

    event.preventDefault();
    onChange(pasted);
    focusAt(pasted.length - 1);
  };

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div
        role="group"
        aria-label={label}
        aria-describedby={error ? messageId : undefined}
        dir="ltr"
        className="flex items-center justify-center gap-4"
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              refs.current[index] = element;
            }}
            value={digit}
            disabled={disabled}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            aria-label={`${label} ${index + 1}`}
            aria-invalid={error ? true : undefined}
            onChange={(event) => {
              const next = event.target.value.replace(/\D/g, "").slice(-1);
              update(index, next);
              if (next) focusAt(index + 1);
            }}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            onFocus={(event) => event.target.select()}
            className={[
              "size-14 rounded-card border-2 bg-surface text-center",
              "text-heading-3 text-ink outline-none",
              "transition-colors duration-200 motion-reduce:transition-none",
              "focus:ring-1 focus:ring-primary",
              "disabled:cursor-not-allowed disabled:opacity-50",
              error
                ? "border-error"
                : "border-secondary focus:border-field-focus",
            ].join(" ")}
          />
        ))}
      </div>

      {error && (
        <p id={messageId} className="text-caption text-error">
          {error}
        </p>
      )}
    </div>
  );
}
