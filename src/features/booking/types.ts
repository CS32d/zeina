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
  /** Wired: optional add-on products, booked as extra items. */
  extraItemIds: number[];
  /** NOT WIRED: the API has no booking notes field; never sent. */
  notes: string;
  /** NOT WIRED: no delivery/dismantle time fields in the API; never sent. */
  deliveryTime: string;
  dismantleTime: string;
  setupMethod: SetupMethod | null;
  address: string;
}
