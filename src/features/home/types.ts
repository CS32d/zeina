/**
 * View models for the home page.
 *
 * The API-shaped fields mirror the public customer payloads from
 * https://event-decoration-rental-production.up.railway.app/docs-json
 * (GET /api/event-types, GET /api/packages, GET /api/items).
 * Presentation-only fields (tagline, badge, rating, ...) are placeholders
 * until the backend exposes them.
 */

/** Mirrors GET /api/event-types item (public fields). */
export interface EventTypeData {
  id: number;
  name: string;
  /** Presentation only: short line under the name. Not in the API yet. */
  tagline: string;
  /** Presentation only: card image. Event types have no image in the API yet. */
  image: string;
}

/** Mirrors GET /api/packages item (public fields). */
export interface PackageData {
  id: number;
  name: string;
  description: string | null;
  dailyPrice: number;
  imageUrl: string | null;
  /** Presentation only: e.g. related event type label ("حفلة خطوبة"). */
  badge?: string;
  /** Presentation only: included-services summary rows. */
  features: string[];
  /** Presentation only: placeholder rating until reviews exist. */
  rating: number;
  reviewsCount: number;
}

/** Mirrors GET /api/items item (public fields). */
export interface ProductData {
  id: number;
  name: string;
  description: string | null;
  dailyPrice: number;
  deliveryInstallFee: number;
  imageUrl: string | null;
  badge?: string;
  features: string[];
  rating: number;
  reviewsCount: number;
}

export interface GalleryImage {
  id: number;
  image: string;
  alt: string;
}
