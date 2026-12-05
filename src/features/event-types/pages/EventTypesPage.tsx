import { EventTypesFlorals } from "../components/EventTypesFlorals";
import { EventTypesHeading } from "../components/EventTypesHeading";
import { EventTypesGrid } from "../components/EventTypesGrid";
import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

import { CatalogState } from "@/features/catalog/components/CatalogState";
import { useEventTypes } from "@/hooks/useCatalog";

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
      <EventTypesFlorals reducedMotion={reducedMotion} />

      <div className="mx-auto w-full max-w-7xl px-6">
        <EventTypesHeading reducedMotion={reducedMotion} />

        <EventTypesGrid eventTypes={eventTypes} reducedMotion={reducedMotion} />
      </div>
    </section>
  );
}
