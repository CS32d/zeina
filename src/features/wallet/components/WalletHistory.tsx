import { transactionLabels } from "../utils/walletPresentation";
import { WalletTransactionTable } from "./WalletTransactionTable";
import type { useWalletPage } from "../hooks/useWalletPage";

export function WalletHistory({ typeFilter, setTypeFilter, transactions, shown, meta, busy, setPage }: Pick<ReturnType<typeof useWalletPage>, "typeFilter" | "setTypeFilter" | "transactions" | "shown" | "meta" | "busy" | "setPage">) {
  return (
    <section className="wallet-history">
      <h2 className="wallet-title">سجل العمليات</h2>

      <div className="wallet-filter">
        <label>
          <span>نوع العملية</span>
          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="">كل العمليات</option>
            {Object.entries(transactionLabels).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <WalletTransactionTable transactions={transactions} shown={shown} />

      {meta && !transactions.isError && meta.totalPages > 0 && (
        <div className="wallet-pager">
          <button
            type="button"
            disabled={busy || !meta.hasPreviousPage}
            onClick={() =>
              setPage((current) => Math.max(1, current - 1))
            }
          >
            السابق
          </button>

          <span>
            الصفحة {meta.page} من {Math.max(1, meta.totalPages)}
          </span>

          <button
            type="button"
            disabled={busy || !meta.hasNextPage}
            onClick={() => setPage((current) => current + 1)}
          >
            التالي
          </button>
        </div>
      )}
    </section>
  );
}
