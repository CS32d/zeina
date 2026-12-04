import type { VerificationStatus } from "@/types/auth.types";

export const verificationLabels: Record<VerificationStatus, string> = {
  NONE: "غير موثق",
  PENDING: "قيد المراجعة",
  APPROVED: "تم توثيق الهوية",
  REJECTED: "تم رفض التوثيق",
};

export const verificationColors: Record<VerificationStatus, string> = {
  NONE: "bg-stone-100 text-stone-700",
  PENDING: "bg-amber-50 text-amber-800",
  APPROVED: "bg-green-50 text-green-700",
  REJECTED: "bg-red-50 text-red-700",
};

export function formatDate(value: string) {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "غير متوفر"
    : new Intl.DateTimeFormat("ar", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(date);
}
