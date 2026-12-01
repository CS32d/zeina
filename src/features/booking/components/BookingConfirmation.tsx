import type { Ref } from "react";
import { Button } from "@/components/ui";

interface BookingConfirmationProps {
  dialogRef: Ref<HTMLDialogElement>;
  date: string;
}

export function BookingConfirmation({
  dialogRef,
  date,
}: BookingConfirmationProps) {
  return (
    <dialog
      ref={dialogRef}
      className="booking-confirmation"
      aria-labelledby="confirmation-title"
    >
      <div className="confirmation-content">
        <div className="confirmation-icon" aria-hidden="true">
          <svg
            viewBox="0 0 80 80"
            fill="none"
            width="80"
            height="80"
          >
            <circle
              className="confirmation-circle"
              cx="40"
              cy="40"
              r="34"
              stroke="currentColor"
              strokeWidth="4"
            />

            <path
              className="confirmation-check"
              d="M24 41L35 52L57 29"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h2 id="confirmation-title">
          تمت مراجعة الحجز بنجاح
        </h2>

        <p>تاريخ الحجز: {date}</p>

        <p className="confirmation-notice">
          معاينة تجريبية — لم يتم إرسال طلب حقيقي
          أو خصم أي مبلغ.
        </p>

        <form method="dialog">
          <Button type="submit">حسناً</Button>
        </form>
      </div>
    </dialog>
  );
}
