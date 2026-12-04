import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";

import { Button } from "@/components/ui";
import { useBooking, useCancelBooking } from "@/hooks/useBookings";
import { getCancelErrorMessage } from "@/services/bookings.service";
import { useAuthStore } from "@/stores/auth.store";

import "@/features/booking/styles/booking-dialogs.css";
import { CancelBookingDialog } from "../components/CancelBookingDialog";
import { BookingLoadError } from "../components/BookingLoadError";
import { DeliverySchedule } from "../unwired/DeliverySchedule";
import { EditBookingDateButton } from "../unwired/EditBookingDateButton";
import "../styles/my-bookings.css";
import {
  canCancel,
  daysOf,
  formatFullDate,
  money,
  statusLabel,
  statusTone,
} from "../utils";

function BookingDetailsContent({ id }: { id: number }) {
  const navigate = useNavigate();
  const booking = useBooking(id);
  const cancel = useCancelBooking();
  const [open, setOpen] = useState(false);
  const [cancelError, setCancelError] = useState("");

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

        <div className="booking-details-strip">
          <div>
            <span>مدة التأجير</span>
            <strong>{days !== null ? `${days} أيام` : "—"}</strong>
          </div>
          <div>
            <span>تاريخ الاستلام</span>
            <strong>{formatFullDate(data.startDate)}</strong>
          </div>
          <div>
            <span>تاريخ الارجاع</span>
            <strong>{formatFullDate(data.endDate)}</strong>
          </div>
          <div>
            <span>المبلغ الاجمالي</span>
            <strong dir="ltr">{money(data.total)}</strong>
          </div>
        </div>

        <div className="booking-details-body">
          <section className="booking-details-card">
            <h2>محتويات الحجز</h2>

            <div className="booking-details-status">
              <span className={`booking-chip ${statusTone(data.status)}`}>
                {statusLabel(data.status)}
              </span>
              <span>رقم الحجز {data.id}</span>
            </div>

            {data.rejectionReason && (
              <p className="booking-details-reason">
                سبب الرفض: {data.rejectionReason}
              </p>
            )}

            {data.lines.length === 0 ? (
              <p className="my-bookings-empty">لا تتوفر تفاصيل المحتويات</p>
            ) : (
              <ul className="booking-lines">
                {data.lines.map((line, index) => (
                  <li key={`${line.name}-${index}`}>
                    {line.image && <img src={line.image} alt="" />}
                    <strong>{line.name}</strong>
                    {line.includes.length > 0 && (
                      <small className="booking-line-includes">
                        {line.includes.join("، ")}
                      </small>
                    )}
                    {line.quantity !== null && <span>الكمية : {line.quantity}</span>}
                    {line.price !== null && (
                      <span>
                        <bdi dir="ltr">{money(line.price)}</bdi> / يوم
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <aside className="booking-details-card">
            <h2>معلومات التوصيل والتكلفة</h2>

            <dl className="booking-cost">
              <div>
                <dt>طريقة الاستلام</dt>
                <dd>
                  {data.fulfillment === "DELIVERY"
                    ? "فريق التركيب"
                    : data.fulfillment === "SELF_PICKUP"
                      ? "استلام وتركيب ذاتي"
                      : "—"}
                </dd>
              </div>
              <div>
                <dt>العنوان</dt>
                <dd>{data.address || "—"}</dd>
              </div>
              <DeliverySchedule />
              {data.eventTypeName && (
                <div>
                  <dt>نوع المناسبة</dt>
                  <dd>{data.eventTypeName}</dd>
                </div>
              )}
              <div>
                <dt>سعر التأجير</dt>
                <dd dir="ltr">{money(data.rental)}</dd>
              </div>
              <div>
                <dt>رسوم التوصيل والتركيب</dt>
                <dd dir="ltr">{money(data.serviceFee)}</dd>
              </div>
              <div>
                <dt>
                  رسوم تأمين
                  {data.insurancePercent !== null && (
                    <span dir="ltr"> ({data.insurancePercent}%)</span>
                  )}
                </dt>
                <dd dir="ltr">{money(data.insurance)}</dd>
              </div>
              {(data.cancellationFee ?? 0) > 0 && (
                <div>
                  <dt>رسوم الإلغاء</dt>
                  <dd dir="ltr">{money(data.cancellationFee)}</dd>
                </div>
              )}
              {(data.lateFee ?? 0) > 0 && (
                <div>
                  <dt>
                    رسوم التأخير
                    {(data.lateDays ?? 0) > 0 && ` (${data.lateDays} أيام)`}
                  </dt>
                  <dd dir="ltr">{money(data.lateFee)}</dd>
                </div>
              )}
            </dl>

            <p className="booking-cost-total">
              الاجمالي <span dir="ltr">{money(data.total)}</span>
            </p>

            {canCancel(data.status) && <EditBookingDateButton />}

            {canCancel(data.status) && (
              <Button
                variant="secondary"
                onClick={() => {
                  cancel.reset();
                  setCancelError("");
                  setOpen(true);
                }}
              >
                إلغاء الحجز
              </Button>
            )}
          </aside>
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

export default function BookingDetailsPage() {
  const params = useParams();
  const user = useAuthStore((state) => state.user);
  const authenticated = useAuthStore((state) => state.isAuthenticated);
  const id = Number(params.id);

  if (!authenticated || !user || user.role !== "CUSTOMER") {
    return <Navigate to="/login" replace />;
  }

  if (!Number.isInteger(id) || id <= 0) {
    return <Navigate to="/my-bookings" replace />;
  }

  return <BookingDetailsContent key={`${user.id}:${id}`} id={id} />;
}
