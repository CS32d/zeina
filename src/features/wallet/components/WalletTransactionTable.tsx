import { getApiErrorMessage } from "@/services/api-error";

import { transactionLabels, directionOf, isDeduction, formatDate } from "../utils/walletPresentation";
import type { useWalletPage } from "../hooks/useWalletPage";

export function WalletTransactionTable({ transactions, shown }: Pick<ReturnType<typeof useWalletPage>, "transactions" | "shown">) {
  return (
    <div className="wallet-table-card">
      {transactions.isPending ? (
        <p className="wallet-empty">جاري تحميل المعاملات...</p>
      ) : transactions.isError ? (
        <p role="alert" className="wallet-empty text-error">
          {getApiErrorMessage(transactions.error)}
        </p>
      ) : shown.length === 0 ? (
        <p className="wallet-empty">لايوجد عمليات</p>
      ) : (
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>رقم</th>
                <th>الوصف</th>
                <th>نوع العملية</th>
                <th>المبلغ</th>
                <th>التاريخ</th>
              </tr>
            </thead>

            <tbody>
              {shown.map((record) => {
                const kind = directionOf(record.type);
                const deducted = isDeduction(record.type);

                return (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    <td>
                      {transactionLabels[record.type] ?? record.type}
                    </td>
                    <td>
                      {kind && (
                        <span
                          className={
                            kind === "in"
                              ? "wallet-chip in"
                              : "wallet-chip out"
                          }
                        >
                          {kind === "in" ? "إيداع" : "دفع"}
                        </span>
                      )}
                    </td>
                    <td>
                      <strong
                        dir="ltr"
                        className={deducted ? "out" : "in"}
                      >
                        {deducted ? "-" : ""}
                        {record.amount.replace(/^-/, "")} $
                      </strong>
                    </td>
                    <td>{formatDate(record.createdAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
