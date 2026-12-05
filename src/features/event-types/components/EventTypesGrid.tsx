import { motion } from "motion/react";
import { CategoryCard } from "@/components/common/CategoryCard";

import { useEventTypes } from "@/hooks/useCatalog";

export function EventTypesGrid({ eventTypes, reducedMotion }: { eventTypes: NonNullable<ReturnType<typeof useEventTypes>["data"]>; reducedMotion: boolean | null }) {
  return (
    <div className="catalog-fit-grid grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {eventTypes.map((eventType, index) => (
        <motion.div
          key={eventType.id}
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 28 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.75,
            delay: reducedMotion ? 0 : 0.15 + index * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex min-w-0"
        >
          <CategoryCard
            title={eventType.name}
            description={eventType.tagline}
            image={eventType.image}
            imageAlt={eventType.name}
            to="/packages" /* was /packages?eventTypeId=${eventType.id} (kept filter support in PackagesPage) */
          />
        </motion.div>
      ))}
    </div>
  );
}
