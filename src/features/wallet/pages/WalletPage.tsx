import { useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { Link, Navigate } from "react-router";
import { isAxiosError } from "axios";
import { Eye, EyeOff, RefreshCw } from "lucide-react";

import { Button, Input } from "@/components/ui";
import { walletService } from "@/services/wallet.service";
import { useAuthStore } from "@/stores/auth.store";
import { getApiErrorMessage } from "@/services/api-error";

import "../styles/wallet.css";

const demoEnabled =
  import.meta.env.DEV ||
  import.meta.env.VITE_ENABLE_DEMO_TOPUP === "true";

const transactionLabels: Record<string, string> = {
  TOPUP: "شحن الرصيد",
  HOLD: "حجز مبلغ",
  RELEASE: "تحرير مبلغ محجوز",
  RENT_CHARGE: "تكلفة التأجير",
  CANCEL_FEE: "رسوم الإلغاء",
  LATE_FEE: "رسوم التأخير",
  COMPENSATION: "تعويض",
  INSURANCE_REFUND: "استرداد التأمين",
};

/** Money in (in) or out (out); null when the API type has no fixed direction. */
function directionOf(type: string): "in" | "out" | null {
  if (["TOPUP", "RELEASE", "INSURANCE_REFUND"].includes(type)) return "in";
  if (["HOLD", "RENT_CHARGE", "CANCEL_FEE", "LATE_FEE"].includes(type)) {
    return "out";
  }

  return null;
}

function formatDate(value: string) {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "غير متوفر"
    : new Intl.DateTimeFormat("ar", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

function WalletContent({
  userId,
  revision,
}: {
  userId: number;
  revision: number;
}) {
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState("");
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");
  const [uncertain, setUncertain] = useState(false);
  const [showHeld, setShowHeld] = useState(true);
  const [typeFilter, setTypeFilter] = useState("");
  const submitting = useRef(false);

  const queryKey = ["wallet", userId, revision] as const;

  const balance = useQuery({
    queryKey: [...queryKey, "balance"],
    queryFn: ({ signal }) => walletService.getBalance(signal),
    retry: false,
    staleTime: 0,
    gcTime: 0,
  });

  const transactions = useQuery({
    queryKey: [...queryKey, "transactions", page],
    queryFn: ({ signal }) =>
      walletService.getTransactions(page, signal),
    retry: false,
    staleTime: 0,
    gcTime: 0,
  });

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey });

  const topup = useMutation({
    retry: false,
    gcTime: 0,

    mutationFn: async (value: number) => {
      const session = useAuthStore.getState();

      if (
        !demoEnabled ||
        !session.isAuthenticated ||
        session.user?.id !== userId ||
        session.user.role !== "CUSTOMER" ||
        session.revision !== revision
      ) {
        throw new Error("Session changed");
      }

      return walletService.topup({ amount: value });
    },

    onSuccess: () => {
      if (useAuthStore.getState().revision !== revision) return;

      setAmount("");
      setPage(1);
      setNotice("تم شحن الرصيد التجريبي بنجاح.");
    },

    onError: (error) => {
      if (useAuthStore.getState().revision !== revision) return;

      if (
        !isAxiosError(error) ||
        !error.response ||
        error.response.status >= 500
      ) {
        setUncertain(true);
        setPage(1);
      }
    },

    onSettled: async () => {
      try {
        if (useAuthStore.getState().revision === revision) {
          await queryClient.invalidateQueries({ queryKey });
        }
      } finally {
        submitting.current = false;
      }
    },
  });

  const value = Number(amount);

  const validAmount =
    /^\d+(\.\d{1,2})?$/.test(amount.trim()) &&
    value >= 1 &&
    value <= 10000;

  const busy =
    topup.isPending ||
    balance.isFetching ||
    transactions.isFetching;

  const canSubmit =
    demoEnabled &&
    !busy &&
    !uncertain &&
    validAmount &&
    balance.isSuccess &&
    transactions.isSuccess;

  function handleTopup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit || submitting.current) return;

    if (!window.confirm(`إضافة ${value} وحدة تجريبية للمحفظة؟`)) {
      return;
    }

    submitting.current = true;
    setNotice("");
    topup.mutate(value);
  }

  const records = transactions.data?.data ?? [];
  const meta = transactions.data?.meta;
  const shown = typeFilter
    ? records.filter((record) => record.type === typeFilter)
    : records;

  return (
    <section dir="rtl" className="wallet-page">
      <div className="wallet-container">
        <header className="wallet-header">
          <h1>محفظتي</h1>

          <div className="wallet-header-actions">
            <Link to="/profile" className="wallet-back">
              رجوع
            </Link>

            <button
              type="button"
              aria-label="تحديث"
              disabled={busy}
              onClick={() => void refresh()}
              className="wallet-refresh"
            >
              <RefreshCw size={20} />
            </button>
          </div>
        </header>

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

        <div className="wallet-body">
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
                                className={kind === "out" ? "out" : "in"}
                              >
                                {kind === "out" ? "-" : ""}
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
        </div>
      </div>
    </section>
  );
}

export default function WalletPage() {
  const user = useAuthStore((state) => state.user);
  const revision = useAuthStore((state) => state.revision);
  const authenticated = useAuthStore((state) => state.isAuthenticated);

  if (!authenticated || !user || user.role !== "CUSTOMER") {
    return <Navigate to="/login" replace />;
  }

  return (
    <WalletContent
      key={`${user.id}:${revision}`}
      userId={user.id}
      revision={revision}
    />
  );
}
