import { Link } from "react-router";
import { OccasionCarousel } from "./OccasionCarousel";
import type { RelatedOccasion } from "../types/occasion.types";

interface RelatedOccasionsProps {
  occasions: RelatedOccasion[];
}

export function RelatedOccasions({
  occasions,
}: RelatedOccasionsProps) {
  return (
    <div className="occasion-container occasion-related">
      <OccasionCarousel
        title="مناسبات مشابهة"
        subtitle="لكل لحظة طابعها، ولكل احتفال تفاصيله."
        titleClassName="text-plum"
      >
        {occasions.map((occasion) => (
          <Link
            key={occasion.id}
            to={`/occasions/${occasion.id}`}
            className="occasion-carousel-card group"
          >
            <article className="overflow-hidden rounded-t-[140px] border border-border bg-surface">
              <div className="aspect-[1.15] overflow-hidden">
                <img
                  src={occasion.image}
                  alt={occasion.name}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </div>

              <div className="space-y-1 p-4 text-center">
                <h3 className="text-lg font-bold text-primary">
                  {occasion.name}
                </h3>

                <p className="text-caption text-ink-secondary">
                  {occasion.description}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </OccasionCarousel>
    </div>
  );
}
