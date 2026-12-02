import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { Button } from "@/components/ui";
import { FileDropzone } from "@/components/ui/FileDropzone";

import { AuthLayout } from "../components/AuthLayout";
import { RegisterStepper } from "../components/RegisterStepper";
import { useRegistrationStore } from "../store/registrationStore";

const ID_HINT = "يدعم (PNG, JPG) حتى 5 ميغابايت";

export default function IdentityVerificationPage() {
  const navigate = useNavigate();
  const { idFront, idBack, setIdFront, setIdBack } = useRegistrationStore();
  const [submitted, setSubmitted] = useState(false);

  const handleContinue = () => {
    setSubmitted(true);
    if (!idFront || !idBack) return;
    navigate("/register/account-info");
  };

  return (
    <AuthLayout
      title="وثق هويتك"
      subtitle="خطوة بسيطة نحو تجربة تأجير آمنة وموثوقة."
      header={<RegisterStepper current="identity" />}
    >
      <div className="flex flex-col gap-3">
        <FileDropzone
          title="اضغط لرفع الوجه الامامي للهوية"
          hint={ID_HINT}
          file={idFront}
          onChange={setIdFront}
          error={submitted && !idFront ? "الوجه الأمامي للهوية مطلوب" : ""}
        />

        <FileDropzone
          title="اضغط لرفع الوجه الخلفي للهوية"
          hint={ID_HINT}
          file={idBack}
          onChange={setIdBack}
          error={submitted && !idBack ? "الوجه الخلفي للهوية مطلوب" : ""}
        />

        <Button fullWidth onClick={handleContinue}>
          متابعة
        </Button>

        <Link
          to="/register"
          className="text-center text-caption text-ink hover:text-primary hover:underline"
        >
          العودة إلى معلومات الحساب
        </Link>
      </div>
    </AuthLayout>
  );
}
