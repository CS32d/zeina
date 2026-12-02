import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type {
  AuthUser,
  LoginResponse,
  TokenPair,
} from "@/types/auth.types";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  sessionId: number | null;
  isAuthenticated: boolean;
  revision: number;

  setSession: (data: LoginResponse) => void;
  setTokens: (data: TokenPair) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      sessionId: null,
      isAuthenticated: false,
      revision: 0,

      setSession: (data) =>
        set((state) => ({
          user: data.user,
          accessToken: data.access_token,
          refreshToken: data.refresh_token,
          sessionId: data.session_id,
          isAuthenticated: true,
          revision: state.revision + 1,
        })),

      setTokens: (data) =>
        set({
          accessToken: data.access_token,
          refreshToken: data.refresh_token,
        }),

      clearSession: () =>
        set((state) => ({
          user: null,
          accessToken: null,
          refreshToken: null,
          sessionId: null,
          isAuthenticated: false,
          revision: state.revision + 1,
        })),
    }),
    {
      name: "eventbox-auth",
      storage: createJSONStorage(() => sessionStorage),

      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        sessionId: state.sessionId,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
