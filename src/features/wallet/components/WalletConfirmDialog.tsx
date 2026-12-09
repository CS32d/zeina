import { useEffect, useRef } from "react";
import { Wallet } from "lucide-react";

import { Button } from "@/components/ui";

interface WalletConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  /** Highlighted value under the message (for example the top-up amount). */
  highlight?: string;
  confirmLabel: string;
  cancelLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** In-app confirmation used by the wallet instead of window.confirm. */
export function WalletConfirmDialog({
  open,
  title,
  message,
  highlight,
  confirmLabel,
  cancelLabel = "إلغاء",
  loading = false,
  onConfirm,
  onCancel,
}: WalletConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      dir="rtl"
      className="wallet-dialog"
      aria-label={title}
      onClose={onCancel}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <span className="wallet-dialog-icon" aria-hidden="true">
        <Wallet />
      </span>

      <h2 className="wallet-dialog-title">{title}</h2>
      <p className="wallet-dialog-text">{message}</p>

      {highlight && (
        <p className="wallet-dialog-amount" dir="ltr">
          {highlight}
        </p>
      )}

      <div className="wallet-dialog-actions">
        <Button fullWidth loading={loading} onClick={onConfirm}>
          {confirmLabel}
        </Button>
        <Button fullWidth variant="secondary" onClick={onCancel}>
          {cancelLabel}
        </Button>
      </div>
    </dialog>
  );
}
