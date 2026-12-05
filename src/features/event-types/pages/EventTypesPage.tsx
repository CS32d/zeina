import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

import { CategoryCard } from "@/components/common/CategoryCard";
import { CatalogState } from "@/features/catalog/components/CatalogState";
import { useEventTypes } from "@/hooks/useCatalog";
import floralCorner from "@/assets/home/decor-floral-corner.webp";
import blossomBranch from "@/assets/home/decor-blossom-branch.webp";

import "@/features/catalog/styles/catalog-fit.css";

export default function EventTypesPage() {
  const reducedMotion = useReducedMotion();
  const { data: eventTypes, isLoading, isError, refetch } = useEventTypes();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  if (!eventTypes) {
    return (
      <CatalogState
        loading={isLoading}
        error={isError}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <section
      dir="rtl"
      className="catalog-fit-section relative isolate overflow-hidden bg-page py-16 lg:py-10"
    >
      <motion.img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="pointer-events-none absolute right-0 top-0 -z-10 w-32 select-none sm:w-48 lg:w-64"
      />

      <motion.img
        src={blossomBranch}
        alt=""
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0, x: -25 }}
        animate={{ opacity: 0.65, x: 0 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="pointer-events-none absolute bottom-0 left-0 -z-10 w-48 select-none lg:w-96"
      />

      <div className="mx-auto w-full max-w-7xl px-6">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="catalog-fit-header mb-14 lg:mb-8 flex flex-col items-center gap-4 text-center"
        >
          <h1 className="catalog-fit-title font-display text-heading-1 text-heading">
            اختر مناسبتك
          </h1>

          <span
            aria-hidden="true"
            className="h-px w-24 bg-accent"
          />

          <p className="text-body text-ink-secondary">
            لكل لحظة طابعها، ولكل احتفال تفاصيله.
          </p>
        </motion.header>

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
      </div>
    </section>
  );
}
