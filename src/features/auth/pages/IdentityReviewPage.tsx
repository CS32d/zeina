import hourglass from "@/assets/auth/hourglass.webp";

import { AuthLayout } from "../components/AuthLayout";

export default function IdentityReviewPage() {
  return (
    <AuthLayout wide>
      <div
        role="status"
        className="flex flex-col items-center gap-3 text-center"
      >
        <img
          src={hourglass}
          alt=""
          width={76}
          height={165}
          className="h-[165px] w-auto"
        />

        <div className="flex flex-col items-center gap-1">
          <h1 className="font-display text-heading-1 text-[#E39598] sm:whitespace-nowrap">
            أهلاً بك في Event Box!
          </h1>

          <p className="font-display text-heading-3 text-ink">
            تم إنشاء حسابك بنجاح
          </p>
        </div>

        <p className="text-caption text-ink">
          نعمل الآن على مراجعة هويتك، وسنرسل إليك إشعاراً فور اعتمادها لتتمكن
          من إتمام حجوزاتك.
        </p>
      </div>
    </AuthLayout>
  );
}
