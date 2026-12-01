import classicImage from "@/assets/packages/classic-package.webp";
import packageCake from "@/assets/home/package-cake.jpg";

import { occasionDetails } from "./occasion-details";
import { themePackages, colorOptions } from "./themes";

export function getPackageDetails(id: number) {
  const item = themePackages.find((p) => p.id === id);

  if (!item) return undefined;

  const isClassic = id === 1;
  const name = isClassic ? "باقة الكلاسيكية" : item.name;
  const image = isClassic
    ? classicImage
    : item.imageUrl ?? packageCake;

  return {
    ...occasionDetails,
    id: item.id,
    name: name,
    pageTitle: isClassic
      ? "تفاصيل الباقة الكلاسيكية"
      : `تفاصيل ${name}`,
    category: isClassic ? "باقة خطوبة" : item.badge ?? "باقة",
    description: isClassic
      ? occasionDetails.description
      : item.description ?? "",
    images: Array.from(
      { length: isClassic ? 3 : 1 },
      () => ({ src: image, alt: name })
    ),
    colors: isClassic
      ? occasionDetails.colors
      : colorOptions
          .filter((color) => item.colorIds.includes(color.id))
          .map((color) => ({
            name: color.label,
            hex: color.hex,
          })),
    startingPrice: isClassic ? 1250 : item.dailyPrice,
    currency: isClassic ? occasionDetails.currency : "$",
    rating: isClassic ? 4.9 : item.rating,
    reviewsCount: isClassic ? 128 : item.reviewsCount,
    features: isClassic
      ? occasionDetails.features
      : (item.features ?? []).map((title, index) => ({
          id: index + 1,
          title,
          description: "",
        })),
    items: isClassic ? occasionDetails.items : [],
    relatedOccasions: [],
  };
}

export function getRelatedPackages(id: number) {
  const current = themePackages.find((item) => item.id === id);

  return themePackages
    .filter((item) => item.id !== id)
    .sort((a, b) =>
      Number(b.eventTypeId === current?.eventTypeId) -
      Number(a.eventTypeId === current?.eventTypeId)
    )
    .slice(0, 6);
}
