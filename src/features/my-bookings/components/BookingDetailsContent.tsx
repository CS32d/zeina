import { Link } from "react-router";

import { getCancelErrorMessage } from "@/services/bookings.service";

import { CancelBookingDialog } from "../components/CancelBookingDialog";
import { BookingLoadError } from "../components/BookingLoadError";

import { daysOf } from "../utils";

import { useBookingDetailsPage } from "../hooks/useBookingDetailsPage";
import { BookingDetailsStrip } from "./BookingDetailsStrip";
import { BookingDetailsItems } from "./BookingDetailsItems";
import { BookingDetailsCost } from "./BookingDetailsCost";

export function BookingDetailsContent({ id }: { id: number }) {
  const { navigate, booking, cancel, open, setOpen, cancelError, setCancelError } = useBookingDetailsPage(id);
  if (booking.isPending) {
    return <p role="status" className="my-bookings-empty">جاري تحميل الحجز...</p>;
  }

  if (booking.isError) {
    return (
      <BookingLoadError
        error={booking.error}
        onRetry={() => void booking.refetch()}
      />
    );
  }

  const data = booking.data;
  const days = daysOf(data.startDate, data.endDate, data.days);

  return (
    <section dir="rtl" className="booking-details">
      <div className="my-bookings-container">
        <div className="booking-details-top">
          <h1>تفاصيل الحجز</h1>
          <Link to="/my-bookings" className="booking-back">
            رجوع
          </Link>
        </div>

        <BookingDetailsStrip data={data} days={days} />

        <div className="booking-details-body">
          <BookingDetailsItems data={data} />

          <BookingDetailsCost data={data} cancel={cancel} setCancelError={setCancelError} setOpen={setOpen} />
        </div>
      </div>

      <CancelBookingDialog
        open={open}
        status={data.status}
        pending={cancel.isPending}
        error={cancelError}
        onClose={() => setOpen(false)}
        onConfirm={() => {
          setCancelError("");
          cancel.mutate(id, {
            onSuccess: () => {
              setOpen(false);
              navigate("/my-bookings");
            },
            onError: (error) => setCancelError(getCancelErrorMessage(error)),
          });
        }}
      />
    </section>
  );
}
