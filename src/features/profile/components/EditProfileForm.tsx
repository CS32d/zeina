import { useState } from "react";
import type { FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UserRound, Phone, Save, X } from "lucide-react";

import { Button, Input } from "@/components/ui";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/stores/auth.store";
import { getApiErrorMessage } from "@/services/api-error";
import type { UserProfile } from "@/types/auth.types";

interface Props {
  profile: UserProfile;
  revision: number;
  onSaved: () => void;
  onCancel: () => void;
}

export function EditProfileForm({
  profile,
  revision,
  onSaved,
  onCancel,
}: Props) {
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

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex flex-col gap-5 rounded-card border border-border bg-primary-soft p-5"
    >
      <h3 className="font-display text-heading-3 text-primary">
        تعديل معلومات الحساب
      </h3>

      <Input
        label="الاسم الكامل"
        value={name}
        readOnly={!canEditName}
        disabled={mutation.isPending}
        onChange={(event) => setName(event.target.value)}
        startIcon={<UserRound size={20} />}
      />

      {!canEditName && (
        <p className="text-xs text-ink-muted">
          تعديل الاسم المرتبط بوثيقة الهوية يتطلب مراجعة الفريق.
        </p>
      )}

      <Input
        label="رقم الهاتف"
        value={phone}
        type="tel"
        dir="ltr"
        disabled={mutation.isPending}
        onChange={(event) => setPhone(event.target.value)}
        startIcon={<Phone size={20} />}
      />

      <p className="text-xs text-ink-muted">
        البريد الإلكتروني غير قابل للتعديل حالياً.
      </p>

      {mutation.isError && (
        <p role="alert" className="text-sm text-error">
          {mutation.error instanceof Error &&
          mutation.error.message === "Name change requires review"
            ? "تغيرت حالة التوثيق. لا يمكن تعديل الاسم حالياً."
            : getApiErrorMessage(mutation.error)}
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          type="submit"
          loading={mutation.isPending}
          disabled={!valid || !changed || mutation.isPending}
          startIcon={<Save size={18} />}
          fullWidth
        >
          حفظ التعديلات
        </Button>

        <Button
          type="button"
          variant="secondary"
          disabled={mutation.isPending}
          onClick={onCancel}
          startIcon={<X size={18} />}
          fullWidth
        >
          إلغاء
        </Button>
      </div>
    </form>
  );
}
