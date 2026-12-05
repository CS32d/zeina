import { Save, X } from "lucide-react";
import { Button } from "@/components/ui";

import type { useEditProfileForm } from "../hooks/useEditProfileForm";

export function EditProfileActions({ mutation, valid, changed, onCancel }: Pick<ReturnType<typeof useEditProfileForm>, "mutation" | "valid" | "changed"> & { onCancel: () => void }) {
  return (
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
  );
}
