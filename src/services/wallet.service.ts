import { api } from "./api";

import type { ApiResponse } from "@/types/api.types";
import type {
  WalletBalance,
  TopupPayload,
  WalletTopupResult,
  WalletTransaction,
  WalletPageMeta,
} from "@/types/wallet.types";

type TransactionsResponse =
  ApiResponse<WalletTransaction[]> & {
    meta: WalletPageMeta;
  };

export const walletService = {
  async getBalance(signal?: AbortSignal) {
    const { data } = await api.get<ApiResponse<WalletBalance>>(
      "/wallet/me",
      { signal },
    );

    return data.data;
  },

  async topup(payload: TopupPayload) {
    const { data } = await api.post<ApiResponse<WalletTopupResult>>(
      "/wallet/topup",
      payload,
      { timeout: 60_000 },
    );

    return data.data;
  },

  async getTransactions(page = 1, signal?: AbortSignal) {
    const { data } = await api.get<TransactionsResponse>(
      "/wallet/transactions",
      {
        params: { page, limit: 10 },
        signal,
      },
    );

    return data;
  },
};
