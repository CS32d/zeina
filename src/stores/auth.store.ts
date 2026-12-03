import { create } from "zustand";

import type {
  AuthUser,
  LoginResponse,
  TokenPair,
} from "@/types/auth.types";

/**
 * Session design (same as the dashboard):
 * - Only the refresh token is stored, in sessionStorage (tab-scoped).
 * - The access token and the user live in memory only.
 * - The backend rotates the refresh token on every use, so every rotation
 *   is written to storage immediately.
 * - On page load, restoreSession() trades the stored refresh token for a
 *   fresh session while AuthBootstrap shows a spinner.
 */
const REFRESH_KEY = "eventbox-refresh";
const LEGACY_KEY = "eventbox-auth";

function readStoredRefresh(): string | null {
  try {
    const current = sessionStorage.getItem(REFRESH_KEY);

    if (current) return current;

    // One-time migration from the old design that persisted the whole store.
    const legacy = sessionStorage.getItem(LEGACY_KEY);
    sessionStorage.removeItem(LEGACY_KEY);

    if (legacy) {
      const token = JSON.parse(legacy)?.state?.refreshToken;

      if (typeof token === "string" && token) {
        sessionStorage.setItem(REFRESH_KEY, token);
        return token;
      }
    }
  } catch {
    // Storage unavailable (private mode): the session lives in memory only.
  }

  return null;
}

function writeStoredRefresh(token: string | null) {
  try {
    if (token) {
      sessionStorage.setItem(REFRESH_KEY, token);
    } else {
      sessionStorage.removeItem(REFRESH_KEY);
    }
  } catch {
    // Ignore storage failures.
  }
}

export function getStoredRefreshToken() {
  try {
    return sessionStorage.getItem(REFRESH_KEY);
  } catch {
    return null;
  }
}

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  sessionId: number | null;
  isAuthenticated: boolean;
  revision: number;
  /** "restoring" until restoreSession() settles after a page load. */
  status: "restoring" | "ready";

  setSession: (data: LoginResponse) => void;
  restoreSession: (data: TokenPair, user: AuthUser) => void;
  setTokens: (data: TokenPair) => void;
  finishRestore: () => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  sessionId: null,
  isAuthenticated: false,
  revision: 0,
  status: readStoredRefresh() ? "restoring" : "ready",

  setSession: (data) => {
    writeStoredRefresh(data.refresh_token);

    set((state) => ({
      user: data.user,
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      sessionId: data.session_id,
      isAuthenticated: true,
      revision: state.revision + 1,
      status: "ready",
    }));
  },

  restoreSession: (data, user) => {
    writeStoredRefresh(data.refresh_token);

    set((state) => ({
      user,
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      sessionId: null,
      isAuthenticated: true,
      revision: state.revision + 1,
      status: "ready",
    }));
  },

  setTokens: (data) => {
    writeStoredRefresh(data.refresh_token);

    set({
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
    });
  },

  finishRestore: () => set({ status: "ready" }),

  clearSession: () => {
    writeStoredRefresh(null);

    set((state) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      sessionId: null,
      isAuthenticated: false,
      revision: state.revision + 1,
      status: "ready",
    }));
  },
}));
