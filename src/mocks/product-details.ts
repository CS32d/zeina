import classicImage from "@/assets/packages/classic-package.webp";
import { occasionDetails } from "./occasion-details";
import { decorProducts } from "./products";
import { colorOptions } from "./themes";

export function getProductDetails(id: number) {
  const product = decorProducts.find((item) => item.id === id);

  if (!product) return undefined;

  const image = id === 7
    ? classicImage
    : product.imageUrl ?? "";

  return {
    ...occasionDetails,
    id: product.id,
    name: product.name,
    pageTitle: `تفاصيل ${product.name}`,
    category: "قطعة ديكور",
    description: product.description ?? "",
    images: Array.from(
      { length: id === 7 ? 3 : 1 },
      () => ({
        src: image,
        alt: product.name,
      })
    ),
    colors: id === 7
      ? occasionDetails.colors
      : colorOptions
          .filter((color) => product.colorIds.includes(color.id))
          .map((color) => ({
            name: color.label,
            hex: color.hex,
          })),
    startingPrice: product.dailyPrice,
    currency: "$",
    rating: product.rating,
    reviewsCount: product.reviewsCount,
    features: [],
    items: [],
    relatedOccasions: [],
  };
}

export function getRelatedProducts(id: number) {
  const order = [3, 2, 1, 6, 5, 4, 7];

  return decorProducts
    .filter((item) => item.id !== id)
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
    .slice(0, 6);
}
