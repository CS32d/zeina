import { useState } from "react";
import { Link, Navigate } from "react-router";
import { Eye, Trash2 } from "lucide-react";

import { useCancelBooking, useMyBookings } from "@/hooks/useBookings";
import { getCancelErrorMessage } from "@/services/bookings.service";
import { useAuthStore } from "@/stores/auth.store";
import { getApiErrorMessage } from "@/services/api-error";
import type { MyBooking } from "@/types/booking.types";

import "@/features/booking/styles/booking-dialogs.css";
import { CancelBookingDialog } from "../components/CancelBookingDialog";
import "../styles/my-bookings.css";
import {
  canCancel,
  daysOf,
  formatDay,
  money,
  statusLabel,
  statusTone,
} from "../utils";

const tabs = [
  { key: "", label: "الكل" },
  { key: "ACCEPTED", label: "مقبولة" },
  { key: "PENDING", label: "قيد المراجعة" },
  { key: "REJECTED", label: "مرفوضة" },
] as const;

function MyBookingsContent() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [target, setTarget] = useState<MyBooking | null>(null);
  const [cancelError, setCancelError] = useState("");

  const bookings = useMyBookings(page, status);
  const cancel = useCancelBooking();

  const list = bookings.data?.bookings ?? [];
  const meta = bookings.data?.meta;

  return (
    <section dir="rtl" className="my-bookings">
      <div className="my-bookings-container">
        <h1>حجوزاتي</h1>

        <div className="my-bookings-tabs" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={status === tab.key}
              onClick={() => {
                setStatus(tab.key);
                setPage(1);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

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

        {meta && meta.totalPages > 1 && (
          <div className="my-bookings-pager">
            <button
              type="button"
              disabled={!meta.hasPreviousPage}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              السابق
            </button>

            <span>
              الصفحة {meta.page} من {meta.totalPages}
            </span>

            <button
              type="button"
              disabled={!meta.hasNextPage}
              onClick={() => setPage((current) => current + 1)}
            >
              التالي
            </button>
          </div>
        )}
      </div>

      <CancelBookingDialog
        open={target !== null}
        status={target?.status ?? ""}
        pending={cancel.isPending}
        error={cancelError}
        onClose={() => setTarget(null)}
        onConfirm={() => {
          if (!target) return;

          setCancelError("");
          cancel.mutate(target.id, {
            onSuccess: () => setTarget(null),
            onError: (error) => setCancelError(getCancelErrorMessage(error)),
          });
        }}
      />
    </section>
  );
}

export default function MyBookingsPage() {
  const user = useAuthStore((state) => state.user);
  const authenticated = useAuthStore((state) => state.isAuthenticated);

  if (!authenticated || !user || user.role !== "CUSTOMER") {
    return <Navigate to="/login" replace />;
  }

  return <MyBookingsContent key={user.id} />;
}
