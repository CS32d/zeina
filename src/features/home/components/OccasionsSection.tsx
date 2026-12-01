import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router";

import { occasions } from "@/mocks/home";
import { SectionHeader } from "./SectionHeader";

export function OccasionsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Always start at the RTL start edge (first card on the right).
  useLayoutEffect(() => {
    if (scrollerRef.current) scrollerRef.current.scrollLeft = 0;
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    // RTL: "next" scrolls towards the left (negative scrollLeft)
    scrollerRef.current?.scrollBy({
      left: direction * -280,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="occasions"
      aria-labelledby="occasions-title"
       className="relative z-10 scroll-mt-24 bg-surface py-16 lg:py-section"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeader
          title="اختار مناسبتك"
          subtitle="لكل لحظة طابعها، ولكل احتفال تفاصيله."
          onPrev={() => scrollByCard(-1)}
          onNext={() => scrollByCard(1)}
        />

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {occasions.map((occasion) => (
            <Link
              key={occasion.id}
              to={`/themes?eventType=${occasion.id}`}
              className="group w-65 shrink-0 snap-start sm:w-70"
            >
              <article className="flex w-full flex-col overflow-hidden rounded-t-[140px] rounded-b-card bg-surface shadow-sm transition-shadow hover:shadow-lg">
                <div className="aspect-4/5 overflow-hidden">
                  <img
                    src={occasion.image}
                    alt={occasion.name}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col items-center gap-1 p-4 text-center">
                  <h3 className="text-heading-4 text-heading">
                    {occasion.name}
                  </h3>
                  <p className="text-caption text-ink-secondary">
                    {occasion.tagline}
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
