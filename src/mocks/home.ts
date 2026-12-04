/**
 * Mock data for the home page, shaped like the real API responses so a
 * react-query hook can replace it later without touching the components:
 *
 *   eventTypes -> GET /api/event-types   (EventTypeData[])
 *   packages  -> GET /api/packages      (PackageData[])
 *   products  -> GET /api/items         (ProductData[])
 *
 * Replace the imports in features/home/components with hooks that return
 * the same view models (map response `data` onto these shapes).
 */
import type {
  EventTypeData,
  GalleryImage,
  PackageData,
  ProductData,
} from "@/features/home/types";

import eventTypeBirthday from "@/assets/home/occasion-birthday.jpg";
import eventTypeEngagement from "@/assets/home/occasion-engagement.jpg";
import eventTypeGraduation from "@/assets/home/occasion-graduation.jpg";
import eventTypeBaby from "@/assets/home/occasion-baby.jpg";
import packageCake from "@/assets/home/package-cake.jpg";
import productAcrylicBoard from "@/assets/home/product-acrylic-board.jpg";
import productCylinderStand from "@/assets/home/product-cylinder-stand.jpg";
import productGoldArch from "@/assets/home/product-gold-arch.jpg";
import productWhiteArch from "@/assets/home/product-white-arch.jpg";
import galleryGala from "@/assets/home/gallery-gala.jpg";
import galleryBabyArch from "@/assets/home/gallery-baby-arch.jpg";
import galleryGraduation from "@/assets/home/gallery-graduation.jpg";
import galleryBirthdayRainbow from "@/assets/home/gallery-birthday-rainbow.jpg";

/** "اختر مناسبتك" slider — later: GET /api/event-types */
export const eventTypes: EventTypeData[] = [
  { id: 1, name: "أعياد الميلاد", tagline: "حفلات مليئة بالبهجة", image: eventTypeBirthday },
  { id: 2, name: "الخطوبة", tagline: "بداية حكاية جميلة", image: eventTypeEngagement },
  { id: 3, name: "حفلات التخرج", tagline: "لحظة تستحق الاحتفال", image: eventTypeGraduation },
  { id: 4, name: "استقبال المواليد", tagline: "أجمل البدايات", image: eventTypeBaby },
  { id: 5, name: "أعياد الميلاد", tagline: "حفلات مليئة بالبهجة", image: eventTypeBirthday },
  { id: 6, name: "الخطوبة", tagline: "بداية حكاية جميلة", image: eventTypeEngagement },
  { id: 7, name: "حفلات التخرج", tagline: "لحظة تستحق الاحتفال", image: eventTypeGraduation },
];

const packageFeatures = ["12 قطعة ديكور", "تركيب وتجهيز", "نقل وتوصيل"];

/** "باقات صُممت لتناسب لحظتك" slider — later: GET /api/packages */
export const packages: PackageData[] = [
  {
    id: 1,
    name: "باقة الأناقة الرومانسية",
    description: "تنسيق متكامل، ديكور، طاولة ضيافة",
    dailyPrice: 75,
    imageUrl: packageCake,
    badge: "حفلة خطوبة",
    features: packageFeatures,
    rating: 4.8,
    reviewsCount: 892,
  },
  {
    id: 2,
    name: "باقة الأناقة الرومانسية",
    description: "تنسيق متكامل، ديكور، طاولة ضيافة",
    dailyPrice: 75,
    imageUrl: packageCake,
    badge: "عيد ميلاد",
    features: packageFeatures,
    rating: 4.8,
    reviewsCount: 892,
  },
  {
    id: 3,
    name: "باقة الأناقة الوردية",
    description: "تنسيق متكامل، ديكور، طاولة ضيافة",
    dailyPrice: 75,
    imageUrl: packageCake,
    badge: "زفاف",
    features: packageFeatures,
    rating: 4.8,
    reviewsCount: 892,
  },
  {
    id: 4,
    name: "باقة الأناقة الرومانسية",
    description: "تنسيق متكامل، ديكور، طاولة ضيافة",
    dailyPrice: 75,
    imageUrl: packageCake,
    badge: "حفلة خطوبة",
    features: packageFeatures,
    rating: 4.8,
    reviewsCount: 892,
  },
];

/** "منتجات الديكورات" grid — later: GET /api/items */
export const products: ProductData[] = [
  {
    id: 1,
    name: "لوحة ترحيبية أكريليك",
    description: null,
    dailyPrice: 75,
    deliveryInstallFee: 0,
    imageUrl: productAcrylicBoard,
    features: packageFeatures,
    rating: 4.8,
    reviewsCount: 892,
  },
  {
    id: 2,
    name: "ستاند عرض أسطواني",
    description: null,
    dailyPrice: 75,
    deliveryInstallFee: 0,
    imageUrl: productCylinderStand,
    features: packageFeatures,
    rating: 4.8,
    reviewsCount: 892,
  },
  {
    id: 3,
    name: "قوس معدني ذهبي",
    description: null,
    dailyPrice: 75,
    deliveryInstallFee: 0,
    imageUrl: productGoldArch,
    features: packageFeatures,
    rating: 4.8,
    reviewsCount: 892,
  },
  {
    id: 4,
    name: "قوس معدني ذهبي",
    description: null,
    dailyPrice: 75,
    deliveryInstallFee: 0,
    imageUrl: productGoldArch,
    features: packageFeatures,
    rating: 4.8,
    reviewsCount: 892,
  },
  {
    id: 5,
    name: "ستاند عرض أسطواني",
    description: null,
    dailyPrice: 75,
    deliveryInstallFee: 0,
    imageUrl: packageCake,
    badge: "حفلة خطوبة",
    features: packageFeatures,
    rating: 4.8,
    reviewsCount: 892,
  },
  {
    id: 6,
    name: "تنسيق ورود كلاسيكي",
    description: null,
    dailyPrice: 75,
    deliveryInstallFee: 0,
    imageUrl: productWhiteArch,
    badge: "حفلة خطوبة",
    features: packageFeatures,
    rating: 4.8,
    reviewsCount: 892,
  },
];

/** "من مناسباتنا" gallery */
export const galleryImages: GalleryImage[] = [
  { id: 1, image: galleryBabyArch, alt: "قوس بالونات لاستقبال مولود" },
  { id: 2, image: galleryGala, alt: "تجهيز قاعة استقبال فاخرة" },
  { id: 3, image: galleryBirthdayRainbow, alt: "تنسيق بالونات لعيد ميلاد" },
  { id: 4, image: galleryGraduation, alt: "خلفية حفلة تخرج 2026" },
];
