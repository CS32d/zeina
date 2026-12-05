import { useBookingCalendar } from "../hooks/useBookingCalendar";
import { CalendarNavigation } from "./CalendarNavigation";
import { CalendarGrid } from "./CalendarGrid";
interface BookingCalendarProps {
  value: string;
  endValue: string;
  /** First click sets the pickup date, second click sets the return date. */
  onChange: (start: string, end: string) => void;
}

export function BookingCalendar({
  value,
  endValue,
  onChange,
}: BookingCalendarProps) {
  const { todayKey, month, year, monthIndex, cells, canGoBack, moveMonth } = useBookingCalendar();
  return (
    <section className="booking-calendar">
      <h2>اختر تاريخ الحجز</h2>

      <CalendarNavigation month={month} canGoBack={canGoBack} moveMonth={moveMonth} />

      <CalendarGrid cells={cells} year={year} monthIndex={monthIndex} todayKey={todayKey} value={value} endValue={endValue} onChange={onChange} />

      <p className="calendar-selection" aria-live="polite">
        {value
          ? `من ${value} إلى ${endValue || value}`
          : "لم يتم اختيار تاريخ"}
      </p>

      <small className="booking-demo-notice">
        اختر يوم الاستلام ثم يوم الإرجاع. التوفر يُتحقق منه عند مراجعة الحجز.
      </small>
    </section>
  );
}
