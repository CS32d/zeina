import { daysOf, formatFullDate, money } from "../utils";

import type { useBookingDetailsPage } from "../hooks/useBookingDetailsPage";

export function BookingDetailsStrip({ data, days }: { data: NonNullable<ReturnType<typeof useBookingDetailsPage>["booking"]["data"]>; days: ReturnType<typeof daysOf> }) {
  return (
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
  );
}
