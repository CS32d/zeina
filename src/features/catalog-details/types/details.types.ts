export interface DetailsImage {
  src: string;
  alt: string;
}

export interface DetailsColor {
  name: string;
  hex: string;
}

export interface DetailsFeature {
  id: number;
  title: string;
  description: string;
}

export interface DetailsItem {
  id: number;
  name: string;
  image?: string;
}

export interface RelatedEventType {
  id: number;
  name: string;
  description: string;
  image: string;
}

export interface CatalogDetails {
  id: number;
  pageTitle: string;
  name: string;
  category: string;
  description: string;
  images: DetailsImage[];
  colors: DetailsColor[];
  startingPrice: number;
  currency: string;
  rating: number;
  reviewsCount: number;
  features: DetailsFeature[];
  items: DetailsItem[];
  relatedEventTypes: RelatedEventType[];
}
