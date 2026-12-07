import { useRtlCarousel } from "@/hooks/useRtlCarousel";
import { Link } from "react-router";

import type { EventTypeData } from "../types";
import { SectionHeader } from "./SectionHeader";

interface EventTypesSectionProps {
  eventTypes: readonly EventTypeData[];
}

export function EventTypesSection({ eventTypes }: EventTypesSectionProps) {
  const { scrollerRef, onPrev, onNext } = useRtlCarousel(280);

  return (
    <section
      id="event-types"
      aria-labelledby="event-types-title"
       className="relative z-10 scroll-mt-24 bg-surface py-16 lg:py-section lg:min-h-[calc(100dvh-var(--site-header-height,6rem))] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeader
          title="اختر مناسبتك"
          subtitle="لكل لحظة طابعها، ولكل احتفال تفاصيله."
          onPrev={onPrev}
          onNext={onNext}
        />

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {eventTypes.map((eventType) => (
            <Link
              key={eventType.id}
              to={`/packages?eventTypeId=${eventType.id}`}
              className="group w-65 shrink-0 snap-start sm:w-70"
            >
              <article className="flex w-full flex-col overflow-hidden rounded-t-[8.75rem] rounded-b-card bg-surface shadow-sm transition-shadow hover:shadow-lg">
                <div className="aspect-4/5 lg:aspect-square overflow-hidden">
                  <img
                    src={eventType.image}
                    alt={eventType.name}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col items-center gap-1 p-4 text-center">
                  <h3 className="text-heading-4 text-heading">
                    {eventType.name}
                  </h3>
                  <p className="text-caption text-ink-secondary">
                    {eventType.tagline}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
