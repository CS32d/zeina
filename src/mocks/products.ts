import whiteBackdrop from "@/assets/products/product-white-backdrop.webp";
import balloonRing from "@/assets/occasion-details/balloon-ring.webp";
import { products } from "@/mocks/home";
import cylinderStand from "@/assets/home/product-cylinder-stand.jpg";
import type { ThemePackage } from "@/features/themes/types";

type FilterMetadata = Pick<
  ThemePackage,
  | "eventTypeId"
  | "packageTypeId"
  | "decorItemIds"
  | "colorIds"
  | "createdAt"
  | "bookingsCount"
  | "discountPercent"
  | "dailyPrice"
  | "rating"
>;

const metadata: Record<number, FilterMetadata> = {
  1: {
    eventTypeId: 2,
    packageTypeId: 1,
    decorItemIds: [2],
    colorIds: ["peach"],
    createdAt: "2026-11-20",
    bookingsCount: 40,
    discountPercent: 0,
    dailyPrice: 75,
    rating: 4.8,
  },
  2: {
    eventTypeId: 1,
    packageTypeId: 2,
    decorItemIds: [2],
    colorIds: ["blush"],
    createdAt: "2026-11-25",
    bookingsCount: 65,
    discountPercent: 10,
    dailyPrice: 90,
    rating: 4.6,
  },
  3: {
    eventTypeId: 2,
    packageTypeId: 3,
    decorItemIds: [2],
    colorIds: ["orange"],
    createdAt: "2026-11-28",
    bookingsCount: 90,
    discountPercent: 15,
    dailyPrice: 120,
    rating: 4.9,
  },
  4: {
    eventTypeId: 5,
    packageTypeId: 1,
    decorItemIds: [2],
    colorIds: ["red"],
    createdAt: "2026-11-14",
    bookingsCount: 12,
    discountPercent: 0,
    dailyPrice: 60,
    rating: 4.2,
  },
  5: {
    eventTypeId: 2,
    packageTypeId: 2,
    decorItemIds: [2],
    colorIds: ["olive"],
    createdAt: "2026-11-22",
    bookingsCount: 55,
    discountPercent: 5,
    dailyPrice: 150,
    rating: 4.7,
  },
};

const baseDecorProducts: ThemePackage[] =
  products.flatMap((product) => {
    const fixture = metadata[product.id];

    if (!fixture) return [];

    return [{
      ...product,
      ...fixture,
      imageUrl:
        product.id === 5
          ? cylinderStand
          : product.imageUrl,
    }];
  });

// Additional mock products for the catalog preview.
export const decorProducts: ThemePackage[] = [
  ...baseDecorProducts,
  {
    id: 6,
    name: "خلفية ديكور بيضاء",
    description: null,
    imageUrl: whiteBackdrop,
    dailyPrice: 75,
    features: ["تركيب وتجهيز", "نقل وتوصيل"],
    rating: 4.8,
    reviewsCount: 892,
    eventTypeId: 2,
    packageTypeId: 1,
    decorItemIds: [2],
    colorIds: ["peach"],
    createdAt: "2026-11-20",
    bookingsCount: 25,
    discountPercent: 0,
  },
  {
    id: 7,
    name: "البالونات والورد",
    description: "تنسيق بالونات وورود للمناسبات",
    imageUrl: balloonRing,
    dailyPrice: 75,
    features: ["تركيب وتجهيز", "نقل وتوصيل"],
    rating: 4.9,
    reviewsCount: 128,
    eventTypeId: 2,
    packageTypeId: 2,
    decorItemIds: [1],
    colorIds: ["blush", "peach"],
    createdAt: "2026-11-28",
    bookingsCount: 35,
    discountPercent: 0,
  },
];
