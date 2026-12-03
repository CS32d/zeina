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

/** View model of the POST /bookings/quote response (pricing.*, wallet.enough). */
export interface BookingQuote {
  days: number | null;
  rental: number | null;
  serviceFee: number | null;
  insurance: number | null;
  total: number | null;
  available: boolean;
  shortages: string[];
  walletCovers: boolean | null;
}
