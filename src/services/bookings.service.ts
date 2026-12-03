import axios from "axios";

import { api } from "./api";

import type { ApiResponse } from "@/types/api.types";
import type {
  BookingQuote,
  CreateBookingPayload,
  QuotePayload,
} from "@/types/booking.types";

type Rec = Record<string, unknown>;

function rec(value: unknown): Rec {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Rec)
    : {};
}

function numOrNull(value: unknown): number | null {
  if (value === undefined || value === null || value === "") return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

/** Shape confirmed from a real POST /bookings/quote response. */
function normalizeQuote(raw: unknown): BookingQuote {
  const data = rec(raw);
  const pricing = rec(data.pricing);
  const wallet = rec(data.wallet);
  const shortages = Array.isArray(data.shortages) ? data.shortages : [];

  return {
    days: numOrNull(data.days),
    rental: numOrNull(pricing.rentalTotal),
    serviceFee: numOrNull(pricing.serviceTotal),
    insurance: numOrNull(pricing.insuranceAmount),
    total: numOrNull(pricing.total),
    available: data.available === true,
    shortages: shortages.map((entry) => {
      const line = rec(entry);
      const name =
        typeof line.name === "string" ? line.name : `#${String(line.itemId ?? "")}`;

      return `${name} (مطلوب ${String(line.required ?? "?")}، متوفر ${String(line.available ?? "?")})`;
    }),
    walletCovers:
      typeof wallet.enough === "boolean" ? wallet.enough : null,
  };
}

export function getBookingErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error) && error.response) {
    const { status, data } = error.response;
    const message = rec(data).message;
    const text = Array.isArray(message)
      ? message.join("، ")
      : typeof message === "string"
        ? message
        : "";

    if (status === 403) {
      return "يجب توثيق الهوية قبل إنشاء حجز.";
    }

    if (status === 404) {
      return "نوع المناسبة المختار غير متاح حالياً، يرجى اختيار نوع آخر.";
    }

    if (status === 409) {
      return "الكمية غير متوفرة في الفترة المختارة.";
    }

    if (status === 400) {
      return text
        ? `تعذر إتمام الحجز: ${text}`
        : "تحقق من التواريخ والرصيد وبيانات الحجز.";
    }
  }

  return "تعذر تنفيذ الطلب، يرجى المحاولة مجدداً.";
}

export const bookingsService = {
  async quote(payload: QuotePayload, signal?: AbortSignal) {
    const { data } = await api.post<ApiResponse<unknown>>(
      "/bookings/quote",
      payload,
      { signal },
    );

    return normalizeQuote(data.data);
  },

  async create(payload: CreateBookingPayload) {
    const { data } = await api.post<ApiResponse<unknown>>(
      "/bookings",
      payload,
    );

    return data.data;
  },
};
