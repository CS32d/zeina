import { useEffect, useRef } from "react";

import { Button } from "@/components/ui";

interface CancelBookingDialogProps {
  open: boolean;
  status: string;
  pending: boolean;
  error: string;
  onConfirm: () => void;
  onClose: () => void;
}

/** Confirms the PATCH /bookings/{id}/cancel call (explicit user click). */
export function CancelBookingDialog({
  open,
  status,
  pending,
  error,
  onConfirm,
  onClose,
}: CancelBookingDialogProps) {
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
      className="booking-feedback"
      aria-label="إلغاء الحجز"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget && !pending) onClose();
      }}
    >
      <h2>إلغاء الحجز</h2>

      <p className="booking-feedback-text">
        {status === "ACCEPTED"
          ? "هذا الحجز مقبول، وسيتم خصم رسم إلغاء من إجمالي الإيجار. هل تريد المتابعة؟"
          : "الإلغاء مجاني ما دام الحجز قيد الانتظار. هل تريد إلغاء الحجز؟"}
      </p>

      {error && (
        <p role="alert" className="text-error">
          {error}
        </p>
      )}

      <div className="booking-feedback-actions">
        <Button onClick={onConfirm} loading={pending}>
          تأكيد الإلغاء
        </Button>
        <Button variant="secondary" disabled={pending} onClick={onClose}>
          رجوع
        </Button>
      </div>
    </dialog>
  );
}
