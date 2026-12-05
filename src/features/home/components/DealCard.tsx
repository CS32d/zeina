import { DealCardMedia } from "./DealCardMedia";
import { DealCardActions } from "./DealCardActions";
import { DealCardRating } from "./DealCardRating";

export interface DealCardProps {
  title: string;
  description?: string | null;
  image: string;
  imageAlt?: string;
  badge?: string;
  features: string[];
  price: number;
  rating: number;
  reviewsCount: number;
  to: string;
  className?: string;
  imageClassName?: string;
  mediaClassName?: string;
}

export function DealCard({
  title,
  description,
  image,
  imageAlt = "",
  badge,
  features,
  price,
  rating,
  reviewsCount,
  to,
  className = "",
  imageClassName = "aspect-square",
  mediaClassName = "rounded-b-[3.5rem]",
}: DealCardProps) {
  return (
    <article
      dir="rtl"
      className={`group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-panel bg-surface shadow-sm transition-shadow hover:shadow-lg ${className}`}
    >
      <DealCardMedia image={image} imageAlt={imageAlt} badge={badge} mediaClassName={mediaClassName} imageClassName={imageClassName} />

      <div
        className={`flex flex-1 flex-col gap-3 px-4 pb-4 ${badge ? "pt-7" : "pt-4"}`}
      >
        <h3 className="m-0 text-right font-display text-[32px] leading-[1.2] font-bold text-ink">
          {title}
        </h3>

        {description && (
          <p className="text-right text-base leading-relaxed text-ink">
            {description}
          </p>
        )}

        {features.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink">
            {features.map((feature, index) => (
              <span key={`${feature}-${index}`} className="text-center">
                {feature}
              </span>
            ))}
          </div>
        )}

        <DealCardActions price={price} to={to} />

        <DealCardRating rating={rating} reviewsCount={reviewsCount} />
      </div>
    </article>
  );
}
