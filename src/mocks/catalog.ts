/**
 * Mock data for the package catalog, shaped like the API responses so react-query
 * hooks can replace it later:
 *
 *   catalogEventTypes  -> GET /api/event-types
 *   catalogPackages    -> GET /api/packages
 *   packageTypes, decorItems, colorOptions -> not in the API yet
 *                       (decorItems could come from GET /api/items)
 */
import type {
  ColorOption,
  FilterOption,
  SortKey,
  CatalogEventType,
  CatalogPackage,
} from "@/features/package-catalog/types";

import packageCake from "@/assets/home/package-cake.jpg";

export const catalogEventTypes: CatalogEventType[] = [
  { id: 2, name: "الخطوبة" },
  { id: 1, name: "أعياد الميلاد" },
  { id: 5, name: "الزفاف" },
  { id: 3, name: "حفلات التخرج" },
  { id: 4, name: "استقبال المواليد" },
];

export const packageTypes: FilterOption[] = [
  { id: 1, name: "الباقة الكلاسيكية" },
  { id: 2, name: "الباقة الوردية" },
  { id: 3, name: "الباقة الذهبية" },
];

export const decorItems: FilterOption[] = [
  { id: 1, name: "بالون" },
  { id: 2, name: "ستاندات" },
  { id: 3, name: "شمعدانات" },
];

export const colorOptions: ColorOption[] = [
  { id: "peach", label: "خوخي", hex: "#EFB9AD" },
  { id: "blush", label: "وردي", hex: "#EFB9AD" },
  { id: "orange", label: "برتقالي", hex: "#F5704A" },
  { id: "blue", label: "أزرق", hex: "#030BA6" },
  { id: "red", label: "أحمر", hex: "#BC0000" },
  { id: "olive", label: "زيتي", hex: "#828D00" },
];

export const sortOptions: { key: SortKey; label: string }[] = [
  { key: "topRated", label: "الأعلى تقييماً" },
  { key: "discounts", label: "الحسومات" },
  { key: "newest", label: "الأحدث" },
  { key: "mostBooked", label: "الأكثر حجزا" },
];

const features = ["12 قطعة ديكور", "تركيب وتجهيز", "نقل وتوصيل"];

const base = {
  description: "تنسيق متكامل ، ديكور ، طاولة ضيافة",
  imageUrl: packageCake,
  features,
  reviewsCount: 892,
};

export const catalogPackages: CatalogPackage[] = [
  {
    ...base,
    id: 1,
    name: "باقة الاناقة الرومانسية",
    dailyPrice: 75,
    rating: 4.8,
    badge: "حفلة خطوبة",
    eventTypeId: 2,
    packageTypeId: 1,
    decorItemIds: [1, 2],
    colorIds: ["blush", "peach"],
    createdAt: "2026-11-20",
    bookingsCount: 40,
    discountPercent: 0,
  },
  {
    ...base,
    id: 2,
    name: "باقة الأناقة الوردية",
    dailyPrice: 90,
    rating: 4.6,
    badge: "حفلة خطوبة",
    eventTypeId: 2,
    packageTypeId: 2,
    decorItemIds: [1, 3],
    colorIds: ["blush"],
    createdAt: "2026-11-25",
    bookingsCount: 65,
    discountPercent: 10,
  },
  {
    ...base,
    id: 3,
    name: "باقة الاناقة الرومانسية",
    dailyPrice: 120,
    rating: 4.9,
    badge: "حفلة خطوبة",
    eventTypeId: 2,
    packageTypeId: 3,
    decorItemIds: [2, 3],
    colorIds: ["orange", "peach"],
    createdAt: "2026-10-02",
    bookingsCount: 90,
    discountPercent: 15,
  },
  {
    ...base,
    id: 4,
    name: "باقة الاناقة الرومانسية",
    dailyPrice: 60,
    rating: 4.2,
    badge: "حفلة خطوبة",
    eventTypeId: 2,
    packageTypeId: 1,
    decorItemIds: [1],
    colorIds: ["blue"],
    createdAt: "2026-09-14",
    bookingsCount: 12,
    discountPercent: 0,
  },
  {
    ...base,
    id: 5,
    name: "باقة الاناقة الرومانسية",
    dailyPrice: 150,
    rating: 4.7,
    badge: "حفلة خطوبة",
    eventTypeId: 2,
    packageTypeId: 3,
    decorItemIds: [1, 2, 3],
    colorIds: ["red", "blush"],
    createdAt: "2026-11-28",
    bookingsCount: 55,
    discountPercent: 5,
  },
  {
    ...base,
    id: 6,
    name: "باقة الاناقة الرومانسية",
    dailyPrice: 75,
    rating: 4.8,
    badge: "حفلة خطوبة",
    eventTypeId: 2,
    packageTypeId: 2,
    decorItemIds: [2],
    colorIds: ["olive", "peach"],
    createdAt: "2026-08-30",
    bookingsCount: 30,
    discountPercent: 0,
  },
  {
    ...base,
    id: 7,
    name: "باقة عيد الميلاد المرحة",
    dailyPrice: 70,
    rating: 4.5,
    badge: "عيد ميلاد",
    eventTypeId: 1,
    packageTypeId: 2,
    decorItemIds: [1],
    colorIds: ["orange", "blue"],
    createdAt: "2026-11-10",
    bookingsCount: 80,
    discountPercent: 0,
  },
  {
    ...base,
    id: 8,
    name: "باقة الزفاف الملكية",
    dailyPrice: 200,
    rating: 5,
    badge: "زفاف",
    eventTypeId: 5,
    packageTypeId: 3,
    decorItemIds: [2, 3],
    colorIds: ["blush", "red"],
    createdAt: "2026-07-01",
    bookingsCount: 25,
    discountPercent: 20,
  },
  {
    ...base,
    id: 9,
    name: "باقة التخرج الأنيقة",
    dailyPrice: 85,
    rating: 4.4,
    badge: "حفلة تخرج",
    eventTypeId: 3,
    packageTypeId: 1,
    decorItemIds: [1, 2],
    colorIds: ["blue"],
    createdAt: "2026-06-18",
    bookingsCount: 18,
    discountPercent: 0,
  },
  {
    ...base,
    id: 10,
    name: "باقة استقبال المولود",
    dailyPrice: 95,
    rating: 4.6,
    badge: "استقبال مولود",
    eventTypeId: 4,
    packageTypeId: 2,
    decorItemIds: [1, 3],
    colorIds: ["peach", "olive"],
    createdAt: "2026-05-22",
    bookingsCount: 22,
    discountPercent: 0,
  },
];
