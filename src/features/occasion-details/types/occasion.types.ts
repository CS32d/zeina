export interface OccasionImage {
  src: string;
  alt: string;
}

export interface OccasionColor {
  name: string;
  hex: string;
}

export interface OccasionFeature {
  id: number;
  title: string;
  description: string;
}

export interface OccasionItem {
  id: number;
  name: string;
  image?: string;
}

export interface RelatedOccasion {
  id: number;
  name: string;
  description: string;
  image: string;
}

export interface OccasionDetails {
  id: number;
  pageTitle: string;
  name: string;
  category: string;
  description: string;
  images: OccasionImage[];
  colors: OccasionColor[];
  startingPrice: number;
  currency: string;
  rating: number;
  reviewsCount: number;
  features: OccasionFeature[];
  items: OccasionItem[];
  relatedOccasions: RelatedOccasion[];
}
