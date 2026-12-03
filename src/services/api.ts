import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";

import { useAuthStore } from "@/stores/auth.store";
import type { ApiResponse } from "@/types/api.types";
import type { TokenPair } from "@/types/auth.types";

const config = {
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 15000,
  headers: {
    Accept: "application/json",
  },
};

export const publicApi = axios.create(config);
export const api = axios.create(config);

interface AuthRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
  _authRevision?: number;
}

let refreshFlight: {
  revision: number;
  promise: Promise<string>;
} | null = null;

function refreshAccessToken(revision: number): Promise<string> {
  const state = useAuthStore.getState();

  if (
    state.revision !== revision ||
    !state.refreshToken
  ) {
    return Promise.reject(new Error("Session expired"));
  }

  if (refreshFlight?.revision === revision) {
    return refreshFlight.promise;
  }

  const promise = publicApi
    .post<ApiResponse<TokenPair>>("/auth/refresh", {
      refresh_token: state.refreshToken,
    })
    .then(({ data }) => {
      const current = useAuthStore.getState();

      if (current.revision !== revision) {
        throw new Error("Session changed");
      }

      current.setTokens(data.data);

      return data.data.access_token;
    })
    .catch((error: unknown) => {
      const current = useAuthStore.getState();

      if (current.revision === revision) {
        current.clearSession();
      }

      throw error;
    })
    .finally(() => {
      if (refreshFlight?.revision === revision) {
        refreshFlight = null;
      }
    });

  refreshFlight = { revision, promise };

  return promise;
}

api.interceptors.request.use((request) => {
  const config = request as AuthRequestConfig;
  const state = useAuthStore.getState();

  if (
    config._authRevision !== undefined &&
    config._authRevision !== state.revision
  ) {
    throw new Error("Session changed");
  }

  if (state.accessToken) {
    config.headers.set(
      "Authorization",
      `Bearer ${state.accessToken}`
    );

    config._authRevision = state.revision;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  async (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      throw error;
    }

    const request = error.config as
      | AuthRequestConfig
      | undefined;

    const state = useAuthStore.getState();

    if (
      error.response?.status !== 401 ||
      !request ||
      request._retry ||
      !state.refreshToken ||
      request._authRevision !== state.revision
    ) {
      throw error;
    }

    request._retry = true;

    const revision = state.revision;
    const sentToken = request.headers.get("Authorization");

    const token =
      state.accessToken &&
      sentToken !== `Bearer ${state.accessToken}`
        ? state.accessToken
        : await refreshAccessToken(revision);

    if (useAuthStore.getState().revision !== revision) {
      throw new Error("Session changed");
    }

    request.headers.set("Authorization", `Bearer ${token}`);

    return api(request);
  }
);
