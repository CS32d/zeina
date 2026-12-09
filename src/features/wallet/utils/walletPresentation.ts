export const transactionLabels: Record<string, string> = {
  TOPUP: "شحن الرصيد",
  HOLD: "حجز مبلغ",
  RELEASE: "تحرير مبلغ محجوز",
  RENT_CHARGE: "تكلفة التأجير",
  CANCEL_FEE: "رسوم الإلغاء",
  LATE_FEE: "رسوم التأخير",
  COMPENSATION: "تعويض",
  INSURANCE_REFUND: "استرداد التأمين",
};

/** Money in (in) or out (out); null when the API type has no fixed direction. */
export function directionOf(type: string): "in" | "out" | null {
  if (["TOPUP", "RELEASE", "INSURANCE_REFUND"].includes(type)) return "in";
  if (["HOLD", "RENT_CHARGE", "CANCEL_FEE", "LATE_FEE"].includes(type)) {
    return "out";
  }

  return null;
}

/**
 * التعويض يُخصم من محفظة الزبون، فيُعرض بالأحمر مع إشارة سالبة.
 * لا نضيفه إلى directionOf كي تبقى شارة «نوع العملية» كما هي.
 */
export function isDeduction(type: string): boolean {
  return directionOf(type) === "out" || type === "COMPENSATION";
}

export function formatDate(value: string) {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "غير متوفر"
    : new Intl.DateTimeFormat("ar", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}
