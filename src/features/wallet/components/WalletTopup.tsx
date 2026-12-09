import { useState } from "react";

import { Alert, Button, Input } from "@/components/ui";

import { WalletConfirmDialog } from "./WalletConfirmDialog";

import { getApiErrorMessage } from "@/services/api-error";

import type { useWalletPage } from "../hooks/useWalletPage";

export function WalletTopup({ confirming, confirmTopup, cancelConfirm, value, amount, setAmount, notice, setNotice, uncertain, setUncertain, topup, canSubmit, handleTopup, demoEnabled, busy, balance, transactions }: Pick<ReturnType<typeof useWalletPage>, "confirming" | "confirmTopup" | "cancelConfirm" | "value" | "amount" | "setAmount" | "notice" | "setNotice" | "uncertain" | "setUncertain" | "topup" | "canSubmit" | "handleTopup" | "demoEnabled" | "busy" | "balance" | "transactions">) {
  const [verifying, setVerifying] = useState(false);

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
        <Alert variant="success" className="mt-4">
          {notice}
        </Alert>
      )}

      {topup.isError && !uncertain && (
        <Alert variant="error" title="تعذر شحن المحفظة" className="mt-4">
          {getApiErrorMessage(topup.error)}
        </Alert>
      )}

      {uncertain && (
        <Alert variant="warning" title="تعذر تأكيد نتيجة الشحن" className="mt-4">
          <div className="space-y-3">
            <p>
              تحقق من الرصيد وسجل المعاملات قبل إجراء أي عملية أخرى.
            </p>

            <Button
              variant="secondary"
              disabled={busy || !balance.isSuccess || !transactions.isSuccess}
              onClick={() => setVerifying(true)}
            >
              تحققت من السجل
            </Button>
          </div>
        </Alert>
      )}

      <WalletConfirmDialog
        open={confirming}
        title="تأكيد شحن المحفظة"
        message="سيتم إضافة هذا المبلغ التجريبي إلى رصيد محفظتك. لا يتم خصم أي أموال حقيقية."
        highlight={`${value} $`}
        confirmLabel="تأكيد الشحن"
        onConfirm={confirmTopup}
        onCancel={cancelConfirm}
      />

      <WalletConfirmDialog
        open={verifying}
        title="هل راجعت سجل المعاملات؟"
        message="تأكد من الرصيد وسجل المعاملات قبل متابعة الشحن."
        confirmLabel="نعم، راجعت السجل"
        cancelLabel="رجوع"
        onConfirm={() => {
          setVerifying(false);
          setUncertain(false);
          setAmount("");
          topup.reset();
        }}
        onCancel={() => setVerifying(false)}
      />
    </aside>
  );
}
  