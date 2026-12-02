import { Link, Navigate, useNavigate } from "react-router";
import { PhoneCall } from "lucide-react";

import { Alert, Button, Input } from "@/components/ui";

import { AuthLayout } from "../components/AuthLayout";
import { RegisterStepper } from "../components/RegisterStepper";
import { UploadedFileRow } from "../components/UploadedFileRow";
import { useRegistrationStore } from "../store/registrationStore";

export default function AccountInfoPage() {
  const navigate = useNavigate();
  const { fullName, phone, idFront, idBack, setIdFront, setIdBack, reset } =
    useRegistrationStore();

  // The review step only makes sense after the first step was completed.
  if (!fullName || !phone) {
    return <Navigate to="/register" replace />;
  }

  const missingDocuments = !idFront || !idBack;

  const handleCreate = () => {
    if (missingDocuments) return;

    // TODO: send the account and the identity images to the API.
    reset();
    navigate("/register/pending");
  };

  return (
    <AuthLayout
      title="معلومات الحساب"
      subtitle="أقر بأن المعلومات والوثائق المقدمة صحيحة وتعود إليّ."
      header={<RegisterStepper current="info" />}
    >
      <div className="flex flex-col gap-4 [&_label]:font-display">
        <Input label="الاسم الكامل" value={fullName} readOnly />

        <Input
          label="رقم الهاتف"
          value={phone}
          readOnly
          dir="ltr"
          className="text-end"
          startIcon={<PhoneCall size={20} className="text-primary" />}
        />

        <div className="flex flex-col gap-3">
          {idFront && (
            <UploadedFileRow
              label="الوجه الامامي للهوية"
              file={idFront}
              onRemove={() => setIdFront(null)}
            />
          )}

          {idBack && (
            <UploadedFileRow
              label="الوجه الخلفي للهوية"
              file={idBack}
              onRemove={() => setIdBack(null)}
            />
          )}

          {missingDocuments && (
            <Alert variant="warning">
              ارفع صورتي الهوية من{" "}
              <Link
                to="/register/identity"
                className="font-bold text-primary underline"
              >
                صفحة توثيق الهوية
              </Link>{" "}
              للمتابعة.
            </Alert>
          )}
        </div>

        <Button
          fullWidth
          disabled={missingDocuments}
          onClick={handleCreate}
        >
          إنشاء حساب
        </Button>

        <Link
          to="/register/identity"
          className="text-center text-caption font-semibold text-ink hover:text-primary hover:underline"
        >
          العودة إلى معلومات الحساب
        </Link>
      </div>
    </AuthLayout>
  );
}
