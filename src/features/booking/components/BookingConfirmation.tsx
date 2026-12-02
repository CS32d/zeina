import type { Ref } from "react";

import { BookingConfirmedCard } from "@/features/booking-confirmation/components/BookingConfirmedCar";

import "@/features/booking-confirmation/styles/booking-confirmed.css";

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
      className="booking-confirmation booking-confirmed"
      aria-label="تأكيد عملية الحجز"
      // Clicking the backdrop closes the dialog (Escape works natively).
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      <BookingConfirmedCard />
      <p className="sr-only">تاريخ الحجز: {date}</p>
    </dialog>
  );
}
