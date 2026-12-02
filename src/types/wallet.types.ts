export interface WalletBalance {
  id: number;
  availableBalance: string;
  heldBalance: string;
}

export interface TopupPayload {
  amount: number;
}

export interface WalletTransaction {
  id: number;
  type: string;
  amount: string;
  bookingId: number | null;
  createdAt: string;
}

export interface WalletTopupResult extends WalletBalance {
  transaction: WalletTransaction;
}

export interface WalletPageMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
