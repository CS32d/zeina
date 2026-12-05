import { BookingWalletSummary } from "./BookingWalletSummary";
import { BookingReviewSummary } from "./BookingReviewSummary";

import type { BookingQuote } from "@/types/booking.types";
import type { BookingDraft } from "../types";
import type { CartItem } from "./BookingCart";
import { money } from "../utils/bookingSummaryMoney";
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
      draft.setupMethod === "team" ? "فريق المنصة" : "تركيب ذاتي",
    ],
    ["سعر التأجير اليومي", money(dailyTotal)],
    ["إجمالي الإيجار", waiting ? "..." : money(quote?.rental)],
    ["رسوم التوصيل والتركيب", waiting ? "..." : money(quote?.serviceFee, "$0")],
    ["مبلغ التأمين", waiting ? "..." : money(quote?.insurance)],
    ["العنوان", draft.address || "غير محدد"],
  ];

  return (
    <>
      <BookingReviewSummary items={items} eventTypeName={eventTypeName} rows={rows} waiting={waiting} quote={quote} onConfirm={onConfirm} submitting={submitting} onBack={onBack} quoteError={quoteError} submitError={submitError} />

      <BookingWalletSummary walletAvailable={walletAvailable} remaining={remaining} status={status} />
    </>
  );
}
