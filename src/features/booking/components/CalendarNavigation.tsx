import { IconButton } from "@/components/ui";
import type { useBookingCalendar } from "../hooks/useBookingCalendar";

export function CalendarNavigation({ month, canGoBack, moveMonth }: Pick<ReturnType<typeof useBookingCalendar>, "month" | "canGoBack" | "moveMonth">) {
  return (
    <div className="calendar-navigation" dir="ltr">
      <IconButton
        label="الشهر السابق"
        direction="left"
        disabled={!canGoBack}
        onClick={() => moveMonth(-1)}
      />

      <strong aria-live="polite">
        {month.toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })}
      </strong>

      <IconButton
        label="الشهر التالي"
        onClick={() => moveMonth(1)}
      />
    </div>
  );
}
