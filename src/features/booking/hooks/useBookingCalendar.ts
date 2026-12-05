import { useState } from "react";
import { dateKey } from "../utils/calendarDate";

export function useBookingCalendar() {
  const today = new Date();
  const todayKey = dateKey(today);

  const [month, setMonth] = useState(
    () => new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    )
  );

  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  const firstDay = new Date(year, monthIndex, 1).getDay();

  const daysCount = new Date(
    year, monthIndex + 1, 0
  ).getDate();

  const cells = Array.from(
    { length: Math.ceil((firstDay + daysCount) / 7) * 7 },
    (_, index) => {
      const day = index - firstDay + 1;

      return day > 0 && day <= daysCount
        ? day
        : null;
    }
  );

  const canGoBack =
    year * 12 + monthIndex >
    today.getFullYear() * 12 + today.getMonth();

  function moveMonth(offset: number) {
    setMonth(
      current => new Date(
        current.getFullYear(),
        current.getMonth() + offset,
        1
      )
    );
  }

  return { todayKey, month, year, monthIndex, cells, canGoBack, moveMonth };
}
