import { UserRound, Phone } from "lucide-react";
import { Input } from "@/components/ui";

import type { useEditProfileForm } from "../hooks/useEditProfileForm";

export function EditProfileFields({ name, setName, phone, setPhone, canEditName, mutation }: Pick<ReturnType<typeof useEditProfileForm>, "name" | "setName" | "phone" | "setPhone" | "canEditName" | "mutation">) {
  return (
    <>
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
    </>
  );
}
