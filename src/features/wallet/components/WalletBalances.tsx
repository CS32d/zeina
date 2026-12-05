import { Eye, EyeOff } from "lucide-react";

import { getApiErrorMessage } from "@/services/api-error";

import type { useWalletPage } from "../hooks/useWalletPage";

export function WalletBalances({ balance, showHeld, setShowHeld }: Pick<ReturnType<typeof useWalletPage>, "balance" | "showHeld" | "setShowHeld">) {
  return (
    <>
        {balance.isPending ? (
          <p role="status">جاري تحميل الرصيد...</p>
        ) : balance.isError ? (
          <p role="alert" className="text-error">
            {getApiErrorMessage(balance.error)}
          </p>
        ) : (
          <div className="wallet-balances">
            <article className="wallet-balance">
              <h2>الرصيد المتاح</h2>
              <p dir="ltr">{balance.data.availableBalance} $</p>
            </article>

            <article className="wallet-balance">
              <button
                type="button"
                aria-label={showHeld ? "إخفاء الرصيد المحجوز" : "إظهار الرصيد المحجوز"}
                onClick={() => setShowHeld((current) => !current)}
                className="wallet-eye"
              >
                {showHeld ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
              <h2>الرصيد المحجوز</h2>
              <p dir="ltr">
                {showHeld ? `${balance.data.heldBalance} $` : "••••"}
              </p>
            </article>
          </div>
        )}
    </>
  );
}
