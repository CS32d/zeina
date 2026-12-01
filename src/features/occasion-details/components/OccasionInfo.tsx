import { Star } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui";

import type {
  OccasionDetails,
} from "../types/occasion.types";

interface OccasionInfoProps {
  bookingTo?: string;
  occasion: OccasionDetails;
}

export function OccasionInfo({ occasion, bookingTo }: OccasionInfoProps) {
  const navigate = useNavigate();

  const price = new Intl.NumberFormat("en-US")
    .format(occasion.startingPrice);

  return (
    <div className="occasion-info">
      <h2 className="occasion-name">
        {occasion.name}
      </h2>

      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-pill bg-secondary px-3 py-1 text-caption text-ink">
          {occasion.category}
        </span>

        <div className="flex items-center gap-1 text-caption">
          <Star
            size={18}
            className="fill-[#FFB900] text-[#FFB900]"
            aria-hidden="true"
          />
          <span>{occasion.rating}</span>
          <span className="text-ink-muted">
            ({occasion.reviewsCount} تقييم)
          </span>
        </div>
      </div>

      <p className="occasion-description">
        {occasion.description}
      </p>

      <div className="space-y-4">
        <h3 className="occasion-palette-title">
          لوحة ألوان المناسبة
        </h3>

        <ul className="occasion-palette">
          {occasion.colors.map((color) => (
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

      <p className="occasion-price">
        ابتداءً من {price} {occasion.currency}
      </p>

      <Button
        fullWidth
        onClick={() =>
          navigate(bookingTo ?? `/booking?occasionId=${occasion.id}`)
        }
      >
        اطلب الآن
      </Button>
    </div>
  );
}
