import axios from "axios";
import { Link } from "react-router";

import { getApiErrorMessage } from "@/services/api-error";

/** Clean error state for the details page: 404 gets its own Arabic message. */
export function BookingLoadError({
  error,
  onRetry,
}: {
  error: unknown;
  onRetry: () => void;
}) {
  const notFound = axios.isAxiosError(error) && error.response?.status === 404;

  return (
    <section dir="rtl" className="booking-details">
      <div className="my-bookings-container" role="alert">
        <h1>{notFound ? "الحجز غير موجود" : "تعذر تحميل الحجز"}</h1>
        <p className="my-bookings-empty">
          {notFound
            ? "لم نجد هذا الحجز في حسابك. ربما تم حذف الرابط أو أنه يخص حساباً آخر."
            : getApiErrorMessage(error)}
        </p>
        <div className="flex gap-3">
          {!notFound && (
            <button type="button" className="booking-back" onClick={onRetry}>
              إعادة المحاولة
            </button>
          )}
          <Link to="/my-bookings" className="booking-back">
            العودة إلى حجوزاتي
          </Link>
        </div>
      </div>
    </section>
  );
}
