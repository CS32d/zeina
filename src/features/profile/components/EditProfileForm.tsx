import { getApiErrorMessage } from "@/services/api-error";
import type { UserProfile } from "@/types/auth.types";
import { useEditProfileForm } from "../hooks/useEditProfileForm";
import { EditProfileFields } from "./EditProfileFields";
import { EditProfileActions } from "./EditProfileActions";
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
  const { name, setName, phone, setPhone, canEditName, mutation, valid, changed, handleSubmit } = useEditProfileForm({ profile, revision, onSaved });
  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex flex-col gap-5 rounded-card border border-border bg-primary-soft p-5"
    >
      <h3 className="font-display text-heading-3 text-primary">
        تعديل معلومات الحساب
      </h3>

      <EditProfileFields name={name} setName={setName} phone={phone} setPhone={setPhone} canEditName={canEditName} mutation={mutation} />

      {mutation.isError && (
        <p role="alert" className="text-sm text-error">
          {mutation.error instanceof Error &&
          mutation.error.message === "Name change requires review"
            ? "تغيرت حالة التوثيق. لا يمكن تعديل الاسم حالياً."
            : getApiErrorMessage(mutation.error)}
        </p>
      )}

      <EditProfileActions mutation={mutation} valid={valid} changed={changed} onCancel={onCancel} />
    </form>
  );
}
