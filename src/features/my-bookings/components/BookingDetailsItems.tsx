import { money, statusLabel, statusTone } from "../utils";

import type { useBookingDetailsPage } from "../hooks/useBookingDetailsPage";

export function BookingDetailsItems({ data }: { data: NonNullable<ReturnType<typeof useBookingDetailsPage>["booking"]["data"]> }) {
  return (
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
  );
}
