import { useId, useRef } from "react";
import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { IconButton } from "@/components/ui";

interface OccasionCarouselProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  titleClassName?: string;
}

export function OccasionCarousel({
  title,
  subtitle,
  children,
  titleClassName = "text-primary",
}: OccasionCarouselProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const id = useId();

  function move(direction: 1 | -1) {
    const element = scroller.current;
    if (!element) return;

    const card = element.firstElementChild;
    const distance = (card?.getBoundingClientRect().width ?? 260) + (parseFloat(getComputedStyle(element).columnGap) || 12);

    element.scrollBy({
      left: direction * -distance,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <section aria-label={title} className="occasion-carousel-section">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-2">
          <h2
            className={`occasion-carousel-title ${titleClassName}`}
          >
            {title}
          </h2>

          {subtitle && (
            <p className="text-caption text-ink-secondary">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex shrink-0 gap-2" dir="ltr">
          <IconButton
            label="عرض التالي"
            direction="left"
            aria-controls={id}
            onClick={() => move(1)}
          />
          <IconButton
            label="عرض السابق"
            direction="right"
            aria-controls={id}
            onClick={() => move(-1)}
          />
        </div>
      </div>

      <div
        id={id}
        ref={scroller}
        dir="rtl"
        className="occasion-carousel"
      >
        {children}
      </div>
    </section>
  );
}
