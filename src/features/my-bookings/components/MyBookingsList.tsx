import { Link } from "react-router";
import { Eye, Trash2 } from "lucide-react";

import { getApiErrorMessage } from "@/services/api-error";

import { canCancel, daysOf, formatDay, money, statusLabel, statusTone } from "../utils";

import type { useMyBookingsPage } from "../hooks/useMyBookingsPage";

export function MyBookingsList({ bookings, list, cancel, setCancelError, setTarget }: Pick<ReturnType<typeof useMyBookingsPage>, "bookings" | "list" | "cancel" | "setCancelError" | "setTarget">) {
  return (
    <>
        {bookings.isPending ? (
          <p role="status" className="my-bookings-empty">
            جاري تحميل الحجوزات...
          </p>
        ) : bookings.isError ? (
          <p role="alert" className="my-bookings-empty text-error">
            {getApiErrorMessage(bookings.error)}
          </p>
        ) : list.length === 0 ? (
          <p className="my-bookings-empty">لا توجد حجوزات</p>
        ) : (
          <ul className="my-bookings-list">
            {list.map((booking) => {
              const days = daysOf(
                booking.startDate,
                booking.endDate,
                booking.days,
              );

              return (
                <li key={booking.id} className="my-booking-row">
                  <div className="my-booking-id">
                    <span>رقم الحجز</span>
                    <strong>{booking.id}</strong>
                  </div>

                  <div className="my-booking-dates">
                    <span>
                      {formatDay(booking.startDate)} - {formatDay(booking.endDate)}
                    </span>
                    {days !== null && <span>مدة التأجير : {days} أيام</span>}
                  </div>

                  <div className="my-booking-status">
                    <span className={`booking-chip ${statusTone(booking.status)}`}>
                      {statusLabel(booking.status)}
                    </span>
                    <strong dir="ltr">{money(booking.total)}</strong>
                  </div>

                  <div className="my-booking-actions">
                    <Link
                      to={`/my-bookings/${booking.id}`}
                      aria-label={`عرض الحجز ${booking.id}`}
                    >
                      <Eye size={22} aria-hidden="true" />
                    </Link>

                    {canCancel(booking.status) && (
                      <button
                        type="button"
                        aria-label={`إلغاء الحجز ${booking.id}`}
                        onClick={() => {
                          cancel.reset();
                          setCancelError("");
                          setTarget(booking);
                        }}
                      >
                        <Trash2 size={22} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
    </>
  );
}
