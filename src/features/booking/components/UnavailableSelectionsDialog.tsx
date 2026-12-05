import { Button } from "@/components/ui";

import type { BookingShortage } from "@/types/booking.types";

import { DialogShell } from "./BookingDialogShell";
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
