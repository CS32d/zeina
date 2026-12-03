import { api } from "./api";

import type { ApiResponse } from "@/types/api.types";
import type { VerificationStatus } from "@/types/auth.types";

export interface VerificationState {
  status: VerificationStatus;
  rejectReason?: string | null;
}

export const verificationService = {
  async getStatus() {
    const { data } =
      await api.get<ApiResponse<VerificationState>>(
        "/verification/me"
      );

    return data.data;
  },

  /** The API requires both sides of the ID as multipart fields front/back. */
  async submit({ front, back }: { front: File; back: File }) {
    const formData = new FormData();

    formData.append("front", front);
    formData.append("back", back);

    const { data } =
      await api.post<ApiResponse<unknown>>(
        "/verification",
        formData,
        { timeout: 60_000 }
      );

    return data.data;
  },
};
