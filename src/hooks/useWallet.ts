import { useQuery } from "@tanstack/react-query";

import { walletService } from "@/services/wallet.service";

/** GET /wallet/me as numbers (the API returns decimal strings). */
export function useWalletBalance() {
  return useQuery({
    queryKey: ["wallet", "balance"],
    queryFn: async ({ signal }) => {
      const wallet = await walletService.getBalance(signal);

      return {
        available: Number(wallet.availableBalance),
        held: Number(wallet.heldBalance),
      };
    },
  });
}
