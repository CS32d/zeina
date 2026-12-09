import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { isAxiosError } from "axios";

import { walletService } from "@/services/wallet.service";
import { useAuthStore } from "@/stores/auth.store";

const demoEnabled =
  import.meta.env.DEV ||
  import.meta.env.VITE_ENABLE_DEMO_TOPUP === "true";

export function useWalletPage(userId: number, revision: number) {
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState("");
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");
  const [uncertain, setUncertain] = useState(false);
  const [confirming, setConfirming] = useState(false);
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

    setConfirming(true);
  }

  function confirmTopup() {
    setConfirming(false);

    if (!canSubmit || submitting.current) return;

    submitting.current = true;
    setNotice("");
    topup.mutate(value);
  }

  function cancelConfirm() {
    setConfirming(false);
  }

  const records = transactions.data?.data ?? [];
  const meta = transactions.data?.meta;
  const shown = typeFilter
    ? records.filter((record) => record.type === typeFilter)
    : records;

  return { busy, refresh, balance, showHeld, setShowHeld, transactions, typeFilter, setTypeFilter, shown, meta, setPage, amount, setAmount, notice, setNotice, uncertain, setUncertain, topup, canSubmit, handleTopup, demoEnabled, confirming, confirmTopup, cancelConfirm, value };
}
