import { useNavigate } from "react-router";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import { useAuthStore } from "@/stores/auth.store";
import { verificationService } from "@/services/verification.service";

import { useRegistrationStore } from "../store/registrationStore";

export function useAccountInfoForm() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const user = useAuthStore((state) => state.user);
  const revision = useAuthStore((state) => state.revision);
  const { front, back, setFront, setBack, reset } = useRegistrationStore();

  const queryKey = ["verification", user?.id, revision];

  const submit = useMutation({
    mutationFn: verificationService.submit,
    retry: false,
    gcTime: 0,

    onSuccess: async () => {
      if (useAuthStore.getState().revision !== revision) return;

      reset();

      await queryClient.invalidateQueries({ queryKey });

      if (useAuthStore.getState().revision === revision) {
        navigate("/register/pending", { replace: true });
      }
    },

    onError: async (error) => {
      if (!isAxiosError(error)) return;

      const status = error.response?.status;

      // 409: a request is already pending (or the account is verified).
      // Not an error for the user: go to the status page, which shows
      // "قيد المراجعة" from the real status.
      if (status === 409) {
        if (useAuthStore.getState().revision !== revision) return;

        reset();
        await queryClient.invalidateQueries({ queryKey });

        if (useAuthStore.getState().revision === revision) {
          navigate("/register/pending", { replace: true });
        }

        return;
      }

      if (
        error.response &&
        (status ?? 0) < 500
      ) {
        return;
      }

      if (useAuthStore.getState().revision !== revision) return;

      try {
        const verification = await verificationService.getStatus();

        if (useAuthStore.getState().revision !== revision) return;

        queryClient.setQueryData(queryKey, verification);

        if (
          verification.status === "PENDING" ||
          verification.status === "APPROVED"
        ) {
          reset();
          navigate("/register/pending", { replace: true });
        }
      } catch {
        // The submission outcome could not be confirmed.
      }
    },
  });

  return { user, front, back, setFront, setBack, submit };
}
