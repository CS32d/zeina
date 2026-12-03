export type DayAvailability =
  | "available"
  | "partial"
  | "booked";

/** team -> DELIVERY, self -> SELF_PICKUP in the API. */
export type SetupMethod =
  | "team"
  | "self";

export interface BookingDraft {
  /** Pickup date, YYYY-MM-DD. */
  date: string;
  /** Return date (inclusive), YYYY-MM-DD. */
  endDate: string;
  eventTypeId: number | null;
  packageId: number | null;
  itemId: number | null;
  setupMethod: SetupMethod | null;
  address: string;
}
