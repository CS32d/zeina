import { useEffect, useRef } from "react";

import { Button } from "@/components/ui";
import sadBalloon from "@/assets/booking-feedback/sad-balloon.webp";
import type { BookingShortage } from "@/types/booking.types";

import "../styles/booking-dialogs.css";

interface DialogShellProps {
  open: boolean;
  title: string;
  label: string;
  onClose: () => void;
  children: React.ReactNode;
}

function DialogShell({ open, title, label, onClose, children }: DialogShellProps) {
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
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <img src={sadBalloon} alt="" className="booking-feedback-icon" />
      <h2>{title}</h2>
      {children}
    </dialog>
  );
}

function money(value: number | null) {
  return value === null ? "—" : `${value.toFixed(value % 1 ? 2 : 0)}$`;
}

interface InsufficientBalanceProps {
  open: boolean;
  required: number | null;
  current: number | null;
  onTopup: () => void;
  onClose: () => void;
}

/** Figma "الرصيد ناقص". */
export function InsufficientBalanceDialog({
  open,
  required,
  current,
  onTopup,
  onClose,
}: InsufficientBalanceProps) {
  return (
    <DialogShell
      open={open}
      title="رصيد محفظتك غير كافي"
      label="رصيد المحفظة غير كاف"
      onClose={onClose}
    >
      <p className="booking-feedback-text">
        اشحن محفظتك بالمبلغ المتبقي لتتمكن من إتمام حجزك.
      </p>

      <div className="booking-feedback-stats">
        <div>
          <span>الرصيد المطلوب</span>
          <strong dir="ltr">{money(required)}</strong>
        </div>
        <div>
          <span>الرصيد الحالي</span>
          <strong dir="ltr">{money(current)}</strong>
        </div>
      </div>

      <div className="booking-feedback-actions">
        <Button onClick={onTopup}>شحن المحفظة</Button>
        <Button variant="secondary" onClick={onClose}>رجوع</Button>
      </div>
    </DialogShell>
  );
}

interface UnavailableProps {
  open: boolean;
  shortages: readonly BookingShortage[];
  imageFor: (itemId: number | null) => string;
  onChangeDate: () => void;
  onEditContent: () => void;
}

/** Figma "الاختيارات غير متوفرة". */
export function UnavailableSelectionsDialog({
  open,
  shortages,
  imageFor,
  onChangeDate,
  onEditContent,
}: UnavailableProps) {
  return (
    <DialogShell
      open={open}
      title="بعض اختياراتك غير متوفرة"
      label="بعض الاختيارات غير متوفرة"
      onClose={onEditContent}
    >
      <p className="booking-feedback-text">
        للأسف، بعض قطع الديكور غير متوفرة بالكميات المطلوبة خلال الفترة المحددة.
      </p>

      <div className="booking-feedback-list">
        {shortages.map((line, index) => {
          const image = imageFor(line.itemId);

          return (
            <div key={`${line.itemId}-${index}`} className="booking-feedback-line">
              {image && <img src={image} alt="" />}
              <div>
                <strong>{line.name || `#${line.itemId ?? ""}`}</strong>
                <p>الكمية المطلوبة : {line.required ?? "—"}</p>
                <p>الكمية المتوفرة : {line.available ?? "—"}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="booking-feedback-actions">
        <Button onClick={onChangeDate}>تغيير التاريخ</Button>
        <Button variant="secondary" onClick={onEditContent}>تعديل محتوى</Button>
      </div>
    </DialogShell>
  );
}
