import { useEffect, useMemo } from "react";
import { FileImage, X } from "lucide-react";

export interface UploadedFileRowProps {
  label: string;
  file: File;
  onRemove: () => void;
}

/** One uploaded document: label, preview link, size and remove button. */
export function UploadedFileRow({
  label,
  file,
  onRemove,
}: UploadedFileRowProps) {
  const previewUrl = useMemo(() => URL.createObjectURL(file), [file]);

  useEffect(() => () => URL.revokeObjectURL(previewUrl), [previewUrl]);

  return (
    <div className="flex min-h-11 items-center gap-3 rounded-card bg-surface px-3 py-2">
      <FileImage
        size={22}
        aria-hidden="true"
        className="shrink-0 text-primary"
      />

      <span className="text-caption text-black">{label}</span>

      <span aria-hidden="true" className="text-xs text-primary">•</span>

      <a
        href={previewUrl}
        target="_blank"
        rel="noreferrer"
        className="text-xs text-primary hover:underline"
      >
        رؤية
      </a>

      <span className="ms-auto text-[0.625rem] text-black" dir="ltr">
        {(file.size / (1024 * 1024)).toFixed(1)}MB
      </span>

      <button
        type="button"
        onClick={onRemove}
        aria-label={`إزالة ${label}`}
        className="grid size-6 place-items-center rounded-pill text-ink-muted transition-colors hover:bg-primary-soft hover:text-primary"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
