export const statusLabels: Record<string, string> = {
  PENDING: "قيد الانتظار",
  ACCEPTED: "مقبولة",
  REJECTED: "مرفوضة",
  CANCELLED: "ملغاة",
  IN_PROGRESS: "قيد التنفيذ",
  RETURNED: "تم الإرجاع",
  COMPLETED: "مكتملة",
};

/** Statuses where the API still allows cancel (not after delivery). */
export function canCancel(status: string) {
  return status === "PENDING" || status === "ACCEPTED";
}

export function statusLabel(status: string) {
  return statusLabels[status] ?? status;
}

export function statusTone(status: string) {
  if (status === "ACCEPTED" || status === "COMPLETED") return "ok";
  if (status === "REJECTED" || status === "CANCELLED") return "bad";
  if (status === "PENDING") return "wait";
  return "info";
}

export function formatDay(value: string) {
  const date = new Date(`${value}T00:00:00`);

  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("ar", {
        day: "numeric",
        month: "long",
      }).format(date);
}

export function formatFullDate(value: string) {
  const date = new Date(`${value}T00:00:00`);

  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("ar", { dateStyle: "medium" }).format(date);
}

export function money(value: number | null | undefined) {
  return value === null || value === undefined
    ? "—"
    : `${Number.isInteger(value) ? value : value.toFixed(2)}$`;
}

/** Days between start and end, inclusive, when the API gives no count. */
export function daysOf(start: string, end: string, days: number | null) {
  if (days !== null) return days;

  const a = new Date(`${start}T00:00:00`).getTime();
  const b = new Date(`${end}T00:00:00`).getTime();

  return Number.isNaN(a) || Number.isNaN(b)
    ? null
    : Math.round((b - a) / 86_400_000) + 1;
}
