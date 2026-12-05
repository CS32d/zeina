import { Button, Input } from "@/components/ui";

import { getApiErrorMessage } from "@/services/api-error";

import type { useWalletPage } from "../hooks/useWalletPage";

export function WalletTopup({ amount, setAmount, notice, setNotice, uncertain, setUncertain, topup, canSubmit, handleTopup, demoEnabled, busy, balance, transactions }: Pick<ReturnType<typeof useWalletPage>, "amount" | "setAmount" | "notice" | "setNotice" | "uncertain" | "setUncertain" | "topup" | "canSubmit" | "handleTopup" | "demoEnabled" | "busy" | "balance" | "transactions">) {
  return (
    <aside className="wallet-topup">
      <h2 className="wallet-title">شحن المحفظة</h2>

      <form onSubmit={handleTopup} className="flex flex-col gap-4">
        <Input
          label="المبلغ ( دولار )"
          value={amount}
          inputMode="decimal"
          placeholder="ادخل المبلغ"
          disabled={topup.isPending || uncertain || !demoEnabled}
          onChange={(event) => {
            setAmount(event.target.value);
            setNotice("");
          }}
          hint="من 1 إلى 10000، بمنزلتين عشريتين كحد أقصى"
          dir="ltr"
        />

        <div className="wallet-chips">
          {[50, 100, 200, 300].map((item) => (
            <button
              key={item}
              type="button"
              disabled={topup.isPending || uncertain || !demoEnabled}
              aria-pressed={amount === String(item)}
              onClick={() => {
                setAmount(String(item));
                setNotice("");
              }}
            >
              {item} $
            </button>
          ))}
        </div>

        <Button
          type="submit"
          fullWidth
          loading={topup.isPending}
          disabled={!canSubmit}
        >
          شحن المحفظة
        </Button>

        <p className="wallet-note">
          هذه محفظة تجريبية، ولا يتم خصم أي أموال حقيقية عند الشحن.
        </p>

        {!demoEnabled && (
          <p className="text-sm text-ink-muted">
            الشحن التجريبي غير مفعّل في هذه البيئة.
          </p>
        )}
      </form>

      {notice && (
        <p role="status" className="mt-4 rounded-card bg-green-50 p-4 text-green-700">
          {notice}
        </p>
      )}

      {topup.isError && !uncertain && (
        <p role="alert" className="mt-4 text-error">
          {getApiErrorMessage(topup.error)}
        </p>
      )}

      {uncertain && (
        <div role="alert" className="mt-4 space-y-3 rounded-card bg-amber-50 p-4 text-amber-900">
          <p>
            تعذر تأكيد نتيجة الشحن. تحقق من الرصيد وسجل
            المعاملات قبل إجراء أي عملية أخرى.
          </p>

          <button
            type="button"
            disabled={busy || !balance.isSuccess || !transactions.isSuccess}
            onClick={() => {
              if (window.confirm("هل راجعت الرصيد وسجل المعاملات؟")) {
                setUncertain(false);
                setAmount("");
                topup.reset();
              }
            }}
            className="rounded-card border px-4 py-2 text-sm"
          >
            تحققت من السجل
          </button>
        </div>
      )}
    </aside>
  );
}
