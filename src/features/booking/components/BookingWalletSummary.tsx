import { money } from "../utils/bookingSummaryMoney";

export function BookingWalletSummary({ walletAvailable, remaining, status }: { walletAvailable: number | null; remaining: number | null; status: { text: string; ok: boolean } | null }) {
  return (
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
  );
}
