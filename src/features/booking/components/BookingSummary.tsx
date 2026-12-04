import { Alert, Button } from "@/components/ui";
import type { BookingQuote } from "@/types/booking.types";
import type { BookingDraft } from "../types";
import type { CartItem } from "./BookingCart";

interface BookingSummaryProps {
  draft: BookingDraft;
  items: CartItem[];
  eventTypeName: string;
  quote?: BookingQuote;
  quoteLoading?: boolean;
  quoteError?: string;
  /** Wallet available balance (GET /wallet/me), null while unknown. */
  walletAvailable?: number | null;
  submitting?: boolean;
  submitError?: string;
  onConfirm: () => void;
  onBack: () => void;
}

function money(value: number | null | undefined, fallback = "—") {
  return value === null || value === undefined
    ? fallback
    : `$${value.toFixed(2)}`;
}

/** Figma "مراجعة تفاصيل الحجز": details card + wallet card. */
export function BookingSummary({
  draft,
  items,
  eventTypeName,
  quote,
  quoteLoading = false,
  quoteError = "",
  walletAvailable = null,
  submitting = false,
  submitError = "",
  onConfirm,
  onBack,
}: BookingSummaryProps) {
  const waiting = quoteLoading && !quote;

  const dailyTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const remaining =
    walletAvailable !== null && quote?.total != null
      ? walletAvailable - quote.total
      : null;

  let status: { text: string; ok: boolean } | null = null;

  if (quote && !quoteLoading) {
    if (!quote.available) {
      status = { text: "بعض القطع غير متوفرة في الفترة المختارة", ok: false };
    } else if (quote.walletCovers === false) {
      status = { text: "رصيد المحفظة لا يغطي المبلغ المطلوب", ok: false };
    } else if (quote.walletCovers === true) {
      status = { text: "جميع القطع متوفرة ورصيدك كافي", ok: true };
    }
  }

  const rows: [string, string][] = [
    ["تاريخ الاستلام", draft.date],
    ["تاريخ الارجاع", draft.endDate || draft.date],
    ["مدة التأجير", quote?.days != null ? `${quote.days} يوم` : "—"],
    [
      "طريقة الاستلام",
      draft.setupMethod === "team" ? "فريق التركيب" : "استلام وتركيب ذاتي",
    ],
    ["سعر التأجير اليومي", money(dailyTotal)],
    ["إجمالي الإيجار", waiting ? "..." : money(quote?.rental)],
    ["رسوم التوصيل والتركيب", waiting ? "..." : money(quote?.serviceFee, "$0")],
    ["مبلغ التأمين", waiting ? "..." : money(quote?.insurance)],
    ["العنوان", draft.address || "غير محدد"],
  ];

  return (
    <>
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

      <aside className="booking-wallet-card">
        <h2>المحفظة</h2>

        <div className="wallet-box">
          <span>الرصيد الحالي</span>
          <strong dir="ltr">{money(walletAvailable)}</strong>
        </div>

        <div className="wallet-box">
          <span>الرصيد المتبقي</span>
          <strong dir="ltr">{money(remaining)}</strong>
        </div>

        {status && (
          <p className={status.ok ? "summary-status ok" : "summary-status bad"}>
            {status.text}
          </p>
        )}
      </aside>
    </>
  );
}
