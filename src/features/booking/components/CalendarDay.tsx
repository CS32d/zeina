import { dateKey } from "../utils/calendarDate";

export function CalendarDay({ year, monthIndex, day, todayKey, value, endValue, onChange }: { year: number; monthIndex: number; day: number; todayKey: string; value: string; endValue: string; onChange: (start: string, end: string) => void }) {

  const date = new Date(year, monthIndex, day);
  const key = dateKey(date);
  const past = key < todayKey;
  const selected =
    Boolean(value) && key >= value && key <= (endValue || value);

  const statusLabel = past ? "تاريخ سابق" : "متاح";

  return (
    <button
      type="button"
      disabled={past}
      aria-pressed={selected}
      aria-label={`${key} - ${statusLabel}`}
      className={[
        "calendar-day",
        past ? "past" : "available",
        selected ? "selected" : "",
      ].join(" ")}
      onClick={() => {
        if (!value || endValue !== value || key < value) {
          onChange(key, key);
        } else {
          onChange(value, key);
        }
      }}
    >
      {day}
    </button>
  );
}
