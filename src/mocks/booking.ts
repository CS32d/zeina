import type {
  DayAvailability,
} from "@/features/booking/types";

// DEMO ONLY: Replace with real availability data.
export function getMockAvailability(
  date: Date,
): DayAvailability {
  const day = date.getDate();

  if ([15, 18, 20, 21, 25, 26, 28, 30].includes(day)) {
    return "booked";
  }

  if ([14, 16, 27, 29].includes(day)) {
    return "partial";
  }

  return "available";
}

export const bookingExtras = [
  { id: "lighting", label: "إضاءات إضافية" },
  { id: "stands", label: "ستاندات" },
  { id: "welcome-board", label: "لوحة ترحيبية أكريليك" },
  { id: "metal-arch", label: "قوس معدني" },
];
