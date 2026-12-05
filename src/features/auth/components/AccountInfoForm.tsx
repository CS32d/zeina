import { Link } from "react-router";
import { Mail, PhoneCall } from "lucide-react";

import { isAxiosError } from "axios";

import { Alert, Button, Input } from "@/components/ui";

import { getApiErrorMessage } from "@/services/api-error";

import { AuthLayout } from "../components/AuthLayout";
import { RegisterStepper } from "../components/RegisterStepper";
import { UploadedFileRow } from "../components/UploadedFileRow";

import type { useAccountInfoForm } from "../hooks/useAccountInfoForm";

export function AccountInfoForm({ user, front, back, setFront, setBack, submit }: ReturnType<typeof useAccountInfoForm> & { user: NonNullable<ReturnType<typeof useAccountInfoForm>["user"]> }) {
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
