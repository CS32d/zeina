import { useState } from "react";

import { getMockAvailability } from "@/mocks/booking";

interface BookingCalendarProps {
  value: string;
  onChange: (date: string) => void;
}

const weekdays = [
  "أحد", "اثن", "ثلا", "أرب", "خمي", "جمع", "سبت",
];

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function BookingCalendar({
  value,
  onChange,
}: BookingCalendarProps) {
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

  return (
    <section className="booking-calendar">
      <h2>اختر تاريخ الحجز</h2>

      <div className="calendar-navigation" dir="ltr">
        <button
          type="button"
          aria-label="الشهر السابق"
          disabled={!canGoBack}
          onClick={() => moveMonth(-1)}
        >
          ‹
        </button>

        <strong aria-live="polite">
          {month.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </strong>

        <button
          type="button"
          aria-label="الشهر التالي"
          onClick={() => moveMonth(1)}
        >
          ›
        </button>
      </div>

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

          const date = new Date(year, monthIndex, day);
          const key = dateKey(date);
          const status = getMockAvailability(date);
          const past = key < todayKey;
          const selected = key === value;

          const statusLabel = past
            ? "تاريخ سابق"
            : status === "booked"
              ? "محجوز"
              : status === "partial"
                ? "محجوز جزئياً"
                : "متاح";

          return (
            <button
              key={key}
              type="button"
              disabled={past || status !== "available"}
              aria-pressed={selected}
              aria-label={`${key} - ${statusLabel}`}
              className={[
                "calendar-day",
                past ? "past" : status,
                selected ? "selected" : "",
              ].join(" ")}
              onClick={() => onChange(key)}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="calendar-legend">
        <span><i className="available" />متاح</span>
        <span><i className="partial" />محجوز جزئياً</span>
        <span><i className="booked" />محجوز</span>
      </div>

      <p className="calendar-selection" aria-live="polite">
        {value ? `التاريخ المختار: ${value}` : "لم يتم اختيار تاريخ"}
      </p>

      <small className="booking-demo-notice">
        بيانات التوفر تجريبية
      </small>
    </section>
  );
}
