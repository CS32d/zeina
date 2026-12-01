import { bookingExtras } from "@/mocks/booking";
import type { BookingDraft } from "../types";
import type { CartItem } from "./BookingCart";

interface BookingSummaryProps {
  draft: BookingDraft;
  items: CartItem[];
}

export function BookingSummary({
  draft,
  items,
}: BookingSummaryProps) {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const quantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const extras = bookingExtras
    .filter(extra => draft.extras.includes(extra.id))
    .map(extra => extra.label)
    .join("، ");

  const rows = [
    ["الكمية في السلة", String(quantity)],
    ["سعر التأجير اليومي", `$${total.toFixed(2)}`],
    ["رسوم توصيل",
      draft.setupMethod === "self" ? "$0" : "غير محددة"],
    ["رسوم تركيب",
      draft.setupMethod === "self" ? "$0" : "غير محددة"],
    ["رسوم تأمين", "غير محددة"],
    ["التاريخ", draft.date],
    ["العنوان", draft.address || "غير محدد"],
    ["طريقة التجهيز",
      draft.setupMethod === "team"
        ? "فريق المنصة"
        : "تركيب ذاتي"],
    ["الإضافات", extras || "لا يوجد"],
  ];

  return (
    <aside className="booking-summary">
      <h2>تفاصيل الحجز</h2>

      <div className="booking-summary-card">
        <h3>
          {items.map(item => item.name).join("، ")
            || "السلة فارغة"}
        </h3>

        <dl className="summary-rows">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {draft.notes && (
          <p className="summary-notes">
            الملاحظات: {draft.notes}
          </p>
        )}

        <div className="summary-total">
          <span>مجموع الإيجار اليومي</span>
          <strong dir="ltr">${total.toFixed(2)}</strong>
        </div>

        <p className="summary-notice">
          السعر تجريبي ولا يشمل الرسوم غير المحددة
          أو تكلفة الإضافات. يتم تحديد المبلغ النهائي
          عند الربط مع نظام الحجز.
        </p>

        <p className="summary-notice">
          يتم احتجاز مبلغ التأمين حتى إرجاع القطع
          وفحص حالتها.
        </p>
      </div>
    </aside>
  );
}
