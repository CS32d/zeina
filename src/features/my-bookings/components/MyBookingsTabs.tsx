const tabs = [
  { key: "", label: "الكل" },
  { key: "ACCEPTED", label: "مقبولة" },
  { key: "PENDING", label: "قيد المراجعة" },
  { key: "REJECTED", label: "مرفوضة" },
] as const;

import type { useMyBookingsPage } from "../hooks/useMyBookingsPage";

export function MyBookingsTabs({ status, setStatus, setPage }: Pick<ReturnType<typeof useMyBookingsPage>, "status" | "setStatus" | "setPage">) {
  return (
    <div className="my-bookings-tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          role="tab"
          aria-selected={status === tab.key}
          onClick={() => {
            setStatus(tab.key);
            setPage(1);
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
