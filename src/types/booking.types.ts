export type Fulfillment = "DELIVERY" | "SELF_PICKUP";

export interface BookingItemInput {
  itemId: number;
  quantity: number;
}

/** POST /bookings/quote body (swagger QuoteBookingDto). */
export interface QuotePayload {
  startDate: string;
  endDate: string;
  fulfillment: Fulfillment;
  items?: BookingItemInput[];
  packageIds?: number[];
}

/** POST /bookings body (swagger CreateBookingDto). */
export interface CreateBookingPayload extends QuotePayload {
  eventTypeId: number;
  address: string;
}

export interface BookingShortage {
  itemId: number | null;
  name: string;
  required: number | null;
  available: number | null;
}

/** View model of the POST /bookings/quote response (pricing.*, wallet.enough). */
export interface BookingQuote {
  days: number | null;
  rental: number | null;
  serviceFee: number | null;
  insurance: number | null;
  total: number | null;
  available: boolean;
  shortages: string[];
  /** Per-item shortage lines from the quote (required vs available). */
  shortageDetails: BookingShortage[];
  walletCovers: boolean | null;
}

export const bookingStatuses = [
  "PENDING",
  "ACCEPTED",
  "REJECTED",
  "CANCELLED",
  "IN_PROGRESS",
  "RETURNED",
  "COMPLETED",
] as const;

/** Values of the swagger `status` enum. */
export type BookingStatus = (typeof bookingStatuses)[number];

export interface BookingLine {
  name: string;
  quantity: number | null;
  /** Line price when the API returns one, else null. */
  price: number | null;
  image: string;
  /** Package contents, e.g. "1 × قوس معدني". Empty for plain items. */
  includes: string[];
}

export interface MyBooking {
  id: number;
  /** Raw API status; unknown values are kept as is. */
  status: string;
  startDate: string;
  endDate: string;
  days: number | null;
  fulfillment: string;
  address: string;
  eventTypeName: string;
  createdAt: string;
  total: number | null;
  rental: number | null;
  serviceFee: number | null;
  insurance: number | null;
  /** Insurance percent of the rental (details only), e.g. 20. */
  insurancePercent: number | null;
  cancellationFee: number | null;
  lateFee: number | null;
  lateDays: number | null;
  lines: BookingLine[];
  rejectionReason: string;
}

export interface BookingListMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface BookingListResult {
  bookings: MyBooking[];
  meta: BookingListMeta | null;
}
