import { useId, useRef, useState } from "react";
import type { DragEvent } from "react";

export function useFileDropzone({ accept, maxSizeMB, onChange, error }: { accept: readonly string[]; maxSizeMB: number; onChange: (file: File | null) => void; error?: string }) {
  const inputId = useId();
  const messageId = `${inputId}-message`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState("");

  const message = localError || error;

  const select = (next: File | undefined) => {
    if (!next) return;

    if (!accept.includes(next.type)) {
      setLocalError("نوع الملف غير مدعوم");
      return;
    }

    if (next.size > maxSizeMB * 1024 * 1024) {
      setLocalError(`حجم الملف يتجاوز ${maxSizeMB} ميغابايت`);
      return;
    }

    setLocalError("");
    onChange(next);
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    select(event.dataTransfer.files[0]);
  };

  return { inputId, messageId, inputRef, dragging, setDragging, message, select, handleDrop };
}
