import axios from "axios";

import { api } from "./api";

import type { ApiResponse } from "@/types/api.types";
import type {
  BookingLine,
  BookingListMeta,
  BookingListResult,
  BookingQuote,
  MyBooking,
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

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function bookingLines(value: unknown): BookingLine[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((entry) => {
    const line = rec(entry);
    const inner = rec(line.item ?? line.package);
    const name = text(line.name) || text(inner.name);

    if (!name) return [];

    return [
      {
        name,
        quantity: numOrNull(line.quantity),
        price: numOrNull(line.lineTotal ?? line.total ?? line.price ?? line.dailyPrice),
        image: text(line.imageUrl) || text(inner.imageUrl),
        includes: Array.isArray(line.items)
          ? line.items.flatMap((entry) => {
              const sub = rec(entry);
              const subName = text(sub.name);

              return subName
                ? [`${numOrNull(sub.quantity) ?? 1} × ${subName}`]
                : [];
            })
          : [],
      },
    ];
  });
}

/**
 * Shapes follow the swagger response schemas (GET /bookings/me rows and
 * GET /bookings/{id}). No non-empty real sample has been seen yet, so a few
 * legacy field names are still accepted as a safety net.
 */
function normalizeBooking(raw: unknown): MyBooking {
  const data = rec(raw);
  const pricing = rec(data.pricing);
  const lines = rec(data.lines);
  const eventType = rec(data.eventType);

  return {
    id: Number(data.id),
    status: text(data.status),
    startDate: text(data.startDate).slice(0, 10),
    endDate: text(data.endDate).slice(0, 10),
    days: numOrNull(data.days),
    fulfillment: text(data.fulfillment),
    address: text(data.address),
    eventTypeName: text(eventType.name) || text(data.eventTypeName),
    createdAt: text(data.createdAt),
    // List rows carry `total`; the details pricing block has no `total`,
    // only `heldTotal` (rental + service + insurance held from the wallet).
    total: numOrNull(data.total ?? pricing.heldTotal ?? pricing.total),
    rental: numOrNull(pricing.rentalTotal ?? data.rentalTotal),
    serviceFee: numOrNull(pricing.serviceTotal ?? data.serviceTotal),
    insurance: numOrNull(pricing.insuranceAmount ?? data.insuranceAmount),
    insurancePercent: numOrNull(pricing.insurancePercent),
    cancellationFee: numOrNull(pricing.cancellationFee),
    lateFee: numOrNull(pricing.lateFee),
    lateDays: numOrNull(pricing.lateDays),
    lines: [
      ...bookingLines(lines.packages ?? data.packages),
      ...bookingLines(lines.items ?? data.items),
    ],
    rejectionReason:
      text(data.rejectionReason) || text(data.rejectReason) || text(data.reason),
  };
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
    shortageDetails: shortages.map((entry) => {
      const line = rec(entry);

      return {
        itemId: numOrNull(line.itemId),
        name: typeof line.name === "string" ? line.name : "",
        required: numOrNull(line.required),
        available: numOrNull(line.available),
      };
    }),
    walletCovers:
      typeof wallet.enough === "boolean" ? wallet.enough : null,
  };
}

/** Known backend messages (English) -> Arabic. Ids in the message are kept. */
function translateBookingMessage(text: string): string {
  const ids = text.match(/:\s*([\d,\s]+)\s*$/)?.[1]?.trim();
  const suffix = ids ? ` (رقم ${ids})` : "";

  if (/items? not found or inactive/i.test(text)) {
    return `بعض المنتجات غير موجودة أو غير مفعّلة${suffix}، يرجى إزالتها من السلة.`;
  }

  if (/packages? not found or inactive/i.test(text)) {
    return `بعض الباقات غير موجودة أو غير مفعّلة${suffix}، يرجى إزالتها من السلة.`;
  }

  if (/event type not found or inactive/i.test(text)) {
    return "نوع المناسبة المختار غير متاح حالياً، يرجى اختيار نوع آخر.";
  }

  if (/insufficient|not enough.*(balance|funds)/i.test(text)) {
    return "رصيد المحفظة لا يكفي لإتمام الحجز.";
  }

  return "";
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
    const known = translateBookingMessage(text);

    if (known) return known;

    if (status === 403) {
      return "لا يمكن إتمام الحجز حالياً بسبب صلاحيات الحساب.";
    }

    if (status === 404) {
      return "تعذر العثور على أحد عناصر الحجز، يرجى مراجعة السلة ونوع المناسبة.";
    }

    if (status === 409) {
      return "الكمية غير متوفرة في الفترة المختارة.";
    }

    if (status === 400) {
      return "تعذر إتمام الحجز، تحقق من التواريخ والرصيد وبيانات الحجز.";
    }
  }

  return "تعذر تنفيذ الطلب، يرجى المحاولة مجدداً.";
}

export function getCancelErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error) && error.response) {
    if (error.response.status === 409) {
      return "لا يمكن إلغاء الحجز في حالته الحالية.";
    }

    if (error.response.status === 404) {
      return "الحجز غير موجود.";
    }
  }

  return "تعذر إلغاء الحجز، يرجى المحاولة مجدداً.";
}

/** Booking id from the POST /bookings response (shape not seen yet). */
export function bookingIdOf(created: unknown): number | null {
  const data = rec(created);
  const id = numOrNull(data.id ?? rec(data.booking).id);

  return id;
}

export const bookingsService = {
  async listMine(
    params: {
      page?: number;
      limit?: number;
      status?: string;
      /** Optional YYYY-MM-DD range filters supported by GET /bookings/me. */
      from?: string;
      to?: string;
    },
    signal?: AbortSignal,
  ): Promise<BookingListResult> {
    const { data } = await api.get<
      ApiResponse<unknown[]> & { meta?: BookingListMeta }
    >("/bookings/me", { params, signal });

    return {
      bookings: Array.isArray(data.data)
        ? data.data.map(normalizeBooking)
        : [],
      meta: data.meta ?? null,
    };
  },

  async get(id: number, signal?: AbortSignal) {
    const { data } = await api.get<ApiResponse<unknown>>(
      `/bookings/${id}`,
      { signal },
    );

    return normalizeBooking(data.data);
  },

  /** PATCH /bookings/{id}/cancel: only call from an explicit user click. */
  async cancel(id: number) {
    const { data } = await api.patch<ApiResponse<unknown>>(
      `/bookings/${id}/cancel`,
    );

    return data.data;
  },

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
