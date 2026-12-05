import { Alert, Button } from "@/components/ui";
import type { BookingQuote } from "@/types/booking.types";

import type { CartItem } from "./BookingCart";
import { money } from "../utils/bookingSummaryMoney";

export function BookingReviewSummary({ items, eventTypeName, rows, waiting, quote, onConfirm, submitting, onBack, quoteError, submitError }: { items: CartItem[]; eventTypeName: string; rows: [string, string][]; waiting: boolean; quote?: BookingQuote; onConfirm: () => void; submitting: boolean; onBack: () => void; quoteError: string; submitError: string }) {
  return (
    <section className="booking-review-card">
      <h2>مراجعة تفاصيل الحجز</h2>

      <div className="review-heading">
        <h3>{items.map((item) => item.name).join("، ") || "السلة فارغة"}</h3>
        {eventTypeName && <span className="review-chip">{eventTypeName}</span>}
      </div>

      <dl className="summary-rows">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="summary-total">
        <span>الاجمالي</span>
        <strong dir="ltr">{waiting ? "..." : money(quote?.total)}</strong>
      </div>

      <div className="review-actions">
        <Button onClick={onConfirm} loading={submitting}>
          تأكيد الحجز
        </Button>
        <Button variant="secondary" onClick={onBack}>
          رجوع
        </Button>
      </div>

      {quoteError && (
        <Alert variant="info">{quoteError}</Alert>
      )}
      {submitError && <Alert variant="info">{submitError}</Alert>}

      <p className="summary-notice">
        عند التأكيد يُحتجز المبلغ الإجمالي من المحفظة، ويُحتجز
        مبلغ التأمين حتى إرجاع القطع وفحص حالتها.
      </p>
    </section>
  );
}
