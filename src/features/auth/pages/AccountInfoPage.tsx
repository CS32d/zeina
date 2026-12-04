import { Link, Navigate, useNavigate } from "react-router";
import { Mail, PhoneCall } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import { Alert, Button, Input } from "@/components/ui";
import { useAuthStore } from "@/stores/auth.store";
import { verificationService } from "@/services/verification.service";
import { getApiErrorMessage } from "@/services/api-error";

import { AuthLayout } from "../components/AuthLayout";
import { RegisterStepper } from "../components/RegisterStepper";
import { UploadedFileRow } from "../components/UploadedFileRow";
import { useRegistrationStore } from "../store/registrationStore";

export default function AccountInfoPage() {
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

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AuthLayout
      title="معلومات الحساب"
      subtitle="أقر بأن المعلومات والوثائق المقدمة صحيحة وتعود إليّ."
      header={<RegisterStepper current="info" />}
    >
      <div className="flex flex-col gap-4 [&_label]:font-display">
        <Input label="الاسم الكامل" value={user.name} readOnly />

        <Input
          label="البريد الإلكتروني"
          value={user.email}
          readOnly
          dir="ltr"
          startIcon={<Mail size={20} className="text-primary" />}
        />

        <Input
          label="رقم الهاتف"
          value={user.phone || "غير مضاف"}
          readOnly
          startIcon={<PhoneCall size={20} className="text-primary" />}
        />

        {front && back ? (
          <>
            <UploadedFileRow
              label="الوجه الأمامي للهوية"
              file={front}
              onRemove={() => {
                if (!submit.isPending) setFront(null);
              }}
            />
            <UploadedFileRow
              label="الوجه الخلفي للهوية"
              file={back}
              onRemove={() => {
                if (!submit.isPending) setBack(null);
              }}
            />
          </>
        ) : (
          <Alert variant="warning">
            يرجى رفع الوجهين الأمامي والخلفي للهوية من صفحة توثيق الهوية.
          </Alert>
        )}

        {submit.isError && (
          <p role="alert" className="text-center text-sm text-error">
            {isAxiosError(submit.error) &&
            (!submit.error.response ||
              (submit.error.response.status ?? 0) >= 500)
              ? "تعذر تأكيد نتيجة الإرسال. تحقق من حالة التوثيق قبل إعادة المحاولة."
              : getApiErrorMessage(submit.error)}
          </p>
        )}

        <Button
          fullWidth
          loading={submit.isPending}
          disabled={!front || !back || submit.isPending}
          onClick={() => {
            if (front && back && !submit.isPending) {
              submit.mutate({ front, back });
            }
          }}
        >
          إرسال طلب التوثيق
        </Button>

        {!submit.isPending && (
          <Link
            to="/register/identity"
            className="text-center text-caption font-semibold text-ink hover:text-primary hover:underline"
          >
            العودة إلى توثيق الهوية
          </Link>
        )}
      </div>
    </AuthLayout>
  );
}
