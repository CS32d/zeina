import axios from "axios";

import { publicApi } from "@/services/api";
import { getStoredRefreshToken, useAuthStore } from "@/stores/auth.store";
import type { ApiResponse } from "@/types/api.types";
import type { TokenPair, UserProfile } from "@/types/auth.types";

let inFlight: Promise<void> | null = null;

/**
 * Trades the stored refresh token for a new session after a page load.
 * One shared promise, so StrictMode or a double mount never uses the
 * single-use refresh token twice (reuse would revoke every session).
 */
export function restoreSession(): Promise<void> {
  if (inFlight) return inFlight;

  inFlight = run().finally(() => {
    inFlight = null;
  });

  return inFlight;
}

async function run() {
  const store = useAuthStore.getState();
  const stored = getStoredRefreshToken();

  if (!stored) {
    store.finishRestore();
    return;
  }

  let tokens: TokenPair;

  try {
    const { data } = await publicApi.post<ApiResponse<TokenPair>>(
      "/auth/refresh",
      { refresh_token: stored },
    );

    tokens = data.data;
  } catch (error) {
    // 4xx: the token is spent or invalid, drop it. Network/5xx: keep it,
    // the user stays signed out for now but can retry after a reload.
    if (
      axios.isAxiosError(error) &&
      error.response &&
      error.response.status < 500
    ) {
      useAuthStore.getState().clearSession();
    } else {
      useAuthStore.getState().finishRestore();
    }

    return;
  }

  // The old token is spent: persist the rotated one before anything else.
  useAuthStore.getState().setTokens(tokens);

  try {
    const { data } = await publicApi.get<ApiResponse<UserProfile>>(
      "/auth/profile",
      { headers: { Authorization: `Bearer ${tokens.access_token}` } },
    );

    const profile = data.data;

    if (profile.role !== "CUSTOMER" || profile.isActive === false) {
      throw new Error("CUSTOMER_ONLY");
    }

    useAuthStore.getState().restoreSession(tokens, {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      role: profile.role,
    });
  } catch (error) {
    if (
      axios.isAxiosError(error) &&
      (!error.response || error.response.status >= 500)
    ) {
      // Rotated token stays stored; session is not restored this time.
      useAuthStore.getState().finishRestore();
    } else {
      useAuthStore.getState().clearSession();
    }
  }
}
