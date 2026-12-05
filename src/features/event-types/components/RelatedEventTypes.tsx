import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { DetailsCarousel } from "@/features/catalog-details/components/DetailsCarousel";
import type { RelatedEventType } from "@/features/catalog-details/types/details.types";

interface RelatedEventTypesProps {
  eventTypes: RelatedEventType[];
}

export function RelatedEventTypes({
  eventTypes,
}: RelatedEventTypesProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="details-container details-related">
      <DetailsCarousel
        title="مناسبات مشابهة"
        subtitle="لكل لحظة طابعها، ولكل احتفال تفاصيله."
        titleClassName="text-plum"
      >
        {eventTypes.map((eventType, index) => (
          <Link
            key={eventType.id}
            to={`/event-types/${eventType.id}`}
            className="details-carousel-card group"
          >
            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : Math.min(index * 0.07, 0.21),
              }}
              className="overflow-hidden rounded-t-[8.75rem] border border-border bg-surface">
              <div className="aspect-[1.15] overflow-hidden">
                <img
                  src={eventType.image}
                  alt={eventType.name}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </div>

              <div className="space-y-1 p-4 text-center">
                <h3 className="text-lg font-bold text-primary">
                  {eventType.name}
                </h3>

                <p className="text-caption text-ink-secondary">
                  {eventType.description}
                </p>
              </div>
            </motion.article>
          </Link>
        ))}
      </DetailsCarousel>
    </div>
  );
}
