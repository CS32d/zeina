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
  /** Catalog cards: replaces the features row (Figma tags row). */
  tags?: string[];
  /** Catalog cards hide the star rating (Figma). Home keeps it. */
  showRating?: boolean;
  /** Catalog: below lg keep the homepage card (features row and stars); tags row and hidden stars apply from lg. */
  homeLookBelowLg?: boolean;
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
  tags,
  showRating = true,
  homeLookBelowLg = false,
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
        <h3
          className={`m-0 text-right font-display leading-[1.2] font-bold text-ink ${
            homeLookBelowLg
              ? "truncate text-lg lg:overflow-visible lg:text-clip lg:whitespace-normal lg:text-[2rem]"
              : "text-[2rem]"
          }`}
        >
          {title}
        </h3>

        {description && (
          <p
            className={`text-right text-base leading-relaxed text-ink ${homeLookBelowLg ? "hidden lg:block" : ""}`}
          >
            {description}
          </p>
        )}

        {tags && (
          <div
            className={`${homeLookBelowLg ? "hidden lg:flex" : "flex"} flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-ink`}
          >
            {tags.map((tag, index) => (
              <span key={`${tag}-${index}`} className="text-center">
                {tag}
              </span>
            ))}
          </div>
        )}

        {(!tags || homeLookBelowLg) && features.length > 0 && (
          <div
            className={`${tags ? "hidden " : ""}flex flex-wrap items-center justify-between gap-2 text-sm text-ink`}
          >
            {features.map((feature, index) => (
              <span key={`${feature}-${index}`} className="text-center">
                {feature}
              </span>
            ))}
          </div>
        )}

        <DealCardActions price={price} to={to} compactBelowLg={homeLookBelowLg} />

        {(showRating || homeLookBelowLg) && (
          <div className={showRating ? "" : "hidden"}>
            <DealCardRating rating={rating} reviewsCount={reviewsCount} />
          </div>
        )}
      </div>
    </article>
  );
}
