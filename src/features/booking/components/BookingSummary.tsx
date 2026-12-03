import type { BookingQuote } from "@/types/booking.types";
import type { BookingDraft } from "../types";
import type { CartItem } from "./BookingCart";

interface BookingSummaryProps {
  draft: BookingDraft;
  items: CartItem[];
  quote?: BookingQuote;
  quoteLoading?: boolean;
  quoteError?: string;
}

function money(value: number | null | undefined, fallback = "—") {
  return value === null || value === undefined
    ? fallback
    : `$${value.toFixed(2)}`;
}

export function BookingSummary({
  draft,
  items,
  quote,
  quoteLoading = false,
  quoteError = "",
}: BookingSummaryProps) {
  const dailyTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const quantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const waiting = quoteLoading && !quote;

  const rows = [
    ["الكمية في السلة", String(quantity)],
    ["سعر التأجير اليومي", `$${dailyTotal.toFixed(2)}`],
    ["عدد الأيام", quote?.days != null ? String(quote.days) : "—"],
    ["إجمالي الإيجار", waiting ? "..." : money(quote?.rental)],
    ["رسوم التوصيل والتركيب", waiting ? "..." : money(quote?.serviceFee, "$0")],
    ["مبلغ التأمين", waiting ? "..." : money(quote?.insurance)],
    ["من", draft.date],
    ["إلى", draft.endDate || draft.date],
    ["العنوان", draft.address || "غير محدد"],
    ["طريقة التجهيز",
      draft.setupMethod === "team"
        ? "فريق المنصة"
        : "استلام وتركيب ذاتي"],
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

        <div className="summary-total">
          <span>المبلغ الإجمالي</span>
          <strong dir="ltr">
            {waiting ? "..." : money(quote?.total)}
          </strong>
        </div>

        {quoteError && (
          <p className="summary-notice" role="alert">{quoteError}</p>
        )}

        <p className="summary-notice">
          عند التأكيد يُحتجز المبلغ الإجمالي من المحفظة، ويُحتجز
          مبلغ التأمين حتى إرجاع القطع وفحص حالتها.
        </p>
      </div>
    </aside>
  );
}
