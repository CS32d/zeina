import { useState } from "react";
import type { FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/stores/auth.store";

import type { UserProfile } from "@/types/auth.types";
interface Props {
  profile: UserProfile;
  revision: number;
  onSaved: () => void;
  onCancel: () => void;
}

export function useEditProfileForm({ profile, revision, onSaved }: Omit<Props, "onCancel">) {
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone ?? "");

  const queryClient = useQueryClient();

  const canEditName =
    profile.verificationStatus === "NONE" ||
    profile.verificationStatus === "REJECTED";

  const changes: {
    name?: string;
    phone?: string;
  } = {};

  if (canEditName && name.trim() !== profile.name) {
    changes.name = name.trim();
  }

  if (phone.trim() !== (profile.phone ?? "")) {
    changes.phone = phone.trim();
  }

  const valid =
    (!canEditName || name.trim().length > 0) &&
    (changes.phone === undefined ||
      /^\+?\d{7,15}$/.test(changes.phone));

  const changed = Object.keys(changes).length > 0;

  const mutation = useMutation({
    retry: false,
    gcTime: 0,

    mutationFn: async (payload: typeof changes) => {
      const checkSession = () => {
        const session = useAuthStore.getState();

        if (
          !session.isAuthenticated ||
          session.revision !== revision ||
          session.user?.id !== profile.id ||
          session.user.role !== "CUSTOMER"
        ) {
          throw new Error("Session changed");
        }
      };

      checkSession();

      if (payload.name !== undefined) {
        const latest = await authService.profile();

        checkSession();

        if (
          latest.id !== profile.id ||
          !["NONE", "REJECTED"].includes(latest.verificationStatus)
        ) {
          throw new Error("Name change requires review");
        }
      }

      return authService.updateProfile(payload);
    },

    onSuccess: () => {
      if (useAuthStore.getState().revision === revision) {
        onSaved();
      }
    },

    onSettled: async () => {
      if (useAuthStore.getState().revision === revision) {
        await queryClient.invalidateQueries({
          queryKey: ["profile", profile.id, revision],
        });
      }
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!valid || !changed || mutation.isPending) return;

    mutation.mutate(changes);
  }

  return { name, setName, phone, setPhone, canEditName, mutation, valid, changed, handleSubmit };
}
