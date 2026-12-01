export type DayAvailability =
  | "available"
  | "partial"
  | "booked";

export type SetupMethod =
  | "team"
  | "self";

export interface BookingDraft {
  date: string;
  eventTypeId: number | null;
  packageId: number | null;
  itemId: number | null;
  setupMethod: SetupMethod | null;
  address: string;
  extras: string[];
  notes: string;
}
