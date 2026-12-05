import { Button } from "@/components/ui";

import { DialogShell } from "./BookingDialogShell";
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
