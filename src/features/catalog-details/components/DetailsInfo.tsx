import { Star } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui";

import type {
  CatalogDetails,
} from "../types/details.types";

interface DetailsInfoProps {
  bookingTo?: string;
  details: CatalogDetails;
}

export function DetailsInfo({ details, bookingTo }: DetailsInfoProps) {
  const navigate = useNavigate();

  const price = new Intl.NumberFormat("en-US")
    .format(details.startingPrice);

  return (
    <div className="details-info">
      <h2 className="details-name">
        {details.name}
      </h2>

      <div className="flex flex-wrap items-center gap-3">
        <span className="details-category rounded-pill bg-secondary px-3 py-1 text-caption text-ink">
          {details.category}
        </span>

        <div className="flex items-center gap-1 text-caption">
          <Star
            size={18}
            className="fill-star text-star"
            aria-hidden="true"
          />
          <span>{details.rating}</span>
          <span className="text-ink-muted">
            ({details.reviewsCount} تقييم)
          </span>
        </div>
      </div>

      <p className="details-description">
        {details.description}
      </p>

      {details.colors.length > 0 && (
      <div className="space-y-4">
        <h3 className="details-palette-title">
          لوحة ألوان المناسبة
        </h3>

        <ul className="details-palette">
          {details.colors.map((color) => (
            <li
              key={color.name}
              title={color.name}
              className="size-8 rounded-full border border-border"
              style={{ backgroundColor: color.hex }}
            >
              <span className="sr-only">
                {color.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
      )}

      <p className="details-price">
        ابتداءً من {price} {details.currency}
      </p>

      <Button
        fullWidth
        onClick={() =>
          navigate(bookingTo ?? "/booking")
        }
      >
        اطلب الآن
      </Button>
    </div>
  );
}
