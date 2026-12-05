import { useId, useRef } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";

export function useOtpInput({ value, onChange, length }: { value: string; onChange: (value: string) => void; length: number }) {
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

  return { messageId, refs, digits, focusAt, update, handleKeyDown, handlePaste };
}
