import { useId, useRef, useState } from "react";
import type { DragEvent } from "react";
import { CloudUpload } from "lucide-react";

export interface FileDropzoneProps {
  title: string;
  hint?: string;
  /** Accepted MIME types, e.g. ["image/png", "image/jpeg"]. */
  accept?: readonly string[];
  maxSizeMB?: number;
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
  className?: string;
}

/**
 * Click-or-drop upload card (Figma "upload" card).
 * Validates type and size and reports the chosen file through onChange.
 */
export function FileDropzone({
  title,
  hint,
  accept = ["image/png", "image/jpeg"],
  maxSizeMB = 5,
  file,
  onChange,
  error,
  className = "",
}: FileDropzoneProps) {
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

  return (
    <div className={`flex w-full flex-col gap-2 ${className}`}>
      <label
        htmlFor={inputId}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={[
          "flex cursor-pointer flex-col items-center gap-3",
          "rounded-card border-2 border-dashed bg-surface px-4 py-6",
          "text-center shadow-dropdown transition-colors duration-200",
          "motion-reduce:transition-none",
          "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary",
          message
            ? "border-error"
            : dragging || file
              ? "border-primary"
              : "border-neutral-muted/60 hover:border-field-focus",
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          className="grid size-14 place-items-center rounded-pill bg-surface text-primary shadow-card"
        >
          <CloudUpload size={26} />
        </span>

        <span className="font-display text-heading-3 text-[#1d2e4a]">
          {file ? file.name : title}
        </span>

        <span className="text-caption text-ink-muted">
          {file
            ? `${(file.size / (1024 * 1024)).toFixed(1)}MB`
            : hint}
        </span>

        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept.join(",")}
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className="sr-only"
          onChange={(event) => {
            select(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
      </label>

      {message && (
        <p id={messageId} className="text-caption text-error">
          {message}
        </p>
      )}
    </div>
  );
}
