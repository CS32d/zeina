import type { Ref } from "react";
import { Link } from "react-router";

import { BookingConfirmedCard } from "@/features/booking-confirmation/components/BookingConfirmedCar";

import "@/features/booking-confirmation/styles/booking-confirmed.css";

interface BookingConfirmationProps {
  dialogRef: Ref<HTMLDialogElement>;
  date: string;
  /** Where "عرض تفاصيل الحجز" goes (the created booking, else the list). */
  detailsTo: string;
}

export function BookingConfirmation({
  dialogRef,
  date,
  detailsTo,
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
      <BookingConfirmedCard
        action={
          <Link
            to={detailsTo}
            className="mt-2 inline-flex min-h-12 items-center rounded-pill bg-primary px-10 font-semibold text-on-primary"
          >
            عرض تفاصيل الحجز
          </Link>
        }
      />
      <p className="sr-only">تاريخ الحجز: {date}</p>
    </dialog>
  );
}
