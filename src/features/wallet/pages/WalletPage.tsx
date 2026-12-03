import { useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { Link, Navigate } from "react-router";
import { isAxiosError } from "axios";
import {
  Wallet,
  PlusCircle,
  History,
  RefreshCw,
  ArrowRight,
  LockKeyhole,
} from "lucide-react";

import { Button, Input } from "@/components/ui";
import { walletService } from "@/services/wallet.service";
import { useAuthStore } from "@/stores/auth.store";
import { getApiErrorMessage } from "@/services/api-error";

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

  return (
    <section dir="rtl" className="min-h-[70vh] bg-page px-4 py-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">

        <Link
          to="/profile"
          className="flex items-center gap-2 text-sm text-primary"
        >
          <ArrowRight size={18} />
          العودة إلى حسابي
        </Link>

        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="flex items-center gap-3 font-display text-heading-1 text-primary">
            <Wallet size={32} />
            محفظتي
          </h1>

          <button
            type="button"
            disabled={busy}
            onClick={() => void refresh()}
            className="flex items-center gap-2 rounded-card border border-border bg-surface px-4 py-2 text-primary disabled:opacity-50"
          >
            <RefreshCw size={18} />
            تحديث
          </button>
        </header>

        <p className="rounded-card bg-primary-soft p-4 text-sm text-primary">
          هذه محفظة تجريبية، ولا يتم خصم أي أموال حقيقية عند الشحن.
        </p>

        {balance.isPending ? (
          <p role="status">جاري تحميل الرصيد...</p>
        ) : balance.isError ? (
          <p role="alert" className="text-error">
            {getApiErrorMessage(balance.error)}
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-card bg-primary p-7 text-on-primary shadow-lg">
              <Wallet size={28} />
              <p className="mt-4 text-sm">الرصيد المتاح</p>
              <p className="mt-2 text-4xl font-bold" dir="ltr">
                {balance.data.availableBalance}
              </p>
            </article>

            <article className="rounded-card border border-border bg-surface p-7 text-primary shadow-sm">
              <LockKeyhole size={28} />
              <p className="mt-4 text-sm">الرصيد المحجوز</p>
              <p className="mt-2 text-4xl font-bold" dir="ltr">
                {balance.data.heldBalance}
              </p>
            </article>
          </div>
        )}

        <div className="rounded-card border border-border bg-surface p-6 shadow-sm">
          <h2 className="mb-5 flex items-center gap-2 font-display text-heading-3 text-primary">
            <PlusCircle size={24} />
            شحن الرصيد
          </h2>

          <form onSubmit={handleTopup} className="flex flex-col gap-4">
            <Input
              label="مبلغ الشحن"
              value={amount}
              inputMode="decimal"
              placeholder="أدخل المبلغ"
              disabled={topup.isPending || uncertain || !demoEnabled}
              onChange={(event) => {
                setAmount(event.target.value);
                setNotice("");
              }}
              hint="من 1 إلى 10000، بمنزلتين عشريتين كحد أقصى"
              dir="ltr"
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[50, 100, 250, 500].map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={topup.isPending || uncertain || !demoEnabled}
                  aria-pressed={amount === String(item)}
                  onClick={() => {
                    setAmount(String(item));
                    setNotice("");
                  }}
                  className={
                    "rounded-card border px-4 py-3 font-semibold disabled:opacity-50 " +
                    (amount === String(item)
                      ? "border-primary bg-primary text-on-primary"
                      : "border-border text-primary hover:bg-primary-soft")
                  }
                >
                  {item}
                </button>
              ))}
            </div>

            <Button
              type="submit"
              fullWidth
              loading={topup.isPending}
              disabled={!canSubmit}
            >
              شحن الرصيد التجريبي
            </Button>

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
        </div>

        <section className="overflow-hidden rounded-card border border-border bg-surface shadow-sm">
          <h2 className="flex items-center gap-2 border-b border-border p-5 font-display text-heading-3 text-primary">
            <History size={24} />
            سجل المعاملات
          </h2>

          {transactions.isPending ? (
            <p className="p-8 text-center">جاري تحميل المعاملات...</p>
          ) : transactions.isError ? (
            <p role="alert" className="p-8 text-center text-error">
              {getApiErrorMessage(transactions.error)}
            </p>
          ) : records.length === 0 ? (
            <p className="p-10 text-center text-ink-muted">
              لا توجد معاملات في هذه الصفحة.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead className="bg-primary-soft text-primary">
                  <tr>
                    <th className="p-4">العملية</th>
                    <th className="p-4">المبلغ</th>
                    <th className="p-4">التاريخ</th>
                  </tr>
                </thead>

                <tbody>
                  {records.map((record) => (
                    <tr key={record.id} className="border-t border-border">
                      <td className="p-4 font-semibold">
                        {transactionLabels[record.type] ?? record.type}
                      </td>
                      <td className="p-4 font-bold text-primary">
                        <span dir="ltr">{record.amount}</span>
                      </td>
                      <td className="p-4 text-ink-muted">
                        {formatDate(record.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {meta && !transactions.isError && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-4 text-sm">
              <button
                type="button"
                disabled={busy || !meta.hasPreviousPage}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="rounded-card border border-border px-4 py-2 disabled:opacity-40"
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
                className="rounded-card border border-border px-4 py-2 disabled:opacity-40"
              >
                التالي
              </button>
            </div>
          )}
        </section>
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
