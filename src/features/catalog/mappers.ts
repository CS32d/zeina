import eventTypeBirthday from "@/assets/home/event-type-birthday.jpg";
import eventTypeEngagement from "@/assets/home/event-type-engagement.jpg";
import eventTypeGraduation from "@/assets/home/event-type-graduation.jpg";
import eventTypeBaby from "@/assets/home/event-type-baby.jpg";
import eventTypeWedding from "@/assets/home/event-type-wedding.jpg";
import eventTypeOpening from "@/assets/home/event-type-opening.jpg";
import packageCake from "@/assets/home/package-cake.jpg";
import productWhiteBackdrop from "@/assets/products/product-white-backdrop.webp";

import type {
  EventTypeData,
  PackageData,
  ProductData,
} from "@/features/home/types";
import type { CatalogDetails } from "@/features/catalog-details/types/details.types";
import type { CatalogPackage } from "@/features/package-catalog/types";
import type { ApiRecord } from "@/types/catalog.types";

/* ---------- safe readers (the swagger declares the response shapes, readers stay defensive) ---------- */

function num(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function str(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value : null;
}

function rec(value: unknown): ApiRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as ApiRecord)
    : null;
}

function apiOrigin(): string {
  const base = import.meta.env.VITE_API_URL || "";

  try {
    return new URL(base).origin;
  } catch {
    return "";
  }
}

/** Accepts absolute URLs or paths relative to the API server. */
function imageOf(record: ApiRecord, fallback: string): string {
  const raw =
    str(record.imageUrl) ?? str(record.image_url) ?? str(record.image);

  if (!raw) return fallback;
  if (/^(https?:|data:|blob:)/i.test(raw)) return raw;

  return `${apiOrigin()}${raw.startsWith("/") ? "" : "/"}${raw}`;
}

export interface PackageLine {
  itemId: number;
  name: string;
  quantity: number;
  image?: string;
}

/** Package items may arrive as { itemId, quantity, item: {...} } or flat. */
export function linesOf(record: ApiRecord): PackageLine[] {
  const list = Array.isArray(record.items) ? record.items : [];

  return list.flatMap((entry) => {
    const line = rec(entry);
    if (!line) return [];

    const inner = rec(line.item) ?? line;
    const itemId = num(line.itemId ?? inner.id ?? line.id, 0);
    const name = str(inner.name) ?? str(line.name) ?? str(line.itemName);

    if (!name) return [];

    return [
      {
        itemId,
        name,
        quantity: num(line.quantity, 1),
        image: str(inner.imageUrl) ?? str(inner.image) ?? undefined,
      },
    ];
  });
}

/* ---------- event types ---------- */

const eventTypeImages: Record<string, { image: string; tagline: string }> = {
  "أعياد الميلاد": { image: eventTypeBirthday, tagline: "حفلات مليئة بالبهجة" },
  "الخطوبة": { image: eventTypeEngagement, tagline: "بداية حكاية جميلة" },
  "حفلات التخرج": { image: eventTypeGraduation, tagline: "لحظة تستحق الاحتفال" },
  "استقبال المواليد": { image: eventTypeBaby, tagline: "أجمل البدايات" },
};

const cycleImages = [
  eventTypeBirthday,
  eventTypeEngagement,
  eventTypeGraduation,
  eventTypeBaby,
  eventTypeWedding,
  eventTypeOpening,
];

/** Arabic text for matching: no diacritics or tatweel, alef/ya/ta-marbuta unified. */
function normalizeArabic(value: string): string {
  return value
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[\u0623\u0625\u0622]/g, "\u0627")
    .replace(/\u0649/g, "\u064A")
    .replace(/\u0629/g, "\u0647")
    .toLowerCase();
}

/**
 * The API gives event types a name only (no image), and the names are free
 * text ("باقة عيد الميلاد", "افتتاح المشاريع"...). So the local image is
 * picked by keyword in the name, not by an exact name match.
 */
const eventTypeKeywords: { image: string; words: string[] }[] = [
  { image: eventTypeBirthday, words: ["ميلاد", "birthday"] },
  { image: eventTypeBaby, words: ["مولود", "مواليد", "بيبي", "baby", "عقيقه", "سبوع"] },
  { image: eventTypeGraduation, words: ["تخرج", "graduation"] },
  { image: eventTypeEngagement, words: ["خطوب", "engagement"] },
  { image: eventTypeWedding, words: ["زفاف", "عرس", "قران", "زواج", "wedding"] },
  {
    image: eventTypeOpening,
    words: ["افتتاح", "مشروع", "شركه", "شركات", "محل", "متجر", "opening"],
  },
];

function eventTypeImageFor(name: string, id: number, index: number): string {
  const text = normalizeArabic(name);
  const hit = eventTypeKeywords.find(({ words }) =>
    words.some((word) => text.includes(normalizeArabic(word))),
  );

  if (hit) return hit.image;

  /* Unknown name: stable by id so an event type keeps its picture whatever the list order. */
  const key = Number.isFinite(id) && id > 0 ? id : index;

  return cycleImages[key % cycleImages.length];
}

/** Event types have no image or tagline in the API: presentation fallbacks. */
export function toEventType(record: ApiRecord, index: number): EventTypeData {
  const name = str(record.name) ?? "";
  const id = num(record.id);
  const known = eventTypeImages[name];

  return {
    id,
    name,
    tagline: known?.tagline ?? "",
    image: imageOf(record, "") || eventTypeImageFor(name, id, index),
  };
}

