import { api, publicApi } from "./api";

import { useAuthStore } from "@/stores/auth.store";

import type { ApiResponse } from "@/types/api.types";
import type {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  UserProfile,
} from "@/types/auth.types";

export const authService = {
  async login(payload: LoginPayload) {
    const { data } =
      await publicApi.post<ApiResponse<LoginResponse>>(
        "/auth/login",
        payload
      );

    if (data.data.user.role !== "CUSTOMER") {
      try {
        await publicApi.post(
          "/auth/logout",
          undefined,
          {
            headers: {
              Authorization: `Bearer ${data.data.access_token}`,
            },
          }
        );
      } catch {
        // Never install a staff session in the customer website.
      }

      throw new Error("CUSTOMER_ONLY");
    }

    return data.data;
  },

  async register(payload: RegisterPayload) {
    const { data } =
      await publicApi.post<ApiResponse<RegisterResponse>>(
        "/auth/register",
        payload
      );

    return data.data;
  },

  async profile(signal?: AbortSignal) {
    const { data } =
      await api.get<ApiResponse<UserProfile>>(
        "/auth/profile",
        { signal },
      );

    return data.data;
  },

  async updateProfile(payload: {
    name?: string;
    phone?: string;
  }) {
    const { data } = await api.patch<ApiResponse<unknown>>(
      "/users/me",
      payload,
    );

    if (!data.success) {
      throw new Error("Profile update failed");
    }

    return data.data;
  },

  async logout() {
    const revision = useAuthStore.getState().revision;

    try {
      await api.post("/auth/logout");
    } finally {
      const current = useAuthStore.getState();

      if (current.revision === revision) {
        current.clearSession();
      }
    }
  },
};
