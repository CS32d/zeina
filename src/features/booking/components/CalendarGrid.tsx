import { CalendarDay } from "./CalendarDay";

import type { useBookingCalendar } from "../hooks/useBookingCalendar";
import { dateKey } from "../utils/calendarDate";
const weekdays = [
  "أحد", "اثن", "ثلا", "أرب", "خمي", "جمع", "سبت",
];

export function CalendarGrid({ cells, year, monthIndex, todayKey, value, endValue, onChange }: Pick<ReturnType<typeof useBookingCalendar>, "cells" | "year" | "monthIndex" | "todayKey"> & { value: string; endValue: string; onChange: (start: string, end: string) => void }) {
  return (
    <div className="calendar-grid" dir="ltr">
      {weekdays.map(day => (
        <span key={day} className="calendar-weekday">
          {day}
        </span>
      ))}

      {cells.map((day, index) => {
        if (day === null) {
          return <span key={`empty-${index}`} />;
        }

          return <CalendarDay key={dateKey(new Date(year, monthIndex, day))} year={year} monthIndex={monthIndex} day={day} todayKey={todayKey} value={value} endValue={endValue} onChange={onChange} />;
      })}
    </div>
  );
}