/* ---------- packages and items ---------- */

function summaryOf(lines: PackageLine[]): string[] {
  return lines.slice(0, 3).map((l) => `${l.quantity} × ${l.name}`);
}

export function toPackage(record: ApiRecord): PackageData {
  const lines = linesOf(record);

  return {
    id: num(record.id),
    name: str(record.name) ?? "",
    description: str(record.description),
    dailyPrice: num(record.dailyPrice),
    imageUrl: imageOf(record, packageCake),
    features: summaryOf(lines),
    rating: 0,
    reviewsCount: 0,
  };
}

export function toProduct(record: ApiRecord): ProductData {
  return {
    id: num(record.id),
    name: str(record.name) ?? "",
    description: str(record.description),
    dailyPrice: num(record.dailyPrice),
    deliveryInstallFee: num(record.deliveryInstallFee),
    imageUrl: imageOf(record, productWhiteBackdrop),
    features: [],
    rating: 0,
    reviewsCount: 0,
  };
}

/**
 * Catalog view model. Backend fields that do not exist yet (event type of a
 * package, colors, package families, bookings count, discount) keep neutral
 * defaults, so the matching filters/sorts are inert instead of hiding data.
 */
function toCatalogEntry(
  base: PackageData | ProductData,
  record: ApiRecord,
  decorItemIds: number[],
): CatalogPackage {
  return {
    id: base.id,
    name: base.name,
    description: base.description,
    dailyPrice: base.dailyPrice,
    imageUrl: base.imageUrl,
    features: base.features,
    rating: base.rating,
    reviewsCount: base.reviewsCount,
    eventTypeId: null,
    packageTypeId: 0,
    decorItemIds,
    colorIds: [],
    createdAt: str(record.createdAt) ?? "",
    bookingsCount: 0,
    discountPercent: 0,
  };
}

export function toPackageEntry(record: ApiRecord): CatalogPackage {
  const lines = linesOf(record);

  return {
    ...toCatalogEntry(
      toPackage(record),
      record,
      lines.map((l) => l.itemId),
    ),
    piecesCount: lines.reduce((sum, l) => sum + (l.quantity || 1), 0),
  };
}

export function toProductEntry(record: ApiRecord): CatalogPackage {
  return toCatalogEntry(toProduct(record), record, []);
}

/* ---------- details pages ---------- */

function detailsBase(
  record: ApiRecord,
  fallbackImage: string,
  category: string,
): Omit<CatalogDetails, "features" | "items"> {
  const name = str(record.name) ?? "";

  return {
    id: num(record.id),
    pageTitle: `تفاصيل ${name}`,
    name,
    category,
    description: str(record.description) ?? "",
    images: [{ src: imageOf(record, fallbackImage), alt: name }],
    colors: [],
    startingPrice: num(record.dailyPrice),
    currency: "$",
    rating: 0,
    reviewsCount: 0,
    relatedEventTypes: [],
  };
}

function instructionsFeature(record: ApiRecord, id: number) {
  const text = str(record.installationInstructions);

  return text
    ? [{ id, title: "تعليمات التركيب", description: text }]
    : [];
}

export function toPackageDetails(record: ApiRecord): CatalogDetails {
  const lines = linesOf(record);

  return {
    ...detailsBase(record, packageCake, "باقة"),
    features: [
      ...lines.map((l, index) => ({
        id: index + 1,
        title: `${l.quantity} × ${l.name}`,
        description: "",
      })),
      ...instructionsFeature(record, lines.length + 1),
    ],
    items: lines.map((l, index) => ({
      id: l.itemId || index + 1,
      name: l.name,
      image: l.image,
    })),
  };
}

export function toProductDetails(record: ApiRecord): CatalogDetails {
  const fee = num(record.deliveryInstallFee);

  const base = detailsBase(record, productWhiteBackdrop, "قطعة ديكور");
  const [first] = base.images;

  return {
    ...base,
    /* The API returns one image: the Figma gallery shows it 3 times below the main one. */
    images: first ? [first, first, first] : base.images,
    features: [
      ...(fee > 0
        ? [
            {
              id: 1,
              title: "رسوم التوصيل والتركيب",
              description: `${fee} $`,
            },
          ]
        : []),
      ...instructionsFeature(record, 2),
    ],
    items: [],
  };
}

/* ---------- eventType (event type) details ---------- */

/**
 * Event types only have { id, name }. The page shows the name, a local
 * image, and "starting from" = the cheapest package (packages are not linked
 * to event types in the API). Features/items/colors stay empty.
 */
export function toEventTypeDetails(
  eventType: EventTypeData,
  lowestPackagePrice: number,
): CatalogDetails {
  return {
    id: eventType.id,
    pageTitle: `تفاصيل مناسبة ${eventType.name}`,
    name: eventType.name,
    category: "مناسبة",
    description: eventType.tagline,
    images: [{ src: eventType.image, alt: eventType.name }],
    colors: [],
    startingPrice: lowestPackagePrice,
    currency: "$",
    rating: 0,
    reviewsCount: 0,
    features: [],
    items: [],
    relatedEventTypes: [],
  };
}
