import { Button } from "@/components/ui";

import { DeliverySchedule } from "../unwired/DeliverySchedule";
import { EditBookingDateButton } from "../unwired/EditBookingDateButton";
import { canCancel, money } from "../utils";

import type { useBookingDetailsPage } from "../hooks/useBookingDetailsPage";

export function BookingDetailsCost({ data, cancel, setCancelError, setOpen }: { data: NonNullable<ReturnType<typeof useBookingDetailsPage>["booking"]["data"]> } & Pick<ReturnType<typeof useBookingDetailsPage>, "cancel" | "setCancelError" | "setOpen">) {
  return (
    <aside className="booking-details-card">
      <h2>معلومات التوصيل والتكلفة</h2>

      <dl className="booking-cost">
        <div>
          <dt>طريقة الاستلام</dt>
          <dd>
            {data.fulfillment === "DELIVERY"
              ? "فريق المنصة"
              : data.fulfillment === "SELF_PICKUP"
                ? "تركيب ذاتي"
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
  );
}
